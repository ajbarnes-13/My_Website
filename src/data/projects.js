/**
 * Portfolio projects. Add a project by adding an object here. Leave out `demoUrl` if there's no
 * demo. `liveLabel` replaces "Live app" on the button when visitors can't use the app yet.
 */
export const drMeowMeow = {
  slug: 'dr-meow-meow',
  name: 'Dr. Meow Meow',
  liveUrl: 'https://drmeowmeow.pet/',
  demoUrl: 'https://drmeowmeow.pet/demo',
  /** Shown next to the demo and live app buttons: what each one takes to use. */
  accessNote: 'The demo needs no account. The live app is free, but you need to sign up.',
  summary:
    'A full-stack pet health and behavior tracking app, built with React on the frontend, a Node.js/Express REST API on the backend, and a MySQL database, with Firebase handling authentication. An Android app is in progress.',
  stack: ['React', 'Node.js', 'Express', 'MySQL', 'Firebase Auth', 'React Native'],
  image: {
    src: '/images/dr-meow-meow-mascot.webp',
    width: 240,
    height: 299,
    alt: 'Dr. Meow Meow mascot: a kawaii Siamese cat dressed as a doctor',
  },
  caseStudy: [
    { to: '', label: 'Overview', hint: 'Why I built it and how to try it', end: true },
    {
      to: 'requirements',
      label: 'Requirements',
      hint: 'How the sitemap changed, and the user stories behind it',
    },
    {
      to: 'database',
      label: 'Database Architecture',
      hint: 'How the database design changed, and why',
    },
  ],
};

export const pentails = {
  slug: 'pentails',
  name: 'Pentails',
  liveUrl: 'https://pentails.com/',
  liveLabel: 'Visit pentails.com',
  accessNote: 'Still in development. Accounts are invite-only, but the waitlist is open and free.',
  summary:
    'A private journal that turns your entries into your own weekly or monthly newspaper. It has a React website, a Node.js/Express REST API and a MySQL database, with an Android app in progress.',
  stack: ['React', 'Node.js', 'Express', 'MySQL', 'Firebase Auth', 'React Native'],
  image: {
    src: '/images/pentails-mascot.webp',
    width: 240,
    height: 321,
    alt: 'Pentails mascot: a pen-tailed treeshrew hugging a large pen',
  },
  caseStudy: [
    { to: '', label: 'Overview', hint: "Why I'm building it and what works so far", end: true },
    {
      to: 'database',
      label: 'Database Architecture',
      hint: 'How the database design changed, and why',
    },
  ],
};

export const projects = [drMeowMeow, pentails];

/** The project shown on the home page. Its card is the only one marked as featured. */
export const featuredProject = drMeowMeow;

export const projectPath = (project) => `/portfolio/${project.slug}`;

/** URL of one of a project's `caseStudy` sections. */
export const sectionPath = (project, { to }) =>
  to ? `${projectPath(project)}/${to}` : projectPath(project);
