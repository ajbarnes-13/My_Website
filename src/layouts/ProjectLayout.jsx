import { LuArrowLeft, LuBookOpen, LuDatabase, LuListChecks } from 'react-icons/lu';
import { Link, Outlet } from 'react-router';
import { PillNav } from '../components/PillNav';
import { DemoButton, LiveAppButton } from '../components/ProjectButtons';
import { SectionPager } from '../components/SectionPager';
import styles from './ProjectLayout.module.css';

const tabIcons = {
  '': LuBookOpen,
  requirements: LuListChecks,
  database: LuDatabase,
};

/**
 * Shared header + section navigation for a project case study. The header repeats on every
 * section, so keep it short: on a phone, anything added here pushes the section off the screen.
 */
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
          <h1 className={styles.title}>{project.name}</h1>
          <div>
            <ul className="action-list">
              {project.demoUrl && (
                <li>
                  <DemoButton project={project} />
                </li>
              )}
              <li>
                <LiveAppButton project={project} secondary={Boolean(project.demoUrl)} />
              </li>
            </ul>
            <p className="action-note">{project.accessNote}</p>
          </div>
        </div>

        <div className={styles.navBar}>
          <PillNav label={`${project.name} case study`} items={navItems} />
        </div>
      </header>
      <Outlet />
      <SectionPager project={project} />
    </div>
  );
}
