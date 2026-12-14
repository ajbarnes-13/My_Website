import { LuFolderGit2 } from 'react-icons/lu';
import { ProjectCard } from '../components/ProjectCard';
import { drMeowMeow, projects } from '../data/projects';
import { resume } from '../data/resume';
import styles from './PortfolioPage.module.css';

const additionalProjects = resume.projects.filter((entry) => entry.name !== drMeowMeow.name);

export function PortfolioPage() {
  return (
    <div className="stack">
      <header className="page-header">
        <p className="eyebrow">
          <LuFolderGit2 size={15} aria-hidden="true" />
          <span>Selected Work</span>
        </p>
        <h1>Portfolio</h1>
        <p className="lead">Full-stack applications and the system documentation behind them.</p>
      </header>

      {projects.map((project) => (
        <ProjectCard key={project.slug} project={project} />
      ))}

      <section className={styles.moreSection} aria-labelledby="additional-projects-title">
        <header className={styles.moreHeader}>
          <h2 id="additional-projects-title">Additional Engineering Work</h2>
          <p className={styles.moreLead}>
            Team frontend work and backend microservices from my engineering coursework and builds.
          </p>
        </header>

        <div className={styles.moreGrid}>
          {additionalProjects.map(({ kind, name, stack, date, bullets }) => (
            <article key={name} className={`card ${styles.miniCard}`}>
              <div className={styles.miniTop}>
                <p className={styles.miniKind}>{kind}</p>
                <span className={styles.miniDate}>{date}</span>
              </div>
              <h3 className={styles.miniTitle}>{name}</h3>
              <ul className="tag-list" aria-label={`${name} tech stack`}>
                {stack.split(', ').map((tech) => (
                  <li key={tech}>{tech}</li>
                ))}
              </ul>
              <ul className={styles.miniBullets}>
                {bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
