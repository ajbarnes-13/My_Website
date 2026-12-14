import { LuArrowRight, LuExternalLink, LuPlay } from 'react-icons/lu';
import { Link } from 'react-router';
import { projectPath } from '../data/projects';
import { ExternalLink } from './ExternalLink';
import styles from './ProjectCard.module.css';

/** Summary card for one portfolio project. */
export function ProjectCard({ project }) {
  const headingId = `${project.slug}-title`;
  const basePath = projectPath(project);

  return (
    <article className={`card ${styles.project}`} aria-labelledby={headingId}>
      <div className={styles.mediaPane}>
        <span className={styles.badge}>Featured Case Study</span>
        <div className={styles.imageWrap}>
          <img
            className={styles.image}
            src={project.image.src}
            width={project.image.width / 2}
            height={Math.round(project.image.height / 2)}
            alt=""
            decoding="async"
          />
        </div>
      </div>

      <div className={styles.content}>
        <h2 id={headingId} className={styles.title}>
          {project.name}
        </h2>
        <p className={styles.summary}>{project.summary}</p>

        <ul className="tag-list" aria-label="Tech stack">
          {project.stack.map((tech) => (
            <li key={tech}>{tech}</li>
          ))}
        </ul>

        <div className={styles.chapters}>
          <span className={styles.chaptersLabel}>Documentation sections</span>
          <ul className={styles.chapterLinks} aria-label={`${project.name} case study sections`}>
            {project.caseStudy.map(({ to, label }) => (
              <li key={to || 'overview'}>
                <Link className={styles.chapterLink} to={to ? `${basePath}/${to}` : basePath}>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <ul className="action-list">
          <li>
            <Link className="button" to={basePath}>
              <span>Read the case study</span>
              <LuArrowRight size={16} aria-hidden="true" />
            </Link>
          </li>
          <li>
            <ExternalLink className="button button--secondary" href={project.liveUrl}>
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
    </article>
  );
}
