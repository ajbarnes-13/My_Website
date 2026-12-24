import { LuPlay } from 'react-icons/lu';
import { ExternalLink } from './ExternalLink';

const buttonClass = (secondary) => (secondary ? 'button button--secondary' : 'button');

/** Opens a project's live app, or its public site if the app isn't open yet. */
export function LiveAppButton({ project, secondary = false }) {
  return (
    <ExternalLink className={buttonClass(secondary)} href={project.liveUrl}>
      <span>{project.liveLabel ?? 'Live app'}</span>
    </ExternalLink>
  );
}

/** Opens a project's demo, which needs no account. */
export function DemoButton({ project, secondary = false }) {
  return (
    <ExternalLink className={buttonClass(secondary)} href={project.demoUrl}>
      <LuPlay size={15} aria-hidden="true" />
      <span>Try the demo</span>
    </ExternalLink>
  );
}
