export default function Hero({ profile }) {
  const [before, accent, after] = profile.headline;
  return (
    <div className="hero">
      <p className="mono">
        {profile.title} · {profile.location}
      </p>
      <h1>
        {before}
        <em>{accent}</em>
        {after}
      </h1>
      <p className="lead">{profile.lead}</p>
      <div className="facts mono">
        {profile.facts.map((f) => (
          <span key={f}>{f}</span>
        ))}
      </div>
      <svg
        className="trace"
        viewBox="0 0 520 70"
        role="img"
        aria-label="A digital signal trace stepping from low to high, labeled from PLC to SaaS"
      >
        <path d="M0 55 H70 V15 H140 V55 H190 V15 H225 V55 H300 V15 H420 V55 H520" />
        <text x="0" y="68">PLC</text>
        <text x="470" y="68">SaaS</text>
      </svg>
    </div>
  );
}
