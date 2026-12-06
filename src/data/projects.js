/** Portfolio projects. Add a project by adding an object here. */
export const drMeowMeow = {
  slug: 'dr-meow-meow',
  name: 'Dr. Meow Meow',
  liveUrl: 'https://drmeowmeow.up.railway.app/',
  demoUrl: 'https://drmeowmeow.up.railway.app/demo',
  summary:
    'A full-stack pet health and behavior tracking app, built with React on the frontend, a Node.js/Express REST API on the backend, and a MySQL database, with Firebase handling authentication.',
  stack: ['React', 'Node.js', 'Express', 'MySQL', 'Firebase Auth'],
  image: {
    src: '/images/dr-meow-meow-mascot.webp',
    width: 200,
    height: 173,
    alt: 'Dr. Meow Meow mascot: a kawaii Siamese cat dressed as a doctor',
  },
  caseStudy: [
    { to: '', label: 'Overview', end: true },
    { to: 'requirements', label: 'Requirements' },
    { to: 'database', label: 'DB Architecture' },
  ],
};

export const projects = [drMeowMeow];

export const projectPath = (project) => `/portfolio/${project.slug}`;
