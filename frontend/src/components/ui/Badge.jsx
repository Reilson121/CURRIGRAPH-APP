import "./Badge.css";

export default function Badge({
  children,
}) {
  return (
    <span className="custom-badge">
      {children}
    </span>
  );
}