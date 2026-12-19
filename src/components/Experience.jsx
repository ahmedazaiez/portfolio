// Drawn like a PLC ladder: two rails, one rung per role.
export default function Experience({ experience }) {
  return (
    <ol className="ladder">
      {experience.map((e) => (
        <li key={e.role + e.org} className="rung">
          <div className="card">
            <h3>{e.role}</h3>
            <p className="mono role-meta">{e.org}</p>
          </div>
          <p>{e.text}</p>
        </li>
      ))}
    </ol>
  );
}
