import { site } from '../data/site';
import { useHydrated } from '../hooks/useHydrated';

/**
 * "Email me" link whose address is assembled only in the browser, so the
 * address never appears in the static HTML that harvesting bots scrape.
 * The address is shown in print so a printed resume stays complete.
 */
export function ContactEmail({ children = 'Email me' }) {
  const hydrated = useHydrated();

  if (!hydrated) return <span>{children}</span>;

  const address = `${site.email.user}@${site.email.domain}`;
  return (
    <a href={`mailto:${address}`}>
      {children}
      <span className="print-only"> ({address})</span>
    </a>
  );
}
