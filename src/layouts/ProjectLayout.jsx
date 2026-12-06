import { Outlet } from 'react-router';
import { ExternalLink } from '../components/ExternalLink';
import { PillNav } from '../components/PillNav';

/** Shared header + section navigation for a project case study. */
export function ProjectLayout({ project }) {
  return (
    <div className="stack stack--wide">
      <header className="card">
        <h1>{project.name}</h1>
        <p className="lead">
          Case study &middot; <ExternalLink href={project.liveUrl}>Open the live app</ExternalLink>
        </p>
        <PillNav label={`${project.name} case study`} items={project.caseStudy} />
      </header>
      <Outlet />
    </div>
  );
}
