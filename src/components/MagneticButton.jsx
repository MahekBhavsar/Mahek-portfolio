// Plain button/link wrapper. The old cursor-following "magnetic" pull was removed
// because it fought with the CSS hover lift and looked jittery; kept as a thin
// wrapper so existing call sites don't change.
export default function MagneticButton({ as: Tag = "a", className = "", children, ...props }) {
  return (
    <Tag className={className} {...props}>
      {children}
    </Tag>
  );
}
