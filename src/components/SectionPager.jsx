import { LuArrowLeft, LuArrowRight } from 'react-icons/lu';
import { Link, useLocation } from 'react-router';
import { sectionPath } from '../data/projects';
import styles from './SectionPager.module.css';

const moreProjects = {
  to: '/portfolio',
  text: 'Next: More projects',
  hint: 'See my other work on the Portfolio page',
  Icon: LuArrowRight,
};

/** Previous/next links between case-study sections, so every section ends with a next step. */
export function SectionPager({ project }) {
  const { pathname } = useLocation();
  const sections = project.caseStudy;
  const current = sections.findIndex(
    (section) => sectionPath(project, section) === pathname.replace(/\/+$/, ''),
  );

  const step = (section, direction, Icon) => ({
    to: sectionPath(project, section),
    text: `${direction}: ${section.label}`,
    hint: section.hint,
    Icon,
  });
  const previous = sections[current - 1];
  const next = sections[current + 1];
  const steps = [next ? step(next, 'Next', LuArrowRight) : moreProjects];
  if (previous) steps.unshift(step(previous, 'Previous', LuArrowLeft));

  return (
    <nav aria-label="Continue reading">
      <ul className={styles.pager}>
        {steps.map(({ to, text, hint, Icon }) => (
          <li key={to}>
            <Link className={styles.link} to={to}>
              <span className={styles.label}>
                <Icon size={16} aria-hidden="true" />
                <span>{text}</span>
              </span>{' '}
              <span className={styles.hint}>{hint}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
