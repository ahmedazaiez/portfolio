export default function Section({ id, label, title, children }) {
  return (
    <section id={id}>
      <header className="sec-head">
        <span className="mono accent">{label}</span>
        <h2>{title}</h2>
      </header>
      {children}
    </section>
  );
}
