import { amber, crimson, jade, ocean, violet, type Edition } from './model.ts';
import { credits } from './writing.ts';

const profile: Edition['profile'] = {
  fullName: 'Sahil Gogna',
  displayName: 'Sahil Gogna',
  firstName: 'SAHIL',
  seriesTag: 'THE SERIES',
  originalLabel: 'A GOGNA ORIGINAL',
  role: 'Data Engineer & Founder',
  tagline: ['Data Engineer', 'AI', 'Co-founder of ORU'],
  intro:
    'At RBC, I built tools for analysts and helped take an AI assistant from 1,000 to 10,000 users. Now I run ORU, the career community I wish I’d had when I started out.',
  location: 'Mississauga, Ontario',
  email: 'partnerships@joinoru.com',
  links: {
    linkedin: 'https://www.linkedin.com/in/gognasahil/',
    github: 'https://github.com/SahilGogna',
  },
  interests: ['Data engineering', 'AI applications', 'Mentorship'],
  badge: 'DATA·AI',
  meta: ['2017 – Present', 'ORU · RBC Borealis'],
  chips: [
    { text: '10K+ users', sub: 'RBC Assist' },
    { text: 'Co-founder', sub: 'ORU' },
    { text: 'Python · SQL · Spark', sub: 'Primary stack' },
  ],
  facts: [
    { k: 'Now', v: 'Co-founder, ORU', s: 'Career mentorship and peer learning' },
    { k: 'Previously', v: 'RBC & RBC Borealis', s: 'May 2022 – January 2026' },
    { k: 'Primary languages', v: 'Python and SQL', s: 'Data pipelines and AI applications' },
    { k: 'Based in', v: 'Mississauga, Ontario', s: 'Canada' },
  ],
  stat: { v: '10K+', k: 'AI users' },
  projectIntro:
    'An AI assistant for analysts, a community for people starting in tech and a tool for finding underserved markets. Open a title to see my part in it.',
  sheetIntro: 'Explore my work, education and writing, or download a one-page résumé to keep.',
  shelf: {
    heading: 'The ORU Drop',
    unit: 'issues',
    label: 'Articles',
    short: 'Issues',
    summary:
      'Selected writing on data careers, technical interviews, AI tools and finding a mentor. Browse the issues in Top Moments.',
  },
  pilot: 'Engineering & community',
};

const education: Edition['education'] = [
  { school: 'Montreal College of Information Technology', degree: 'Big Data' },
  { school: 'Collège LaSalle', degree: 'Mobile and Web Application Development' },
  { school: 'Thapar Institute', degree: 'Bachelor’s in Electronics and Communications Engineering' },
];

const experience: Edition['experience'] = [
  {
    company: 'ORU',
    role: 'Co-founder',
    place: 'Mississauga',
    period: 'Jan 2026 – Present',
    points: [
      'Run mentor calls, peer interview practice and workshops for job seekers and working engineers.',
      'Co-created Hands-On Data Analytics with Harsh Punjabi, a course built around four industry projects.',
    ],
  },
  {
    company: 'RBC Borealis',
    role: 'Senior Data Engineer',
    place: 'Toronto',
    period: 'Jan 2025 – Jan 2026',
    points: [
      'Built retrieval APIs and MCP servers for Capital Markets analysts on the founding RBC Assist team.',
      'Defined adoption and accuracy metrics as the platform grew from 1,000 to more than 10,000 users.',
    ],
  },
  {
    company: 'RBC',
    role: 'Senior Data Engineer',
    place: 'Toronto',
    period: 'May 2022 – Dec 2024',
    points: [
      'Led a three-person team that automated market scoring with Spark, Snowflake and Tableau, saving more than 20 hours of reporting each month.',
    ],
  },
  {
    company: 'ALDO Group',
    role: 'Data Integrations Developer',
    place: 'Montréal',
    period: '2021 – 2022',
    points: ['Built data integrations for ALDO’s North American stores.'],
  },
];

