export type Palette = { from: string; via: string; to: string; accent: string };

export type Metric = { value: string; label: string };

export type Project = {
  id: string;
  title: string;
  year: string;
  genre: string;
  logline: string;
  stack: string[];
  build: string[];
  features: string[];
  metrics: Metric[];
  /** Optional public destination. Internal projects have no outbound button. */
  link?: string;
  linkLabel?: string;
  palette: Palette;
  motif: 'shield' | 'flow' | 'tenants';
};

export type Achievement = {
  id: string;
  title: string;
  org: string;
  detail: string;
  laurel: string;
  linkLabel?: string;
  link?: string;
};

export type Credit = { issuer: string; name: string; link: string };

export type Skill = { name: string; mono: string; note?: string };
export type SkillCategory = { id: string; title: string; subtitle: string; skills: Skill[] };

export type Episode = {
  code: string;
  title: string;
  description: string;
  tags: string[];
  runtime: string;
  palette: Palette;
};

export type Season = {
  number: number;
  title: string;
  period: string;
  synopsis: string;
  episodes: Episode[];
};

export const crimson: Palette = { from: '#24060b', via: '#6e0d1d', to: '#09070a', accent: '#ff3d5a' };
export const amber: Palette = { from: '#1c1003', via: '#6b3c06', to: '#0a0806', accent: '#ffb547' };
export const ocean: Palette = { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' };
export const violet: Palette = { from: '#120822', via: '#3d1a6e', to: '#07060c', accent: '#b98bff' };
export const jade: Palette = { from: '#03150f', via: '#0d5a40', to: '#050a08', accent: '#46e3a8' };

export type TopPick = { label: string; title: string; detail: string; palette: Palette };
/** Slides for the "▶ Play Intro" cinematic sequence. */
export type IntroSlide = { kicker: string; title: string; lines: string[]; chips?: string[] };

export type Profile = {
  fullName: string;
  displayName: string;
  firstName: string;
  seriesTag: string;
  originalLabel: string;
  role: string;
  tagline: string[];
  intro: string;
  location: string;
  email: string;
  links: { linkedin: string; github: string };
  interests: string[];
  badge: string;
  meta: string[];
  chips: { text: string; sub: string }[];
  facts: { k: string; v: string; s: string }[];
  stat: { v: string; k: string };
  projectIntro: string;
  sheetIntro: string;
  shelf: { heading: string; unit: string; label: string; short: string; summary?: string };
  pilot: string;
};

export type Education = { school: string; place?: string; degree: string; period?: string; score?: string };
export type Experience = { company: string; role: string; place: string; period: string; points: string[] };

export type Edition = {
  profile: Profile;
  education: Education[];
  experience: Experience[];
  projects: Project[];
  achievements: Achievement[];
  credits: Credit[];
  skillCategories: SkillCategory[];
  skillEvidence: Record<string, string[]>;
  seasons: Season[];
  topPicks: TopPick[];
  introSlides: IntroSlide[];
};
