export function RecoveryHero() {
  const base = import.meta.env.BASE_URL;

  return (
    <section className="recovery-hero" id="top">
      <video
        className="recovery-hero__media"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        poster={`${base}assets/somni-recovery-hero-wide.png`}
        aria-hidden="true"
      >
        <source media="(max-width: 700px)" src={`${base}assets/somni-hero-mobile-v2.mp4`} type="video/mp4" />
        <source src={`${base}assets/somni-hero-wide-v2.mp4`} type="video/mp4" />
      </video>
      <div className="recovery-hero__veil" />

      <header className="recovery-nav">
        <a className="recovery-brand" href="#top" aria-label="Fullive home">
          <img src={`${base}assets/fullive-mark-light.png`} alt="" />
          <span>FULLIVE</span>
        </a>
        <a className="nav-pill" href="#waitlist">Join the waitlist</a>
      </header>

      <div className="recovery-hero__content">
        <h1>Sleep, shaped<br />around you.</h1>
        <p className="hero-deck">Powered by bio OS, Somni learns from your body and bedroom — then brings sound, light and scent together to help you sleep and wake restored.</p>
        <div className="hero-actions">
          <a className="recovery-button recovery-button--light" href="#waitlist">Join the waitlist <span aria-hidden="true">↗</span></a>
        </div>
      </div>

      <a className="scroll-cue" href="#recovery-rhythm" aria-label="Explore how Somni works"><span />See how it works</a>
    </section>
  );
}
