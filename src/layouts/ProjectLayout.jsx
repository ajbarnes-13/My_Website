import {
  LuArrowLeft,
  LuBookOpen,
  LuDatabase,
  LuExternalLink,
  LuListChecks,
  LuPlay,
} from 'react-icons/lu';
import { Link, Outlet } from 'react-router';
import { ExternalLink } from '../components/ExternalLink';
import { PillNav } from '../components/PillNav';
import styles from './ProjectLayout.module.css';

const tabIcons = {
  '': LuBookOpen,
  requirements: LuListChecks,
  database: LuDatabase,
};

/** Shared header + section navigation for a project case study. */
export function ProjectLayout({ project }) {
  const navItems = project.caseStudy.map((item) => ({
    ...item,
    icon: tabIcons[item.to],
  }));

  return (
    <div className="stack stack--wide">
      <header className={`card card--full card--accent ${styles.headerCard}`}>
        <div className={styles.topBar}>
          <Link className={styles.backLink} to="/portfolio">
            <LuArrowLeft size={16} aria-hidden="true" />
            <span>Back to Portfolio</span>
          </Link>
          <span className={styles.eyebrow}>Case Study</span>
        </div>

        <div className={styles.titleRow}>
          <div>
            <h1 className={styles.title}>{project.name}</h1>
            <p className={`lead ${styles.summary}`}>{project.summary}</p>
          </div>
          <ul className="action-list">
            <li>
              <ExternalLink className="button" href={project.liveUrl}>
                <span>Live app</span>
                <LuExternalLink size={15} aria-hidden="true" />
              </ExternalLink>
            </li>
            <li>
              <ExternalLink className="button button--secondary" href={project.demoUrl}>
                <LuPlay size={15} aria-hidden="true" />
                <span>Try the demo</span>
              </ExternalLink>
            </li>
          </ul>
        </div>

        <ul className={`tag-list ${styles.stackList}`} aria-label="Tech stack">
          {project.stack.map((tech) => (
            <li key={tech}>{tech}</li>
          ))}
        </ul>

        <div className={styles.navBar}>
          <PillNav label={`${project.name} case study`} items={navItems} />
        </div>
      </header>
      <Outlet />
    </div>
  );
}
