export default function Surface({ as = "article", className = "", children, ...props }) {
  const Element = as;
  return <Element className={`ui-card ${className}`} {...props}>{children}</Element>;
}
