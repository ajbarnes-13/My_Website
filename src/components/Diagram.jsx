import { LuMaximize2 } from 'react-icons/lu';
import { ExternalLink } from './ExternalLink';

/**
 * A captioned diagram. The full-size image opens in a new tab for zooming.
 * @param {{ src: string, width: number, height: number, alt: string, caption: string, label?: string }} props
 */
export function Diagram({ src, width, height, alt, caption, label = 'Architecture diagram' }) {
  return (
    <figure className="diagram">
      <ExternalLink href={src}>
        <span className="diagram-bar">
          <span>{label}</span>
          <span className="diagram-action">
            <LuMaximize2 size={14} aria-hidden="true" />
            <span>Open full size</span>
          </span>
        </span>
        <span className="diagram-canvas">
          <img src={src} width={width} height={height} alt={alt} loading="lazy" decoding="async" />
        </span>
      </ExternalLink>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}
