/** Per-page <title>/description metadata, attached to routes via `handle.meta`. */
import { drMeowMeow, pentails } from '../data/projects';
import { personJsonLd } from '../seo';

export const homeMeta = {
  title: 'About',
  jsonLd: personJsonLd,
};

export const portfolioMeta = {
  title: 'Portfolio',
  description:
    'Full-stack web applications by Alice Barnes, with case studies covering requirements, information architecture and database design.',
};

export const resumeMeta = {
  title: 'Resume',
  description:
    'Resume of Alice Barnes: software engineer experienced in React, Node.js, Python, FastAPI and SQL, with a background in business operations and data validation.',
};

export const notFoundMeta = {
  title: 'Page not found',
  description: 'The page you were looking for does not exist.',
  noindex: true,
};

export const drMeowMeowMeta = {
  overview: {
    title: `${drMeowMeow.name} Case Study`,
    description: `${drMeowMeow.name}: ${drMeowMeow.summary}`,
  },
  requirements: {
    title: `${drMeowMeow.name}: Requirements & Information Architecture`,
    description: `How the ${drMeowMeow.name} sitemap evolved, and the user stories that defined its minimum viable product.`,
  },
  database: {
    title: `${drMeowMeow.name}: Database Architecture`,
    description: `How the ${drMeowMeow.name} entity-relationship diagram evolved for normalization, data isolation and long-term record keeping.`,
  },
};

export const pentailsMeta = {
  overview: {
    title: `${pentails.name} Case Study`,
    description: `${pentails.name}: ${pentails.summary}`,
  },
  database: {
    title: `${pentails.name}: Database Architecture`,
    description: `How the ${pentails.name} database changed as the app grew: normalization, newspaper editions, undo and storing hashes instead of secrets.`,
  },
};
