import { LuExternalLink } from 'react-icons/lu';

/** Link to another site. Opens in a new tab, and says so both visibly and to assistive tech. */
export function ExternalLink({ href, children, ...props }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" {...props}>
      {children}
      <span className="visually-hidden"> (opens in new tab)</span>
      <LuExternalLink size="0.9em" className="external-icon" aria-hidden="true" />
    </a>
  );
}
