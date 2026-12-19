export default function Projects({ projects }) {
  return (
    <div className="projects">
      {projects.map((p) => (
        <article key={p.name} className={`project${p.featured ? " lead" : ""}`}>
          <span className="mono">{p.kind}</span>
          <h3>{p.name}</h3>
          <p>{p.summary}</p>
          {p.points && (
            <ul>
              {p.points.map((pt) => (
                <li key={pt}>{pt}</li>
              ))}
            </ul>
          )}
          <ul className="tags">
            {p.tags.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
          {p.repo && (
            <p className="repo">
              <a href={p.repo} target="_blank" rel="noopener noreferrer">
                View on GitHub
              </a>
            </p>
          )}
        </article>
      ))}
    </div>
  );
}
