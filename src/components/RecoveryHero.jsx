import { useState } from "react";

export function RecoveryHero() {
  const base = import.meta.env.BASE_URL;
  const [videoPlaying, setVideoPlaying] = useState(false);

  function handleWaitlistClick(event) {
    const target = document.getElementById("waitlist-count") || document.getElementById("join-waitlist");
    if (!target) return;
    event.preventDefault();
    window.history.replaceState(null, "", "#join-waitlist");
    target.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  return (
    <section className="recovery-hero" id="top">
      <video
        className="recovery-hero__media"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden="true"
        onPlaying={() => setVideoPlaying(true)}
      >
        <source media="(max-width: 700px)" src={`${base}assets/somni-hero-mobile-v2.mp4`} type="video/mp4" />
        <source src={`${base}assets/somni-hero-wide-v2.mp4`} type="video/mp4" />
      </video>
      <picture className={`recovery-hero__poster${videoPlaying ? " is-hidden" : ""}`} aria-hidden="true">
        <source media="(max-width: 700px)" srcSet={`${base}assets/somni-hero-poster-mobile.jpg`} />
        <img src={`${base}assets/somni-hero-poster-wide.jpg`} alt="" />
      </picture>
      <div className="recovery-hero__veil" />

      <header className="recovery-nav">
        <a className="recovery-brand" href="#top" aria-label="Fullive home">
          <img src={`${base}assets/fullive-mark-light.png`} alt="" />
          <span>FULLIVE</span>
        </a>
        <a className="nav-pill" href="#join-waitlist" onClick={handleWaitlistClick}>Join the waitlist</a>
      </header>

      <div className="recovery-hero__content">
        <h1>Recovery begins<br />in sleep.</h1>
        <p className="hero-deck">Somni is a contactless bedside system that learns your patterns and coordinates sound, light and scent throughout the night to support more restorative rest.</p>
        <div className="hero-actions">
          <a className="recovery-button recovery-button--light" href="#join-waitlist" onClick={handleWaitlistClick}>Join the waitlist <span aria-hidden="true">↗</span></a>
        </div>
      </div>

      <a className="scroll-cue" href="#recovery-rhythm" aria-label="Explore how Somni works"><span />See how it works</a>
    </section>
  );
}
