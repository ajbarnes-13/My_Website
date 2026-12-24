# Alice Barnes: Portfolio

Personal portfolio website: about me, project case studies and resume.

**Live site:** <https://alicebarnes.vercel.app>

## Tech stack

- **React 19** + **React Router** (data router), bundled with **Vite**
- **Pre-rendered at build time**: every route ships as real HTML, then hydrates. Crawlers and link
  previews get full content and metadata, and first paint doesn't wait for JavaScript.
- **CSS**: design tokens and shared utilities in `src/styles/global.css`, plus CSS Modules for
  component styles. No CSS framework.
- **Self-hosted fonts** (`@fontsource/lato`): no third-party requests at all.
- **Hosting**: Vercel (static), configured in `vercel.json`.

## Getting started

Requires Node.js 20.19+ (see `.nvmrc`).

```bash
npm install
npm run dev        # dev server at http://localhost:5173
npm run build      # production build + pre-render into dist/
npm run preview    # serve dist/ exactly as Vercel will (clean URLs, redirects, 404, headers)
```

## Quality checks

| Command            | What it does                                                                                                                                                                                     |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `npm run lint`     | oxlint (React, hooks, jsx-a11y, import rules) + Stylelint                                                                                                                                        |
| `npm run format`   | Prettier (`format:check` in CI)                                                                                                                                                                  |
| `npm test`         | Vitest + Testing Library: routes, metadata, pre-render output                                                                                                                                    |
| `npm run test:e2e` | Playwright on Chromium, Firefox, WebKit and mobile against the built site: axe WCAG 2.2 AA scans, deep links, 404s, redirects, security headers, keyboard navigation, print layout, 320px reflow |
| `npm run check`    | All of the above, in CI order                                                                                                                                                                    |

The first time you run the e2e tests, install the browsers with `npx playwright install`.

GitHub Actions runs every check plus Lighthouse budgets (`lighthouserc.json`) on each push and pull
request. Dependabot keeps dependencies current.

## Project structure

```
src/
  data/          Content and constants: site info, projects, resume (edit these to update the site)
  pages/         One component per route; meta.js holds each page's <title> and description
  layouts/       RootLayout (header, main, footer) and ProjectLayout (case-study tabs)
  components/    Reusable UI: ExternalLink, PillNav, Diagram, ProjectCard, ResumeActions…
  hooks/         useHydrated, useRouteChangeEffects (title, focus and canonical on navigation)
  styles/        global.css: tokens, base styles, utilities, print styles
  routes.jsx     Route tree (single source of truth for URLs)
  seo.js         Title, canonical, Open Graph and JSON-LD helpers
  entry-client.jsx / entry-server.jsx
scripts/
  prerender.js   Renders every route to dist/*.html, plus 404.html and sitemap.xml
  serve.js       Local static server that applies vercel.json rules
tests/e2e/       Playwright specs
```

## Adding a project

1. Add an object to `src/data/projects.js`, and its picture to `public/images/`. Leave out `demoUrl`
   if there's no demo. The home page shows `featuredProject`, set in the same file.
2. Add its case-study pages under `src/pages/projects/` and their metadata to `src/pages/meta.js`.
3. Register the routes in `src/routes.jsx`. Pre-rendering and the sitemap pick them up
   automatically.

## Updating the resume

The web resume is rendered from `src/data/resume.js`, which also supplies the "Additional
Engineering Work" list on the Portfolio page (every resume project without a case study). The
downloadable PDF is `src/assets/Alice-Barnes-Resume.pdf`. Update both together. The PDF gets a fingerprinted URL at
build time, is only linked after JavaScript runs, and is excluded from search engines
(`robots.txt` + `X-Robots-Tag`).

## Analytics

Page views are counted with Vercel Web Analytics (`@vercel/analytics`), which sets no cookies.
`SiteAnalytics` loads it only when the page is served from the live address in
`src/data/site.js`, so local runs, CI and preview deployments are never counted. If the site moves
to a new domain, update `site.url` there. See the numbers under the project's **Analytics** tab on
Vercel.

## Contact details

My email address lives in `src/data/site.js` and is only shown through `EmailItem`, which renders in
the browser and never in the pre-rendered HTML. That keeps it away from crawlers that don't run
JavaScript; tests enforce it on every page.

## Deployment

Vercel builds with `npm run build` and serves `dist/`. In the Vercel project settings, the **Root
Directory** must be the repository root.
