export default function Skills({ skills }) {
  return (
    <div className="skills">
      {skills.map((s) => (
        <div key={s.group} className="skill-group">
          <h3>{s.group}</h3>
          <ul className="tags">
            {s.items.map((i) => (
              <li key={i}>{i}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
