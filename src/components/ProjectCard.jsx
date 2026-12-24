import { LuArrowRight } from 'react-icons/lu';
import { Link } from 'react-router';
import { featuredProject, projectPath, sectionPath } from '../data/projects';
import { ExternalLink } from './ExternalLink';
import { DemoButton, LiveAppButton } from './ProjectButtons';
import styles from './ProjectCard.module.css';
import { TagList } from './TagList';

/**
 * Summary card for one portfolio project.
 * @param {{ project: object, showSections?: boolean }} props `showSections` adds links to each
 *   case-study section.
 */
export function ProjectCard({ project, showSections = true }) {
  const headingId = `${project.slug}-title`;

  return (
    <article className={`card ${styles.project}`} aria-labelledby={headingId}>
      <div className={styles.mediaPane}>
        {project === featuredProject && <span className={styles.badge}>Featured Case Study</span>}
        <img
          className={styles.image}
          src={project.image.src}
          width={project.image.width / 2}
          height={Math.round(project.image.height / 2)}
          alt=""
          decoding="async"
        />
      </div>

      <div className={styles.content}>
        <h2 className={styles.title}>
          <ExternalLink href={project.liveUrl}>
            <span id={headingId}>{project.name}</span>
          </ExternalLink>
        </h2>
        <p className={styles.summary}>{project.summary}</p>

        <TagList items={project.stack} aria-label="Tech stack" />

        {showSections && (
          <div className={styles.chapters}>
            <span className={styles.chaptersLabel}>Documentation sections</span>
            <ul className={styles.chapterLinks} aria-label={`${project.name} case study sections`}>
              {project.caseStudy.map((section) => (
                <li key={section.label}>
                  <Link className={styles.chapterLink} to={sectionPath(project, section)}>
                    {section.label}
                  </Link>{' '}
                  <span className={styles.chapterHint}>{section.hint}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <ul className="action-list">
          <li>
            <Link className="button" to={projectPath(project)}>
              <span>Read the case study</span>
              <LuArrowRight size={16} aria-hidden="true" />
            </Link>
          </li>
          {project.demoUrl && (
            <li>
              <DemoButton project={project} secondary />
            </li>
          )}
          <li>
            <LiveAppButton project={project} secondary />
          </li>
        </ul>
        <p className="action-note">{project.accessNote}</p>
      </div>
    </article>
  );
}
