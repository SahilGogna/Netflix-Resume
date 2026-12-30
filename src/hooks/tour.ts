import { createContext, useContext, useEffect } from 'react';

type Cue = [number, number];
type Stage = 'opening' | 'profiles' | 'home';
export const TourContext = createContext(false);
export const useTouring = () => useContext(TourContext);
const el = (selector: string) => document.querySelector<HTMLElement>(selector);
export const requestedTour = window.location.hash === '#tour';

// Film time in seconds, measured against the linked 21.28-second demonstration.
// All movement is relative to the real document. No prerecorded frames are used.
function tween(t: number, a: number, b: number) {
  const p = Math.max(0, Math.min(1, (t - a) / (b - a)));
  return p * p * (3 - 2 * p);
}

function position(cues: Cue[], t: number) {
  const next = cues.findIndex(([time]) => time > t);
  if (next < 0) return cues[cues.length - 1][1];
  if (next === 0) return cues[0][1];
  const [a, from] = cues[next - 1],
    [b, to] = cues[next];
  return from + (to - from) * tween(t, a, b);
}

function measure(): Cue[] {
  const vh = window.innerHeight;
  const top = (selector: string) => {
    let node = el(selector);
    let offset = 0;
    while (node) {
      offset += node.offsetTop;
      node = node.offsetParent as HTMLElement | null;
    }
    return offset;
  };
  const rail = top('[aria-labelledby="continue-title"]') - vh * 0.39;
  const story = top('#story') + 55;
  const awards = top('#moments') + 45;
  const skills = top('#skills') + 55;
  const originals = top('#originals');
  const about = top('#about');
  const pinEnd = el('.originals-pin') ? about - vh : originals;
  const journey = top('#journey') + 55;
  const picks = top('#picks') + 55;
  const end = document.documentElement.scrollHeight - vh;
  return [
    [5.77, 0],
    [6.86, rail],
    [7.85, rail],
    [8.64, story],
    [8.8, story],
    [9.32, awards - 0.64 * vh],
    [10.15, awards],
    [10.35, awards],
    [10.99, skills - 0.62 * vh],
    [11.2, skills - 0.62 * vh],
    [12.26, skills],
    [13.42, skills],
    [14.02, originals],
    [14.82, pinEnd],
    [15.8, about + 0.21 * vh],
    [16, about + 0.21 * vh],
    [17.08, journey],
    [17.32, journey],
    [17.89, picks],
    [18.59, end],
    [19.42, end],
    [19.88, 0],
  ];
}

function moveShelf(shelf: HTMLElement | null, fraction: number) {
  if (!shelf) return;
  shelf.scrollLeft = (shelf.scrollWidth - shelf.clientWidth) * fraction;
}

