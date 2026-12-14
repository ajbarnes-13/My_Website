import { LuMaximize2 } from 'react-icons/lu';

/**
 * A captioned diagram. The full-size image opens in a new tab for zooming.
 * @param {{ src: string, width: number, height: number, alt: string, caption: string, label?: string }} props
 */
export function Diagram({ src, width, height, alt, caption, label = 'Architecture diagram' }) {
  return (
    <figure className="diagram">
      <a href={src} target="_blank" rel="noopener noreferrer">
        <span className="diagram-bar" aria-hidden="true">
          <span>{label}</span>
          <span className="diagram-action">
            <LuMaximize2 size={14} aria-hidden="true" />
            <span>Open full size</span>
          </span>
        </span>
        <span className="diagram-canvas">
          <img src={src} width={width} height={height} alt={alt} loading="lazy" decoding="async" />
        </span>
        <span className="visually-hidden"> (open full-size image in new tab)</span>
      </a>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}
