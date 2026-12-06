import { useEffect, useRef } from 'react';
import { useLocation, useMatches } from 'react-router';
import { canonicalUrl, formatTitle, getRouteMeta } from '../seo';

function setAttr(selector, attr, value) {
  document.head.querySelector(selector)?.setAttribute(attr, value);
}

/**
 * Keeps <head> metadata in sync on client-side navigation and moves focus to
 * the main landmark so screen-reader and keyboard users land on the new page.
 * Scroll position is handled by <ScrollRestoration />.
 */
export function useRouteChangeEffects(mainRef) {
  const { pathname } = useLocation();
  const meta = getRouteMeta(useMatches());
  const previousPathname = useRef(pathname);

  useEffect(() => {
    const title = formatTitle(meta.title);
    const url = canonicalUrl(pathname);
    document.title = title;
    setAttr('meta[name="description"]', 'content', meta.description);
    setAttr('meta[property="og:title"]', 'content', title);
    setAttr('meta[property="og:description"]', 'content', meta.description);
    setAttr('meta[property="og:url"]', 'content', url);
    setAttr('link[rel="canonical"]', 'href', url);
  }, [pathname, meta.title, meta.description]);

  useEffect(() => {
    if (previousPathname.current === pathname) return; // initial render
    previousPathname.current = pathname;
    mainRef.current?.focus({ preventScroll: true });
  }, [pathname, mainRef]);
}