/** Opt-in only. A real click, swipe, wheel or key gives control back immediately. */
export function useTour(enabled: boolean, finish: () => void) {
  useEffect(() => {
    if (!enabled) return;
    const root = document.documentElement;
    root.dataset.touring = 'true';
    const pointer = document.createElement('span');
    pointer.className = 'tour-pointer';
    pointer.ariaHidden = 'true';
    document.body.appendChild(pointer);
    let frame = 0;
    let stopped = false;
    let cues: Cue[] = [];
    let start = performance.now();
    let pausedAt = 0;
    let last = -1;
    let clicks = 0;
    let x = innerWidth * 0.28,
      y = innerHeight * 0.74;
    let stage: Stage = 'opening';
    const handBack = () => {
      stopped = true;
      cancelAnimationFrame(frame);
      finish();
    };
    const recalc = () => {
      cues = [];
    };
    const visibility = () => {
      if (document.hidden) pausedAt = performance.now();
      else if (pausedAt) {
        start += performance.now() - pausedAt;
        pausedAt = 0;
      }
    };
    const target = (selector: string, kind = 'play') => {
      const rect = el(selector)?.getBoundingClientRect();
      if (!rect) return;
      x = rect.left + rect.width / 2;
      y = rect.top + rect.height / 2;
      pointer.dataset.kind = kind;
    };
    const actions: [number, () => void][] = [
      [1.84, () => target('[data-play]')],
      [
        2.32,
        () => {
          el('[data-play]')?.click();
          stage = 'profiles';
        },
      ],
      [4.27, () => target('[data-profile="recruiter"] > span')],
      [
        4.79,
        () => {
          el('[data-profile="recruiter"]')?.click();
          stage = 'home';
        },
      ],
      [
        5.15,
        () => {
          x = 0.47 * innerWidth;
          y = 0.54 * innerHeight;
          pointer.dataset.kind = '';
        },
      ],
      [
        6.72,
        () => {
          target('[data-episode="moments"]');
          el('[data-episode="moments"]')?.focus({ preventScroll: true });
        },
      ],
      [
        7.63,
        () => {
          el('[data-episode="about"]')?.focus({ preventScroll: true });
        },
      ],
      [
        8.05,
        () => {
          if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
          pointer.dataset.kind = '';
        },
      ],
      [
        11.78,
        () => {
          const skill = el('#skills [aria-expanded]:nth-child(2)');
          target('#skills [aria-expanded]:nth-child(2)', '');
          if (skill?.ariaExpanded === 'false') skill.click();
        },
      ],
      [12.08, () => target('[data-skill="backend"]', 'ring')],
      [
        12.3,
        () => {
          const backend = el('[data-skill="backend"]');
          backend?.click();
          if (innerWidth < 1024)
            backend?.parentElement?.scrollTo({ left: backend.offsetLeft - 30, behavior: 'smooth' });
        },
      ],
      [12.8, () => target('#skills [role="tab"]:nth-child(5)', 'ring')],
      [
        13.04,
        () => {
          const next = el('#skills [role="tab"]:nth-child(5)');
          next?.click();
          if (innerWidth < 1024) next?.parentElement?.scrollTo({ left: next.offsetLeft - 30, behavior: 'smooth' });
        },
      ],
      [
        13.54,
        () => {
          x = innerWidth * 0.22;
          y = innerHeight * 0.61;
        },
      ],
      [17.05, () => target('#journey article', 'ring')],
      [
        17.63,
        () => {
          x = innerWidth * 0.22;
          y = innerHeight * 0.61;
        },
      ],
      [
        19.42,
        () => {
          pointer.dataset.kind = '';
        },
      ],
      [20.02, () => target('[data-switcher]', 'ring')],
      [
        20.48,
        () => {
          el('[data-switcher]')?.click();
        },
      ],
      [20.6, () => target('[data-switch="creative"]', 'ring')],
      [
        20.94,
        () => {
          el('[data-switch="creative"]')?.click();
        },
      ],
      [21.28, handBack],
    ];
    const advance = (time: number) => {
      if (stopped) return;
      const t = (time - start) / 1000;
      while (clicks < actions.length && actions[clicks][0] <= t) {
        actions[clicks++][1]();
        if (stopped) return;
      }
      if (stage === 'home' && t > 5.7 && t < 20.35 && el('#contact')) {
        if (cues.length === 0) cues = measure();
        const pos = Math.round(position(cues, t));
        if (pos !== last) {
          window.scrollTo({ top: pos, behavior: 'instant' });
          last = pos;
        }
        if (t > 7.21 && t < 8.2) moveShelf(el('[aria-labelledby="continue-title"] .rail'), tween(t, 7.21, 7.74));
        if (t > 13.98 && t < 15.2) moveShelf(el('#originals .rail'), tween(t, 13.98, 14.94) * 0.78);
      }
      pointer.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
      const cue = t < 4.3 ? 'opening' : t < 5 ? 'select' : t < 8.1 ? 'cards' : 'browse';
      if (root.dataset.cue !== cue) root.dataset.cue = cue;
      frame = requestAnimationFrame(advance);
    };
    const events = ['pointerdown', 'wheel', 'keydown', 'touchstart'] as const;
    for (const event of events) window.addEventListener(event, handBack, { capture: true, passive: true });
    window.addEventListener('resize', recalc);
    document.addEventListener('visibilitychange', visibility);
    frame = requestAnimationFrame(advance);
    return () => {
      stopped = true;
      cancelAnimationFrame(frame);
      for (const event of events) window.removeEventListener(event, handBack, true);
      window.removeEventListener('resize', recalc);
      document.removeEventListener('visibilitychange', visibility);
      pointer.remove();
      delete root.dataset.touring;
      delete root.dataset.cue;
    };
  }, [enabled, finish]);
}
