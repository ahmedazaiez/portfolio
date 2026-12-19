export default function Section({ id, label, title, className = "", children }) {
  return (
    <section id={id} className={className}>
      <header>
        <span className="mono">{label}</span>
        <h2>{title}</h2>
      </header>
      <div>{children}</div>
    </section>
  );
}
