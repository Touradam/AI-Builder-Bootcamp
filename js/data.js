const SITE_NAME = 'AI Mastery Program';
const COPYRIGHT_HOLDER = 'adamatourelab';
const LOGO_SRC = 'assets/logo.svg';
const programTagline = 'Learn how to build with AI before AI learns to replace you.';

const instructorProfile = {
  name: 'Adama Touré',
  role: 'AI Builder instructor',
  lab: 'Adama Touré Lab',
  photo: 'assets/adama.jpg',
  tagline: 'Click to learn more',
  bio: [
    'Adama Touré is a renewable energy engineer, entrepreneur, educator, and systems thinker dedicated to helping people use technology to improve their lives and create a better future.',
    'Raised in Conakry, Guinea, where unreliable electricity and water scarcity were part of everyday life, Adama developed a deep commitment to solving the infrastructure challenges that limit human potential. His work is driven by a mission to expand access to clean energy, knowledge, and technology while helping communities become more resilient to climate and economic challenges.',
    'With a multidisciplinary background spanning architecture, physics, mathematics, renewable energy engineering, and artificial intelligence, Adama brings a systems-level perspective to problem solving. He is the founder of SEPT (Solar Energy Protection Technology), where he develops intelligent hardware and machine learning solutions that make solar energy systems safer, smarter, and more reliable.',
    'Beyond his work in renewable energy, Adama is passionate about teaching others how to understand and build with AI. He believes that AI will become one of the most important technologies of our time, and that the people who learn to work alongside it will have the greatest ability to create opportunities, solve problems, and shape the future.',
    'His teaching philosophy is simple: technology should empower people, not replace them. Through this program, students will learn not only how to use AI tools, but how to think critically, build practical solutions, and become creators in the AI era rather than passive consumers of technology.',
    'At his core, Adama is building more than technology—he is helping people develop the skills, mindset, and confidence needed to thrive in a rapidly changing world.',
  ],
};

const NOTION_FORM_URL =
  'https://touradam.notion.site/3ae2b0c9b1298068a814eb7107ec24c9?pvs=105';

const cohortSchedule = {
  cohortName: 'January 2027 Cohort',
  cohortEyebrow: 'AI Mastery Program · January 2027',
  // Reference Saturday at 8:00 AM Pacific for local-time conversion.
  // The public start stays "the beginning of January 2027" until a day is locked.
  firstSessionDate: '2027-01-02',
  firstSessionDateTime: '2027-01-02T08:00:00-08:00',
  showCountdown: false,
  firstSessionDay: 'the beginning of January 2027',
  firstSessionTime: '8:00–10:00 AM Pacific Time',
  firstSessionLabel: 'Session 1 · AI and Cursor',
  dateRangeLabel: 'the beginning of January 2027',
  timezone: 'America/Los_Angeles',
  timezoneLabel: 'Pacific Time',
  durationLabel: 'About six weeks',
  sessionCountLabel: '12 Sessions',
  saturdayTime: '8:00–10:00 AM',
  sundayTime: '8:00–10:00 AM',
  sessionStartHour: 8,
  sessionEndHour: 10,
  sessionDurationHours: 2,
  weeklyScheduleSummary: 'Saturday and Sunday, 8:00–10:00 AM Pacific Time',
  offerLine: 'About six weeks · 12 live sessions',
  paidProgramNote: 'Tuition will be shared before the cohort opens.',
};

const cohortEnrollment = {
  freeForFriends: false,
  requiresCode: false,
  showPaymentPlans: false,
  cta: 'Request a Seat',
  enrollTitle: 'Request a seat',
  enrollSummary:
    'This is the full program, opening at the beginning of January 2027. Tuition is not posted yet. Complete the form and we will write when seats open.',
  enrollButton: 'Continue to the Form',
  confirmNote:
    'Nothing is due today. We will follow up after your request, and tuition will be shared before you are asked to pay.',
};

const cohortPricing = {
  headline: 'Jan 2027',
  referralSubline: 'Full program',
};

const paymentPlans = [];

const betaLearnTopics = [
  {
    title: 'Creators and founders',
    description: 'You have an idea and want it on the internet, without waiting on a developer.',
  },
  {
    title: 'Professionals',
    description: 'You already use AI chat. This is how you direct the tools and ship the work.',
  },
  {
    title: 'Complete beginners',
    description: 'No programming background. You type, review what the AI changes, and approve it.',
  },
];

