import { useEffect, useRef } from 'react';
import { useLocation, useMatches } from 'react-router';
import { canonicalUrl, formatTitle, getRouteMeta } from '../seo';

function setAttr(selector, attr, value) {
  document.head.querySelector(selector)?.setAttribute(attr, value);
}

/**
 * Keeps <head> metadata in sync on client-side navigation and moves focus to
 * the main landmark, or to the element an in-page link points at, so screen-reader
 * and keyboard users land on the new content.
 * Scroll position is handled by <ScrollRestoration />.
 */
export function useRouteChangeEffects(mainRef) {
  const location = useLocation();
  const { pathname } = location;
  const meta = getRouteMeta(useMatches());
  const previousLocation = useRef(location);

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
    const previous = previousLocation.current;
    if (previous === location) return; // initial render
    previousLocation.current = location;

    const hashTarget = document.getElementById(location.hash.slice(1));
    const isNewPage = previous.pathname !== location.pathname;
    const target = hashTarget ?? (isNewPage ? mainRef.current : null);
    target?.focus({ preventScroll: true });
  }, [location, mainRef]);
}
