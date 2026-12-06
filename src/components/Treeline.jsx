const WIDTH = 1200;
const HEIGHT = 48;

/** Deterministic pine silhouettes, so server and client render identical markup. */
const path = Array.from({ length: 75 }, (_, i) => {
  const x = i * 16 - 8;
  const height = 20 + ((i * 37) % 23) + (i % 3) * 3;
  const half = 9 + (i % 4);
  const top = HEIGHT - height;
  return `M${x} ${HEIGHT}L${x + half} ${top}L${x + half * 2} ${HEIGHT}Z`;
}).join('');

/** Decorative forest edge. Hidden from assistive technology. */
export function Treeline({ className }) {
  return (
    <svg
      className={className}
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
      focusable="false"
    >
      <path d={path} fill="currentColor" />
    </svg>
  );
}
