/** Site-wide constants. Every external URL used on the site lives here. */
export const site = {
  name: 'Alice Barnes',
  role: 'Software Engineer',
  url: 'https://alicebarnes.vercel.app',
  locale: 'en_US',
  description:
    'Alice Barnes is a software engineer who builds React, Node.js, Python and SQL applications and documents them end to end.',
  ogImage: {
    path: '/og-image.jpg',
    width: 1200,
    height: 630,
    alt: 'Alice Barnes, Software Engineer',
  },
  skills: ['JavaScript', 'SQL', 'HTML', 'CSS', 'Python'],
  pronouns: 'he/him',
  social: {
    github: { label: 'GitHub', url: 'https://github.com/ajbarnes-13' },
    linkedin: { label: 'LinkedIn', url: 'https://www.linkedin.com/in/alice-barnes-9a02b7167' },
  },
};

export const mainNav = [
  { to: '/', label: 'Home', end: true },
  { to: '/portfolio', label: 'Portfolio' },
  { to: '/resume', label: 'Resume' },
];
