import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouterProvider, createStaticHandler, createStaticRouter } from 'react-router';
import { collectPaths, notFoundPath, routes } from './routes';
import { getRouteMeta, renderHeadTags } from './seo';

export { site } from './data/site';
export const pagePaths = collectPaths(routes);
export { notFoundPath };

/** Renders one URL to static HTML plus its <head> tags. Used by scripts/prerender.js. */
export async function render(pathname) {
  const { query, dataRoutes } = createStaticHandler(routes);
  const context = await query(new Request(new URL(pathname, 'http://localhost')));

  if (context instanceof Response) {
    throw new Error(`Route ${pathname} returned a redirect; redirects belong in vercel.json.`);
  }

  const router = createStaticRouter(dataRoutes, context);
  const html = renderToString(
    <StrictMode>
      <StaticRouterProvider router={router} context={context} hydrate={false} />
    </StrictMode>,
  );

  return { html, head: renderHeadTags(getRouteMeta(context.matches), pathname) };
}
