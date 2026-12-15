import { LuMail } from 'react-icons/lu';
import { site } from '../data/site';
import { useHydrated } from '../hooks/useHydrated';

/**
 * List item with a link to my email. Rendered only in the browser, so the address never reaches
 * the static HTML that crawlers read. Shows the address itself unless given other text, so people
 * without a mail app can still copy it.
 */
export function EmailItem({ className, children = site.email }) {
  const hydrated = useHydrated();

  if (!hydrated) return null;

  return (
    <li>
      <a className={className} href={`mailto:${site.email}`}>
        <LuMail size={16} aria-hidden="true" />
        <span>{children}</span>
      </a>
    </li>
  );
}
