export function RecoveryHero() {
  const base = import.meta.env.BASE_URL;

  return (
    <section className="recovery-hero" id="top">
      <picture className="recovery-hero__media">
        <source media="(max-width: 700px)" srcSet={`${base}assets/somni-recovery-hero-mobile.png`} />
        <img src={`${base}assets/somni-recovery-hero-wide.png`} alt="A man and woman resting in grass with a glowing Somni between them" decoding="async" fetchPriority="high" />
      </picture>
      <div className="recovery-hero__veil" />

      <header className="recovery-nav">
        <a className="recovery-brand" href="#top" aria-label="Fullive home">
          <img src={`${base}assets/fullive-mark-light.png`} alt="" />
          <span>FULLIVE</span>
        </a>
        <a className="nav-pill" href="#waitlist">Join the waitlist</a>
      </header>

      <div className="recovery-hero__content glass-panel">
        <p className="product-name">SOMNI</p>
        <h1>Recovery,<br />while you rest.</h1>
        <p className="hero-deck">An AI-powered bedside companion that learns your rhythm and coordinates sound, light and scent to support overnight recovery.</p>
        <div className="hero-actions">
          <a className="recovery-button recovery-button--light" href="#waitlist">Join the waitlist <span aria-hidden="true">↗</span></a>
          <small>Free early access.<br />No payment required.</small>
        </div>
      </div>

      <a className="scroll-cue" href="#recovery-rhythm" aria-label="Explore Somni's recovery rhythm"><span />Explore the rhythm</a>
    </section>
  );
}
