import { NavLink } from 'react-router';

/**
 * Horizontal navigation of pill-shaped links.
 * @param {{ label: string, items: { to: string, label: string, end?: boolean, icon?: import('react').ComponentType<{ size?: number, 'aria-hidden'?: boolean }> }[], className?: string }} props
 */
export function PillNav({ label, items, className = '' }) {
  return (
    <nav aria-label={label} className={className}>
      <ul className="pill-list">
        {items.map(({ to, label: text, end, icon: Icon }) => (
          <li key={to}>
            <NavLink to={to} end={end} className="pill-link">
              {Icon && <Icon size={16} aria-hidden="true" />}
              <span>{text}</span>
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
