import { Link } from 'react-router';
import { projectPath } from '../data/projects';
import { ExternalLink } from './ExternalLink';
import styles from './ProjectCard.module.css';

/** Summary card for one portfolio project. */
export function ProjectCard({ project }) {
  const headingId = `${project.slug}-title`;
  return (
    <article className={`card ${styles.project}`} aria-labelledby={headingId}>
      <img
        className={styles.image}
        src={project.image.src}
        width={project.image.width / 2}
        height={Math.round(project.image.height / 2)}
        alt=""
        decoding="async"
      />
      <div>
        <h2 id={headingId} className={styles.title}>
          {project.name}
        </h2>
        <p>{project.summary}</p>
        <ul className="tag-list" aria-label="Tech stack">
          {project.stack.map((tech) => (
            <li key={tech}>{tech}</li>
          ))}
        </ul>
        <ul className="action-list">
          <li>
            <Link className="button" to={projectPath(project)}>
              Read the case study
            </Link>
          </li>
          <li>
            <ExternalLink className="button button--secondary" href={project.liveUrl}>
              Live app
            </ExternalLink>
          </li>
          <li>
            <ExternalLink className="button button--secondary" href={project.demoUrl}>
              Try the demo
            </ExternalLink>
          </li>
        </ul>
      </div>
    </article>
  );
}
