import { ProjectCard } from '../components/ProjectCard';
import { projects } from '../data/projects';

export function PortfolioPage() {
  return (
    <div className="stack">
      <header className="page-header">
        <h1>Portfolio</h1>
        <p className="lead">Full-stack applications and the system documentation behind them.</p>
      </header>
      {projects.map((project) => (
        <ProjectCard key={project.slug} project={project} />
      ))}
    </div>
  );
}