const betaGateDigits1 = [1, 2, 3, 5, 8];
const betaGateDigits2 = [1, 2, 3, 5, 8];
const betaGatePairs = [13, 21, 34, 55, 89];

const floatingEquations = [
  {
    html: '<span class="math-sym">V</span><span class="math-op">=</span><span class="math-sym">I</span><span class="math-op">·</span><span class="math-sym">R</span>',
    x: 6, y: 18, size: 1.35, rot: -8, duration: 22,
  },
  {
    html: '<span class="math-sym">F</span><span class="math-op">=</span><span class="math-sym">m</span><span class="math-sym">a</span>',
    x: 82, y: 12, size: 1.5, rot: 5, duration: 26,
  },
  {
    html: '<span class="math-sym">E</span><span class="math-op">=</span><span class="math-sym">mc</span><span class="math-op">²</span>',
    x: 72, y: 78, size: 1.2, rot: -4, duration: 24,
  },
  {
    html: '<span class="math-sym">P</span><span class="math-op">=</span><span class="math-sym">IV</span>',
    x: 10, y: 82, size: 1.1, rot: 7, duration: 20,
  },
  {
    html: '<span class="math-sym">F</span><span class="math-op">=</span><span class="math-op">−</span><span class="math-sym">kx</span>',
    x: 48, y: 8, size: 1.15, rot: -2, duration: 28,
  },
  {
    html: '<span class="math-sym">v</span><span class="math-op">=</span><span class="math-sym">u</span><span class="math-op">+</span><span class="math-sym">at</span>',
    x: 90, y: 48, size: 1.05, rot: 6, duration: 23,
  },
  {
    html: '<span class="math-sym">W</span><span class="math-op">=</span><span class="math-sym">Fd</span>',
    x: 4, y: 52, size: 1.25, rot: -6, duration: 25,
  },
  {
    html: '<span class="math-sym">p</span><span class="math-op">=</span><span class="math-sym">mv</span>',
    x: 58, y: 88, size: 1.1, rot: 3, duration: 21,
  },
];

const floatingEquationsHero = [
  { html: '<span class="math-sym">V</span><span class="math-op">=</span><span class="math-sym">IR</span>', x: 88, y: 22, size: 2.2, rot: 12, duration: 30 },
  { html: '<span class="math-sym">F</span><span class="math-op">=</span><span class="math-sym">ma</span>', x: 4, y: 38, size: 2.5, rot: -10, duration: 32 },
  { html: '<span class="math-sym">E</span><span class="math-op">=</span><span class="math-sym">mc</span><span class="math-op">²</span>', x: 92, y: 62, size: 1.8, rot: 8, duration: 28 },
  { html: '<span class="math-sym">P</span><span class="math-op">=</span><span class="math-sym">VI</span>', x: 2, y: 72, size: 1.6, rot: -5, duration: 26 },
];

/* Hotspot bounds match course-roadmap.svg viewBox 1600×900. The live page uses the flip cards. */
const roadmapHotspots = [
  { phase: 1, x: 5, y: 37.778, w: 15.125, h: 32.444 },
  { phase: 2, x: 48.75, y: 37.778, w: 15.125, h: 32.444 },
];