const projects: Edition['projects'] = [
  {
    id: 'rbc-assist',
    title: 'RBC Assist',
    year: '2025',
    genre: 'Enterprise AI • Retrieval',
    logline: 'An internal AI assistant that brings research models into the daily work of bank employees.',
    stack: ['Python', 'FastAPI', 'RAG', 'Docker', 'OpenShift'],
    build: [
      'I joined the founding team and built retrieval APIs that let analysts use research models in production. I also built MCP servers for the Capital Markets team.',
      'I worked on adoption dashboards that tracked how often people used each feature and how accurate the answers were. The team used those measures to decide what to improve next.',
    ],
    features: [
      'Retrieval-augmented generation',
      'APIs for Capital Markets analysts',
      'Model Context Protocol servers',
      'Usage and accuracy dashboards',
    ],
    metrics: [
      { value: '1K', label: 'early users' },
      { value: '10K+', label: 'users after rollout' },
      { value: '10×', label: 'growth in adoption' },
    ],
    palette: { from: '#2a0610', via: '#7a0f24', to: '#0b0710', accent: '#ff3d5a' },
    motif: 'shield',
  },
  {
    id: 'oru',
    title: 'ORU Community',
    year: '2026',
    genre: 'Mentorship • Education',
    logline: 'A place to pick a mentor, rehearse an interview with a peer and learn data skills by doing the work.',
    stack: ['Mentorship', 'Workshops', 'Peer learning'],
    build: [
      'When I was a student, I sent cold messages to people doing the work I wanted to do. I co-founded ORU so someone starting today could choose a mentor and book time with them directly.',
      'I teach through live sessions, write The ORU Drop and built a hands-on analytics course with Harsh Punjabi. Each of its four projects starts with an industry problem.',
    ],
    features: [
      'Mentor booking',
      'Mock interviews',
      'Data analytics projects',
      'Live workshops',
      'The ORU Drop newsletter',
    ],
    metrics: [
      { value: '16', label: 'mentors featured in the roster' },
      { value: '4', label: 'industry projects in the course' },
      { value: String(credits.length), label: 'selected newsletter issues' },
    ],
    link: 'https://joinoru.com/',
    linkLabel: 'Visit ORU',
    palette: { from: '#1a0d02', via: '#8a4a07', to: '#0a0806', accent: '#ffb547' },
    motif: 'flow',
  },
  {
    id: 'market-potential',
    title: 'Market Potential',
    year: '2022–24',
    genre: 'Data engineering • Analytics',
    logline: 'A scoring system to help banking teams find small businesses in industries they were overlooking.',
    stack: ['Spark', 'Snowflake', 'Tableau', 'SQL'],
    build: [
      'I worked with business partners to define what made a market attractive and turned those criteria into a scoring model. We combined public and internal data to compare industries.',
      'I led a three-person team through the backlog and delivery. Our automated pipeline replaced a monthly reporting task and put the rankings in a Tableau dashboard.',
    ],
    features: [
      'Industry scoring',
      'Public and internal data integration',
      'Automated reporting',
      'Executive dashboards',
    ],
    metrics: [
      { value: '20+', label: 'hours saved each month' },
      { value: '3', label: 'team members' },
      { value: '1', label: 'shared scoring system' },
    ],
    palette: { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' },
    motif: 'tenants',
  },
];

const achievements: Edition['achievements'] = [
  {
    id: 'assist',
    title: '10K+ Users',
    org: 'RBC Assist',
    detail: 'Helped scale an internal AI assistant from its first 1,000 users to more than 10,000.',
    laurel: 'AI adoption',
  },
  {
    id: 'course',
    title: 'Four Projects',
    org: 'Hands-On Data Analytics',
    detail: 'Co-created a course with Harsh Punjabi around four industry problems.',
    laurel: 'Teaching',
    link: 'https://joinoru.com/course/hands-on-data-analytics',
    linkLabel: 'View course',
  },
  {
    id: 'reporting',
    title: '20+ Hours Saved',
    org: 'RBC',
    detail: 'Automated a monthly report so banking teams could compare underserved markets faster.',
    laurel: 'Every month',
  },
  {
    id: 'creator',
    title: '200K+ Followers',
    org: 'Data & careers',
    detail: 'Built an audience across platforms by teaching data skills and sharing career lessons.',
    laurel: 'Community',
  },
  {
    id: 'speaking',
    title: 'On Stage',
    org: 'Guest speaker',
    detail: 'Spoke at Conestoga College’s Elevate Expo and on a recruiter panel at the University of Toronto.',
    laurel: 'Live events',
  },
];

const skillCategories: Edition['skillCategories'] = [
  {
    id: 'languages',
    title: 'Core Stack',
    subtitle: 'Pipelines and APIs',
    skills: [
      { name: 'Python', mono: 'Py', note: 'Primary' },
      { name: 'SQL', mono: 'SQ' },
      { name: 'Spark', mono: 'Sp' },
      { name: 'FastAPI', mono: 'Fa' },
    ],
  },
  {
    id: 'data',
    title: 'Data Engineering',
    subtitle: 'Ingestion and orchestration',
    skills: [
      { name: 'Airflow', mono: 'Af' },
      { name: 'Kafka', mono: 'Ka' },
      { name: 'Snowflake', mono: 'Sn' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    subtitle: 'Serving AI models',
    skills: [
      { name: 'RAG', mono: 'Rg' },
      { name: 'MCP', mono: 'Mc' },
    ],
  },
  {
    id: 'infra',
    title: 'Infra & Tools',
    subtitle: 'From code to production',
    skills: [
      { name: 'Docker', mono: 'Dk' },
      { name: 'OpenShift', mono: 'Os' },
      { name: 'GitHub Actions', mono: 'Gh' },
      { name: 'AWS', mono: 'Aw' },
      { name: 'GCP', mono: 'Gc' },
    ],
  },
  {
    id: 'analytics',
    title: 'Analytics',
    subtitle: 'Deciding what to measure',
    skills: [
      { name: 'Tableau', mono: 'Tb' },
      { name: 'Dashboards', mono: 'Db' },
      { name: 'KPI Design', mono: 'Kp' },
    ],
  },
  {
    id: 'product',
    title: 'Product',
    subtitle: 'Research and delivery',
    skills: [
      { name: 'User Research', mono: 'Ur' },
      { name: 'Roadmaps', mono: 'Rm' },
      { name: 'MVP Design', mono: 'Mv' },
      { name: 'Agile', mono: 'Ag' },
    ],
  },
  {
    id: 'interests',
    title: 'Interests',
    subtitle: 'What I’m working on next',
    skills: [
      { name: 'AI Agents', mono: 'Ai' },
      { name: 'Mentoring', mono: 'Me' },
      { name: 'Writing', mono: 'Wr' },
    ],
  },
];

const skillEvidence: Edition['skillEvidence'] = {
  Python: ['RBC Assist APIs', 'Hands-On Data Analytics'],
  SQL: ['RBC market scoring', 'Hands-On Data Analytics'],
  Spark: ['RBC market potential pipeline'],
  Airflow: ['Data workflows at RBC'],
  Kafka: ['Data engineering at RBC'],
  Snowflake: ['Market potential scoring'],
  RAG: ['Retrieval pipelines for RBC Assist'],
  FastAPI: ['RBC Assist retrieval APIs'],
  MCP: ['Tools for Capital Markets analysts'],
  Docker: ['RBC Assist services'],
  OpenShift: ['RBC Assist deployment'],
  'GitHub Actions': ['RBC Assist deployments'],
  AWS: ['Cloud tools'],
  GCP: ['Cloud tools'],
  Tableau: ['Market reporting at RBC', 'Taught at MCIT'],
  Dashboards: ['RBC Assist adoption and accuracy'],
  'KPI Design': ['Feature usage and answer accuracy'],
  'User Research': ['Job seeker interviews and mentoring calls'],
  Roadmaps: ['RBC market scoring backlog'],
  'MVP Design': ['Mentor booking and resource library'],
  Agile: ['Delivery with a three-person team at RBC'],
  'AI Agents': ['ORU workshops and The ORU Drop'],
  Mentoring: ['ORU mentor sessions'],
  Writing: ['The ORU Drop'],
};

const seasons: Edition['seasons'] = [
  {
    number: 1,
    title: 'First Steps',
    period: '2017 – 2019',
    synopsis: 'My first engineering job and a project to help students talk to people a few steps ahead.',
    episodes: [
      {
        code: 'S01 E01',
        title: 'The First Job',
        description: 'I started at Nagarro as a trainee and moved into a junior associate role.',
        tags: ['Engineering', 'Nagarro'],
        runtime: '2017 – 2018',
        palette: amber,
      },
      {
        code: 'S01 E02',
        title: 'UnsaidTalks',
        description: 'I co-founded UnsaidTalks to connect students with senior classmates and alumni.',
        tags: ['Community', 'Mentorship'],
        runtime: '2017 – 2019',
        palette: violet,
      },
    ],
  },
  {
    number: 2,
    title: 'Starting Over',
    period: '2020 – 2022',
    synopsis: 'In Montréal I studied data, taught Tableau and worked on integrations for a retail network.',
    episodes: [
      {
        code: 'S02 E01',
        title: 'The Classroom',
        description: 'I taught Tableau as a teaching assistant at Montreal College of Information Technology.',
        tags: ['Tableau', 'MCIT'],
        runtime: '2020 – 2021',
        palette: violet,
      },
      {
        code: 'S02 E02',
        title: 'Retail Data',
        description: 'At ALDO, I built integrations for stores across North America.',
        tags: ['Data', 'ALDO'],
        runtime: '2021 – 2022',
        palette: ocean,
      },
    ],
  },
  {
    number: 3,
    title: 'Inside RBC',
    period: '2022 – 2024',
    synopsis: 'The banking team needed a faster way to spot industries with underserved small businesses.',
    episodes: [
      {
        code: 'S03 E01',
        title: 'The Question',
        description: 'I worked with business partners to define how to score market potential across industries.',
        tags: ['Product', 'Research'],
        runtime: 'RBC',
        palette: ocean,
      },
      {
        code: 'S03 E02',
        title: 'The Pipeline',
        description:
          'Our team connected Spark, Snowflake and Tableau to replace more than 20 hours of manual reporting each month.',
        tags: ['Spark', 'Snowflake', 'Tableau'],
        runtime: '2022 – 2024',
        palette: jade,
      },
    ],
  },
  {
    number: 4,
    title: 'Building RBC Assist',
    period: '2025 – 2026',
    synopsis: 'Our founding team took a research model into production and watched usage grow tenfold.',
    episodes: [
      {
        code: 'S04 E01',
        title: 'The First API',
        description:
          'I built retrieval APIs with FastAPI so analysts could use our research models in their daily work.',
        tags: ['Python', 'RAG', 'FastAPI'],
        runtime: 'RBC Borealis',
        palette: crimson,
      },
      {
        code: 'S04 E02',
        title: 'Going Live',
        description: 'I packaged services with Docker and deployed them with GitHub Actions and OpenShift.',
        tags: ['Docker', 'OpenShift'],
        runtime: 'Production',
        palette: amber,
      },
      {
        code: 'S04 E03',
        title: 'Ten Thousand',
        description: 'As the platform grew, I tracked feature use and answer quality to guide the team’s next release.',
        tags: ['Analytics', 'KPIs'],
        runtime: '10K+ users',
        palette: ocean,
      },
    ],
  },
  {
    number: 5,
    title: 'Building ORU',
    period: '2026 – Present',
    synopsis: 'In January 2026 I left RBC to work full time on the career community I wished I’d had as a student.',
    episodes: [
      {
        code: 'S05 E01',
        title: 'The Leap',
        description: 'I traded a bank job for a room full of people trying to land their first job in tech.',
        tags: ['ORU', 'Mentoring'],
        runtime: 'January 2026',
        palette: crimson,
      },
      {
        code: 'S05 E02',
        title: 'In the Room',
        description:
          'We bring job seekers, recruiters and engineers together for workshops, conversations and practice interviews.',
        tags: ['Events', 'Community'],
        runtime: 'Live sessions',
        palette: jade,
      },
      {
        code: 'S05 E03',
        title: 'Hands On',
        description: 'Harsh Punjabi and I built a data analytics course around four industry projects.',
        tags: ['Analytics', 'Teaching'],
        runtime: 'Four projects',
        palette: violet,
      },
    ],
  },
];

const topPicks: Edition['topPicks'] = [
  { label: 'Core stack', title: 'Python & SQL', detail: 'Pipelines, APIs and analysis', palette: amber },
  { label: 'The AI Original', title: 'RBC Assist', detail: 'From 1,000 to 10,000+ users', palette: crimson },
  { label: 'The community', title: 'ORU', detail: 'Full time since 2026', palette: ocean },
  { label: 'Time saved', title: '20+ hours', detail: 'Every month at RBC', palette: violet },
  { label: 'Teaching', title: 'Hands-On Data Analytics', detail: 'Four industry projects', palette: jade },
  { label: 'On stage', title: 'Elevate Expo', detail: 'Conestoga College', palette: amber },
  { label: 'Writing', title: 'The ORU Drop', detail: 'A newsletter about starting a career in tech', palette: crimson },
  { label: 'First venture', title: 'UnsaidTalks', detail: 'Students meet alumni', palette: ocean },
  { label: 'Visual analytics', title: 'Tableau', detail: 'From teaching to executive dashboards', palette: jade },
  { label: 'Early work', title: 'ALDO', detail: 'Data integrations across North America', palette: violet },
];

const introSlides: Edition['introSlides'] = [
  {
    kicker: 'The beginning',
    title: 'UnsaidTalks',
    lines: ['I wanted students to have someone to ask.', 'In 2017 I co-founded a way for them to meet alumni.'],
  },
  {
    kicker: 'Education',
    title: 'Montréal',
    lines: ['I moved to a new city to study data and web development.', 'I also got to teach Tableau at MCIT.'],
    chips: ['Big Data', 'Web Development', 'Tableau'],
  },
  {
    kicker: 'Data engineering',
    title: '20 hours a month',
    lines: ['That’s how much reporting time we saved at RBC.', 'I led the team that automated market scoring.'],
    chips: ['Spark', 'SQL', 'Snowflake'],
  },
  {
    kicker: 'AI applications',
    title: 'RBC Assist',
    lines: [
      'Our internal assistant grew from 1,000 to 10,000+ users.',
      'I built APIs and helped the team measure answer quality.',
    ],
    chips: ['Python', 'FastAPI', 'OpenShift'],
  },
  {
    kicker: 'The decision',
    title: 'January 2026',
    lines: ['I left RBC to build ORU full time.', 'I wanted new job seekers to have people in their corner.'],
  },
  {
    kicker: 'The classroom',
    title: 'Hands-On Analytics',
    lines: ['Harsh Punjabi and I turned four industry problems', 'into projects students could tackle themselves.'],
  },
  {
    kicker: 'Current work',
    title: 'Inside ORU',
    lines: ['Mentor calls, peer interviews and live workshops.', 'The best part is hearing who got the job.'],
  },
];

export default {
  profile,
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
} satisfies Edition;
