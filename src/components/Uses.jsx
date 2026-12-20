export default function Uses({ uses }) {
  return (
    <section className="uses">
      <header className="sec-head">
        <span className="mono accent">Uses</span>
        <h2>The tools I work with</h2>
        <p className="uses-lead">
          The languages, editors and libraries I use day to day, and what I use each one for.
        </p>
      </header>
      <div className="uses-grid">
        {uses.map((g) => (
          <div key={g.group} className="skill-group">
            <h3>{g.group}</h3>
            <ul className="plain">
              {g.items.map((i) => (
                <li key={i.name}>
                  <strong>{i.name}</strong> <span>{i.note}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <p>
        <a href="#top">← Back to the portfolio</a>
      </p>
    </section>
  );
}
