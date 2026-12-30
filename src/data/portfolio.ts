import edition from '@edition';
import { pdf, portrait } from '@assets';
import { amber, crimson, jade, ocean, violet, type Edition, type Palette } from './model';

export type { Palette, Project, Skill, Episode } from './model';
export const {
  profile: info,
  education,
  experience,
  projects,
  achievements,
  credits,
  skillCategories,
  skillEvidence,
  seasons,
  topPicks,
  introSlides,
}: Edition = edition;

export const profile = { ...info, portrait: { srcSet: undefined as string | undefined, ...portrait } };
const years = projects.map((p) => p.year.slice(0, 4)).sort();
export const projectYears = years[0] === years[years.length - 1] ? years[0] : years[0] + '–' + years[years.length - 1];
export const firstName = profile.displayName.split(' ')[0];
export const pdfName = profile.displayName.replace(/ /g, '_') + '_Resume.pdf';

// A blob URL gives the built-in viewer and download button the same file, even
// when this is a standalone HTML file and the browser has no network connection.
function pdfUrl(source: string) {
  if (!source.startsWith('data:')) return source;
  const bytes = Uint8Array.from(atob(source.slice(source.indexOf(',') + 1)), (c) => c.charCodeAt(0));
  return URL.createObjectURL(new Blob([bytes], { type: 'application/pdf' }));
}

export const resumeUrl = pdfUrl(pdf);

export type ProfileId = 'main' | 'recruiter' | 'developer' | 'creative';
export type SectionId = 'about' | 'journey' | 'originals' | 'picks' | 'skills' | 'moments' | 'story';

export const viewerProfiles: {
  id: ProfileId;
  name: string;
  blurb: string;
  color: string;
  order: SectionId[];
}[] = [
  {
    id: 'main',
    name: firstName,
    blurb: 'The full series, in order',
    color: '#e5132b',
    order: ['about', 'journey', 'originals', 'picks', 'skills', 'moments', 'story'],
  },
  {
    id: 'recruiter',
    name: 'Recruiter',
    blurb: 'Resume, achievements & skills first',
    color: '#4cc9ff',
    order: ['story', 'moments', 'skills', 'originals', 'about', 'journey', 'picks'],
  },
  {
    id: 'developer',
    name: 'Developer',
    blurb: 'Projects, stack & GitHub first',
    color: '#46e3a8',
    order: ['originals', 'skills', 'journey', 'moments', 'about', 'picks', 'story'],
  },
  {
    id: 'creative',
    name: 'Creative',
    blurb: 'The story arc & highlights first',
    color: '#ffb547',
    order: ['journey', 'picks', 'originals', 'moments', 'about', 'skills', 'story'],
  },
];

export const sectionMeta: Record<SectionId, { nav: string; card: string; meta: string; palette: Palette }> = {
  about: { nav: 'About', card: 'About Me', meta: `The Pilot • ${profile.pilot}`, palette: violet },
  journey: {
    nav: 'Journey',
    card: 'My Journey',
    meta: `${seasons.length} Seasons • ${seasons.reduce((n, s) => n + s.episodes.length, 0)} Episodes`,
    palette: amber,
  },
  originals: {
    nav: 'Originals',
    card: 'My Projects',
    meta: `${projects.length} Originals • ${projectYears}`,
    palette: crimson,
  },
  picks: { nav: 'Top Picks', card: 'Top Picks', meta: 'Top 10 from the resume', palette: jade },
  skills: { nav: 'Skills', card: 'My Skills', meta: `${skillCategories.length} Categories`, palette: ocean },
  moments: {
    nav: 'Moments',
    card: 'My Achievements',
    meta: `${achievements.length} Moments • ${credits.length} ${profile.shelf.label}`,
    palette: crimson,
  },
  story: { nav: 'Resume', card: 'The Full Story', meta: 'Resume • View & download', palette: violet },
};
