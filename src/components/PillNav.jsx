import { NavLink } from 'react-router';

/**
 * Horizontal navigation of pill-shaped links.
 * @param {{ label: string, items: { to: string, label: string, end?: boolean }[], className?: string }} props
 */
export function PillNav({ label, items, className = '' }) {
  return (
    <nav aria-label={label} className={className}>
      <ul className="pill-list">
        {items.map(({ to, label: text, end }) => (
          <li key={to}>
            <NavLink to={to} end={end} className="pill-link">
              {text}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
