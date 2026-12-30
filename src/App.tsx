import { lazy, Suspense, useCallback, useEffect, useState, type ReactNode } from 'react';
import { AnimatePresence, LayoutGroup, motion } from 'framer-motion';
import { seasons, viewerProfiles, type ProfileId, type Project, type SectionId } from './data/portfolio';
import { SmoothScrollProvider, useSmoothScroll } from './hooks/smoothScroll';
import CustomCursor from './components/CustomCursor';
import OpeningSequence from './components/OpeningSequence';
import ProfileSelector from './components/ProfileSelector';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ContinueWatching from './components/ContinueWatching';
import Scene from './components/Scene';
import About from './components/About';
import Seasons from './components/Seasons';
import Originals from './components/Originals';
import TopPicks from './components/TopPicks';
import Skills from './components/Skills';
import Achievements from './components/Achievements';
import ResumeSection from './components/ResumeViewer';
import FinalCTA from './components/FinalCTA';
import { EASE } from './components/fx';
import { requestedTour, TourContext, useTour } from './hooks/tour';
import { useStageScroll } from './hooks/useStageScroll';

// Defer overlay rendering until requested.
const PlayIntro = lazy(() => import('./components/PlayIntro'));
const ProjectModal = lazy(() => import('./components/ProjectModal'));
const ResumeModal = lazy(() => import('./components/ResumeModal'));

type Stage = 'opening' | 'profiles' | 'home';

const startup = viewerProfiles.find((p) => '#' + p.id === window.location.hash)?.id;

export default function App() {
  return (
    <SmoothScrollProvider>
      <Series />
    </SmoothScrollProvider>
  );
}

function Series() {
  const [tour, setTour] = useState(requestedTour);
  const stopTour = useCallback(() => setTour(false), []);
  useTour(tour, stopTour);
  useEffect(() => {
    const startTour = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() !== 't' || e.altKey || e.metaKey || e.ctrlKey || e.repeat || tour) return;
      window.location.hash = 'tour';
      window.location.reload();
    };
    window.addEventListener('keydown', startTour);
    return () => window.removeEventListener('keydown', startTour);
  }, [tour]);

  const [stage, setStage] = useState<Stage>(startup ? 'home' : 'opening');
  const [profileId, setProfileId] = useState<ProfileId>(startup ?? 'recruiter');
  const [playing, setPlaying] = useState<'intro' | number | null>(null);
  const [project, setProject] = useState<Project | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const { scrollTo, lock, unlock } = useSmoothScroll();

  const order = viewerProfiles.find((p) => p.id === profileId)!.order;

  useEffect(() => {
    if (stage === 'home') return;
    lock();
    return unlock;
  }, [stage, lock, unlock]);

  const pickProfile = useCallback(
    (id: ProfileId) => {
      setProfileId(id);
      if (stage !== 'home') {
        window.scrollTo(0, 0);
        setStage('home');
      } else {
        const p = viewerProfiles.find((v) => v.id === id)!;
        setToast(`Now watching as ${p.name} — ${p.blurb.toLowerCase()}`);
        scrollTo(0, { offset: 0 });
      }
    },
    [stage, scrollTo],
  );

  const showProfiles = useCallback(() => setStage('profiles'), []);
  const advance = useCallback(() => {
    if (stage === 'opening') showProfiles();
    else if (stage === 'profiles') {
      const focused = document.querySelector<HTMLElement>('[data-profile]:focus-visible');
      pickProfile((focused?.dataset.profile as ProfileId | undefined) ?? 'recruiter');
    }
  }, [stage, pickProfile, showProfiles]);
  useStageScroll(stage, advance);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 3200);
    return () => clearTimeout(t);
  }, [toast]);

  const closeIntro = useCallback(() => setPlaying(null), []);
  const closeProject = useCallback(() => setProject(null), []);
  const closeResume = useCallback(() => setResumeOpen(false), []);

  const sections: Record<SectionId, ReactNode> = {
    about: <About />,
    journey: <Seasons onPlay={setPlaying} />,
    originals: <Originals onOpen={setProject} />,
    picks: <TopPicks />,
    skills: <Skills />,
    moments: <Achievements />,
    story: <ResumeSection onView={() => setResumeOpen(true)} />,
  };

  return (
    <TourContext.Provider value={tour}>
      <LayoutGroup>
        <div className="grain" aria-hidden />
        <CustomCursor />

        <AnimatePresence>
          {stage === 'opening' && <OpeningSequence key="opening" fast={tour} onDone={showProfiles} />}
          {stage === 'profiles' && <ProfileSelector key="profiles" onPick={pickProfile} />}
        </AnimatePresence>

        {stage === 'home' && (
          <motion.div
            data-home
            initial={{ opacity: 0, scale: 1.03, filter: 'blur(10px)' }}
            animate={{
              opacity: 1,
              scale: 1,
              filter: 'blur(0px)',
              transitionEnd: { filter: 'none', transform: 'none' },
            }}
            transition={{ duration: tour ? 0.48 : 1, ease: EASE }}
          >
            <Navbar order={order} profileId={profileId} onSwitch={pickProfile} />
            <main>
              <Hero onPlay={() => setPlaying('intro')} onResume={() => setResumeOpen(true)} profileId={profileId} />
              <ContinueWatching order={order} />
              {order.map((id) => (
                <Scene key={id} id={id} className={id === 'originals' ? '!py-0 sm:!py-0' : ''}>
                  {sections[id]}
                </Scene>
              ))}
              <FinalCTA
                onReplay={() => {
                  scrollTo(0, { offset: 0, immediate: true });
                  setToast(null);
                  setStage('opening');
                }}
              />
            </main>
          </motion.div>
        )}

        <Suspense fallback={null}>
          <AnimatePresence>
            {playing !== null && (
              <PlayIntro
                key="intro"
                onClose={closeIntro}
                startAt={playing === 'intro' ? 0 : playing}
                episodes={playing === 'intro' ? undefined : seasons.flatMap((season) => season.episodes)}
              />
            )}
          </AnimatePresence>
          <AnimatePresence>
            {project && <ProjectModal key="project" project={project} onClose={closeProject} onSwitch={setProject} />}
          </AnimatePresence>
          <AnimatePresence>{resumeOpen && <ResumeModal key="resume" onClose={closeResume} />}</AnimatePresence>
        </Suspense>

        <AnimatePresence>
          {toast && (
            <motion.div
              role="status"
              className="glass fixed bottom-6 left-1/2 z-[150] w-[min(92vw,420px)] -translate-x-1/2 rounded-xl px-5 py-3 text-center text-sm text-bone"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 30 }}
            >
              {toast}
            </motion.div>
          )}
        </AnimatePresence>
      </LayoutGroup>
    </TourContext.Provider>
  );
}
