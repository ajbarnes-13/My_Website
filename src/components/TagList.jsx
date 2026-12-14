/**
 * Row of tags, such as a tech stack. Pass `aria-label` or `aria-labelledby` unless a heading
 * directly above already names the list.
 * @param {{ items: string[], className?: string }} props
 */
export function TagList({ items, className = '', ...props }) {
  return (
    <ul className={`tag-list ${className}`.trim()} {...props}>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}
