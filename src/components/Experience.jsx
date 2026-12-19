export default function Experience({ experience }) {
  return (
    <ol className="timeline">
      {experience.map((e) => (
        <li key={e.dates + e.role} className="job">
          <p className="mono job-dates">{e.dates}</p>
          <div className="job-body">
            <h3>{e.role}</h3>
            <p className="job-org">
              {e.org} <span>· {e.mode}</span>
            </p>
            <ul className="points">
              {e.points.map((pt) => (
                <li key={pt}>{pt}</li>
              ))}
            </ul>
            <ul className="tags">
              {e.tags.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
        </li>
      ))}
    </ol>
  );
}
