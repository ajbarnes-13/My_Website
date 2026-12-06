import { site } from './data/site';

/** @typedef {{ title?: string, description?: string, noindex?: boolean, jsonLd?: object }} PageMeta */

export function formatTitle(title) {
  return title ? `${title} | ${site.name}` : `${site.name} | ${site.role}`;
}

export function canonicalUrl(pathname) {
  return pathname === '/' ? `${site.url}/` : `${site.url}${pathname.replace(/\/+$/, '')}`;
}

/** Merges the `handle.meta` of every matched route; deeper routes win. */
export function getRouteMeta(matches) {
  return matches.reduce(
    (acc, match) => ({ ...acc, ...(match.handle ?? match.route?.handle)?.meta }),
    {
      description: site.description,
    },
  );
}

const escapeHtml = (value) =>
  String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');

/** Escapes JSON for safe embedding inside a <script> element. */
const serializeJson = (value) => JSON.stringify(value).replaceAll('<', '\\u003c');

/**
 * Per-page <head> markup written into the pre-rendered HTML.
 * @param {PageMeta} meta
 * @param {string} pathname
 */
export function renderHeadTags(meta, pathname) {
  const title = formatTitle(meta.title);
  const url = canonicalUrl(pathname);
  const image = `${site.url}${site.ogImage.path}`;
  const tags = [
    `<title>${escapeHtml(title)}</title>`,
    `<meta name="description" content="${escapeHtml(meta.description)}" />`,
    meta.noindex
      ? '<meta name="robots" content="noindex" />'
      : `<link rel="canonical" href="${escapeHtml(url)}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${escapeHtml(site.name)}" />`,
    `<meta property="og:locale" content="${site.locale}" />`,
    `<meta property="og:title" content="${escapeHtml(title)}" />`,
    `<meta property="og:description" content="${escapeHtml(meta.description)}" />`,
    `<meta property="og:url" content="${escapeHtml(url)}" />`,
    `<meta property="og:image" content="${escapeHtml(image)}" />`,
    `<meta property="og:image:width" content="${site.ogImage.width}" />`,
    `<meta property="og:image:height" content="${site.ogImage.height}" />`,
    `<meta property="og:image:alt" content="${escapeHtml(site.ogImage.alt)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
  ];
  if (meta.jsonLd) {
    tags.push(`<script type="application/ld+json">${serializeJson(meta.jsonLd)}</script>`);
  }
  return tags.join('\n    ');
}

/** schema.org Person, used on the home page. */
export const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: site.name,
  jobTitle: site.role,
  url: `${site.url}/`,
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Lawrence',
    addressRegion: 'KS',
    addressCountry: 'US',
  },
  sameAs: Object.values(site.social).map((s) => s.url),
};
