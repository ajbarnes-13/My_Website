import { LuArrowLeft, LuBookOpen, LuDatabase, LuListChecks } from 'react-icons/lu';
import { Link, Outlet } from 'react-router';
import { PillNav } from '../components/PillNav';
import { DemoButton, LiveAppButton } from '../components/ProjectButtons';
import { TagList } from '../components/TagList';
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
              <LiveAppButton project={project} />
            </li>
            <li>
              <DemoButton project={project} secondary />
            </li>
          </ul>
        </div>

        <TagList items={project.stack} aria-label="Tech stack" />

        <div className={styles.navBar}>
          <PillNav label={`${project.name} case study`} items={navItems} />
        </div>
      </header>
      <Outlet />
    </div>
  );
}
