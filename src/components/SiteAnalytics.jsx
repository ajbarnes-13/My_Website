import { Analytics } from '@vercel/analytics/react';
import { useLocation } from 'react-router';
import { site } from '../data/site';
import { useHydrated } from '../hooks/useHydrated';

/**
 * Counts page views with Vercel Web Analytics, which sets no cookies. Runs only on the live site:
 * the script exists only on Vercel, and this also keeps local runs, CI and preview deployments out
 * of the numbers. Passing the path makes it count moves within the site, not just first loads.
 * @param {{ liveHost?: string }} props Host name to count visits on. Tests override it.
 */
export function SiteAnalytics({ liveHost = new URL(site.url).hostname }) {
  const { pathname } = useLocation();
  const hydrated = useHydrated();

  if (!hydrated || window.location.hostname !== liveHost) return null;

  return <Analytics route={pathname} path={pathname} />;
}