const roadmapPhases = [
  {
    id: 1,
    tag: 'Week 1',
    title: 'Start Building',
    lead: 'Cursor, and a first site',
    when: 'Saturday and Sunday · 8:00–10:00 AM Pacific',
    sessions: ['S1: AI and Cursor', 'S2: Build a portfolio'],
    outcome: 'Outcome: a site in the browser',
    icon: '01',
    summary: 'Leave week one with Cursor installed and a portfolio you built yourself.',
    sessionDetails: [
      { label: 'S1', day: 'Saturday', type: 'Live', title: 'AI and Cursor', description: 'See what AI can and cannot do, install Cursor, and open a first page in the browser.' },
      { label: 'S2', day: 'Sunday', type: 'Live', title: 'Build Your Portfolio', description: 'Learn HTML, CSS, and JavaScript while you build a portfolio in Cursor.' },
    ],
  },
  {
    id: 2,
    tag: 'Week 2',
    title: 'Go Live',
    lead: 'GitHub, then a card you can share',
    when: 'Saturday and Sunday · 8:00–10:00 AM Pacific',
    sessions: ['S3: Git and GitHub Pages', 'S4: Digital business card'],
    outcome: 'Outcome: a live link',
    icon: '02',
    summary: 'Leave week two with the work saved on GitHub and a page other people can open.',
    sessionDetails: [
      { label: 'S3', day: 'Saturday', type: 'Live', title: 'Git, GitHub, and Pages', description: 'Save the project with Git, push it to GitHub, and publish a live link on GitHub Pages.' },
      { label: 'S4', day: 'Sunday', type: 'Live', title: 'Digital Business Card', description: 'Run the full loop again: prompt, build a digital business card, and ship it live.' },
    ],
  },
  {
    id: 3,
    tag: 'Week 3',
    title: 'Useful Tools',
    lead: 'A browser extension and an app you use',
    when: 'Saturday and Sunday · 8:00–10:00 AM Pacific',
    sessions: ['S5: Chrome extension', 'S6: AI notes app'],
    outcome: 'Outcome: tools you open yourself',
    icon: '03',
    summary: 'Leave week three with a Chrome extension and a notes app you can actually use.',
    sessionDetails: [
      { label: 'S5', day: 'Saturday', type: 'Live', title: 'Chrome Extension and OpenAI', description: 'Build a local Chrome extension that chats, summarizes a page, and drafts a reply.' },
      { label: 'S6', day: 'Sunday', type: 'Live', title: 'An AI Notes App', description: 'Build a notes tool that can summarize, improve writing, and keep your notes on your computer.' },
    ],
  },
  {
    id: 4,
    tag: 'Week 4',
    title: 'Agents',
    lead: 'Python, then a team of agents',
    when: 'Saturday and Sunday · 8:00–10:00 AM Pacific',
    sessions: ['S7: Python', 'S8: Agent teams'],
    outcome: 'Outcome: agents you direct',
    icon: '04',
    summary: 'Leave week four able to run a Python pipeline and steer a team of AI agents.',
    sessionDetails: [
      { label: 'S7', day: 'Saturday', type: 'Live', title: 'Python', description: 'Learn why Python is the language used to build with AI, then run a pipeline from search to a PDF report.' },
      { label: 'S8', day: 'Sunday', type: 'Live', title: 'AI Agent Teams', description: 'Build a CrewAI team you steer from a web page: roles, models, and prompts you control.' },
    ],
  },
  {
    id: 5,
    tag: 'Week 5',
    title: 'Capstone',
    lead: 'Your idea, as a real app',
    when: 'Saturday and Sunday · 8:00–10:00 AM Pacific',
    sessions: ['S9: Kickoff and spec', 'S10: Next.js app'],
    outcome: 'Outcome: an app that is yours',
    icon: '05',
    summary: 'Leave week five with your own capstone running as a Next.js app.',
    sessionDetails: [
      { label: 'S9', day: 'Saturday', type: 'Live', title: 'Capstone Kickoff', description: 'Choose a track, write a one-page spec, and set up the repo for a product you own.' },
      { label: 'S10', day: 'Sunday', type: 'Live', title: 'The Full-Stack Leap', description: 'Turn the capstone into a Next.js app with a database and sign-in.' },
    ],
  },
  {
    id: 6,
    tag: 'Week 6',
    title: 'Showcase',
    lead: 'Deploy, then present the work',
    when: 'Saturday and Sunday · 8:00–10:00 AM Pacific',
    sessions: ['S11: Deploy on Hostinger', 'S12: Project showcase'],
    outcome: 'Outcome: a product you present',
    icon: '06',
    summary: 'Close the program with the app online, then present what you built.',
    sessionDetails: [
      { label: 'S11', day: 'Saturday', type: 'Live', title: 'Deploy Day', description: 'Deploy the Next.js capstone on Hostinger, connect a domain, and turn on SSL.' },
      { label: 'S12', day: 'Sunday', type: 'Live', title: 'Project Showcase', description: 'Present the product, the repo, and the live link. Share what you built and what you learned.' },
    ],
  },
];
