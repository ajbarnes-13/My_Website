import { useRef } from 'react';
import { Outlet, ScrollRestoration } from 'react-router';
import { SiteFooter } from '../components/SiteFooter';
import { SiteAnalytics } from '../components/SiteAnalytics';
import { SiteHeader } from '../components/SiteHeader';
import { useHydrated } from '../hooks/useHydrated';
import { useRouteChangeEffects } from '../hooks/useRouteChangeEffects';

export function RootLayout() {
  const mainRef = useRef(null);
  useRouteChangeEffects(mainRef);
  const hydrated = useHydrated();

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      {/* data-hydrated lets e2e tests wait for interactivity */}
      <div className="page" data-hydrated={hydrated || undefined}>
        <SiteHeader />
        <main id="main" ref={mainRef} tabIndex={-1} className="container page-main">
          <Outlet />
        </main>
        <SiteFooter />
      </div>
      <ScrollRestoration />
      <SiteAnalytics />
    </>
  );
}
