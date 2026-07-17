const stages = [
  {
    number: "01",
    title: "Settle",
    body: "Sound and scent help the day fall away, creating space to truly switch off.",
  },
  {
    number: "02",
    title: "Restore",
    body: "Somni learns your rhythm and adapts your environment as the night unfolds.",
  },
  {
    number: "03",
    title: "Return",
    body: "Light shifts gently toward morning, so waking feels less abrupt and more natural.",
  },
];

export function RecoveryJourney() {
  return (
    <section className="recovery-journey" id="recovery-rhythm" aria-labelledby="recovery-title">
      <div className="ambient-orb ambient-orb--one" />
      <div className="ambient-orb ambient-orb--two" />
      <div className="journey-heading">
        <p className="soft-kicker">YOUR RECOVERY RHYTHM</p>
        <h2 id="recovery-title">From switched on<br />to restored.</h2>
        <p>Somni turns the hours you already spend resting into a responsive recovery environment.</p>
      </div>

      <div className="journey-glass">
        <div className="journey-wave" aria-hidden="true">
          <svg viewBox="0 0 1200 260" preserveAspectRatio="none">
            <defs>
              <linearGradient id="recoveryWave" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0" stopColor="#d5fff2" />
                <stop offset=".48" stopColor="#a8d8cf" />
                <stop offset="1" stopColor="#f2e3b9" />
              </linearGradient>
              <filter id="recoveryGlow" x="-20%" y="-100%" width="140%" height="300%">
                <feGaussianBlur stdDeviation="9" result="blur" />
                <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
              </filter>
            </defs>
            <path d="M0 142 C150 94 275 184 420 141 S700 90 835 137 S1050 173 1200 98" filter="url(#recoveryGlow)" />
          </svg>
        </div>
        <div className="journey-stages">
          {stages.map((stage) => (
            <article className="journey-stage" key={stage.number}>
              <span>{stage.number}</span>
              <div className="stage-dot" aria-hidden="true" />
              <h3>{stage.title}</h3>
              <p>{stage.body}</p>
            </article>
          ))}
        </div>
        <div className="journey-signals" aria-label="Somni recovery signals">
          <span>AI-personalized</span><span>Sound</span><span>Light</span><span>Scent</span>
        </div>
      </div>
    </section>
  );
}
