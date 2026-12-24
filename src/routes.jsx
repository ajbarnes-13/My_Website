import { drMeowMeow, pentails } from './data/projects';
import { ProjectLayout } from './layouts/ProjectLayout';
import { RootLayout } from './layouts/RootLayout';
import { ErrorPage } from './pages/ErrorPage';
import { HomePage } from './pages/HomePage';
import {
  drMeowMeowMeta,
  homeMeta,
  notFoundMeta,
  pentailsMeta,
  portfolioMeta,
  resumeMeta,
} from './pages/meta';
import { NotFoundPage } from './pages/NotFoundPage';
import { PortfolioPage } from './pages/PortfolioPage';
import { ResumePage } from './pages/ResumePage';
import { DrMeowMeowDatabase } from './pages/projects/DrMeowMeowDatabase';
import { DrMeowMeowOverview } from './pages/projects/DrMeowMeowOverview';
import { DrMeowMeowRequirements } from './pages/projects/DrMeowMeowRequirements';
import { PentailsDatabase } from './pages/projects/PentailsDatabase';
import { PentailsOverview } from './pages/projects/PentailsOverview';

/** @type {import('react-router').RouteObject[]} */
export const routes = [
  {
    path: '/',
    element: <RootLayout />,
    children: [
      {
        errorElement: <ErrorPage />,
        children: [
          { index: true, element: <HomePage />, handle: { meta: homeMeta } },
          { path: 'portfolio', element: <PortfolioPage />, handle: { meta: portfolioMeta } },
          {
            path: `portfolio/${drMeowMeow.slug}`,
            element: <ProjectLayout project={drMeowMeow} />,
            children: [
              {
                index: true,
                element: <DrMeowMeowOverview />,
                handle: { meta: drMeowMeowMeta.overview },
              },
              {
                path: 'requirements',
                element: <DrMeowMeowRequirements />,
                handle: { meta: drMeowMeowMeta.requirements },
              },
              {
                path: 'database',
                element: <DrMeowMeowDatabase />,
                handle: { meta: drMeowMeowMeta.database },
              },
            ],
          },
          {
            path: `portfolio/${pentails.slug}`,
            element: <ProjectLayout project={pentails} />,
            children: [
              {
                index: true,
                element: <PentailsOverview />,
                handle: { meta: pentailsMeta.overview },
              },
              {
                path: 'database',
                element: <PentailsDatabase />,
                handle: { meta: pentailsMeta.database },
              },
            ],
          },
          { path: 'resume', element: <ResumePage />, handle: { meta: resumeMeta } },
          { path: '*', element: <NotFoundPage />, handle: { meta: notFoundMeta } },
        ],
      },
    ],
  },
];

/** Every concrete (non-splat) URL in the route tree; used for pre-rendering and the sitemap. */
export function collectPaths(routeList, parent = '') {
  return routeList.flatMap((route) => {
    if (route.path === '*') return [];
    const base = route.path
      ? `${parent.replace(/\/$/, '')}/${route.path.replace(/^\//, '')}`
      : parent || '/';
    const own = route.index || (route.path && !route.children) ? [base] : [];
    const nested = route.children ? collectPaths(route.children, base) : [];
    return [...new Set([...own, ...nested])];
  });
}

/** Any URL that no route matches renders NotFoundPage; this one is pre-rendered as 404.html. */
export const notFoundPath = '/404';
