import Avatar from "./Avatar.jsx";

export default function Hero({ profile }) {
  return (
    <div className="hero">
      <div className="hero-copy">
        <Avatar initials={profile.initials} name={profile.name} />
        <p className="mono hero-eyebrow">
          {profile.title} · {profile.location}
        </p>
        <h1>
          {profile.firstName}
          <br />
          {profile.lastName}
        </h1>
        <p className="hero-lead">{profile.tagline}</p>
        <div className="hero-actions">
          <a className="btn solid" href="#work">
            See my work
          </a>
          <a className="btn ghost" href={profile.cvFile} target="_blank" rel="noopener noreferrer">
            Download CV
          </a>
        </div>
      </div>

      <aside className="stack-card" aria-label="Current stack">
        <div className="stack-bar" aria-hidden="true">
          <span />
          <span />
          <span />
          <b>profile.json</b>
        </div>
        <dl>
          {profile.stack.map((row) => (
            <div key={row.label}>
              <dt>{row.label}</dt>
              <dd>{row.value}</dd>
            </div>
          ))}
        </dl>
      </aside>
    </div>
  );
}
