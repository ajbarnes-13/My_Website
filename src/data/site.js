/** Site-wide constants. Every external URL used on the site lives here. */
export const site = {
  name: 'Alice Barnes',
  role: 'Full-Stack Web Engineer',
  url: 'https://alicebarnes.vercel.app',
  locale: 'en_US',
  description:
    'Alice Barnes is a full-stack web engineer and technical writer who builds React, Node.js and SQL applications and documents them end to end.',
  ogImage: {
    path: '/og-image.jpg',
    width: 1200,
    height: 630,
    alt: 'Alice Barnes, Full-Stack Web Engineer and Technical Writer',
  },
  skills: ['JavaScript', 'SQL', 'HTML', 'CSS', 'Python'],
  location: 'Lawrence, KS',
  pronouns: 'he/him',
  /** Kept split so the address never appears verbatim in the pre-rendered HTML. */
  email: { user: 'alice.m.j.barnes', domain: 'gmail.com' },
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
