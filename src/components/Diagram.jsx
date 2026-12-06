/**
 * A captioned diagram. The full-size image opens in a new tab for zooming.
 * @param {{ src: string, width: number, height: number, alt: string, caption: string }} props
 */
export function Diagram({ src, width, height, alt, caption }) {
  return (
    <figure className="diagram">
      <a href={src} target="_blank" rel="noopener noreferrer">
        <img src={src} width={width} height={height} alt={alt} loading="lazy" decoding="async" />
        <span className="visually-hidden"> (open full-size image in new tab)</span>
      </a>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}
