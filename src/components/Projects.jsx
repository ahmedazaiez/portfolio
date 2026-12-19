import { useState } from "react";

export default function Projects({ projects, filters }) {
  const [active, setActive] = useState("All");
  const visible = projects.filter((p) => active === "All" || p.groups.includes(active));

  return (
    <>
      <div className="filters" role="group" aria-label="Filter projects">
        {filters.map((f) => (
          <button
            key={f}
            type="button"
            className={`chip${f === active ? " on" : ""}`}
            aria-pressed={f === active}
            onClick={() => setActive(f)}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="projects">
        {visible.map((p) => (
          <article key={p.name} className={`project${p.featured ? " featured" : ""}`}>
            <span className="mono">{p.kind}</span>
            <h3>{p.name}</h3>
            <p className="summary">{p.summary}</p>
            {p.points && (
              <ul className="points">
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
              <a className="repo" href={p.repo} target="_blank" rel="noopener noreferrer">
                View on GitHub →
              </a>
            )}
          </article>
        ))}
      </div>
    </>
  );
}
