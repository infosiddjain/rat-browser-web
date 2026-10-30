/**
 * Fades its content in as it scrolls into view. Pure CSS (see `.reveal` in
 * globals.css), so content is never hidden if JavaScript is slow or off.
 */
export default function Reveal({
  as: Tag = "div",
  className = "",
  children,
}: {
  as?: "div" | "article" | "figure";
  className?: string;
  children: React.ReactNode;
}) {
  return <Tag className={`reveal ${className}`.trim()}>{children}</Tag>;
}
