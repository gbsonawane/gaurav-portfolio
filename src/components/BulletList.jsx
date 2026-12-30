export default function BulletList({ items, className = '' }) {
  return (
    <ul className={`list-disc space-y-2 pl-5 text-muted marker:text-accent ${className}`}>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  )
}
