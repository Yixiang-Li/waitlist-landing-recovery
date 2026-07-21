import { AnimatedCount } from "./AnimatedCount";
import { WaitlistForm } from "./WaitlistForm";

const earlyAccessReasons = [
  {
    title: "Priority access",
    body: "Be first in line before the public launch.",
  },
  {
    title: "A founding offer",
    body: "A private launch offer, reserved for waitlist members.",
  },
  {
    title: "Private trials",
    body: "Selected members may experience Somni sooner.",
  },
];

export function RecoveryWaitlist({ waitlistCount, onCountGrowth, onJoined }) {
  return (
    <section className="recovery-waitlist" id="waitlist">
      <div className="waitlist-glow waitlist-glow--one" />
      <div className="waitlist-glow waitlist-glow--two" />

      <div className="early-access-story" aria-labelledby="early-access-title">
        <div className="early-access-story__intro">
          <p className="soft-kicker">WHY JOIN EARLY</p>
          <h2 id="early-access-title">More from<br />the start.</h2>
        </div>

        <div className="early-access-benefits" role="list" aria-label="Waitlist benefits">
          {earlyAccessReasons.map((reason, index) => (
            <article className="early-access-benefit" role="listitem" key={reason.title}>
              <span className="early-access-benefit__number">0{index + 1}</span>
              <div>
                <h3>{reason.title}</h3>
                <p>{reason.body}</p>
              </div>
            </article>
          ))}
        </div>
      </div>

      <div className="recovery-waitlist__inner" id="waitlist-count">
        <p className="soft-kicker">JOIN THE WAITLIST</p>
        <h2 className="recovery-count-headline">
          <span className="recovery-count-headline__lead">Join</span>
          <AnimatedCount value={waitlistCount} onCountGrowth={onCountGrowth} />
          <span className="recovery-count-headline__suffix">people waiting for<br />Somni.</span>
        </h2>
        <div className="waitlist-form-anchor" id="join-waitlist">
          <WaitlistForm onJoined={onJoined} />
        </div>
        <p className="recovery-meta"><span>Free to join</span><span>No payment</span><span>No card required</span></p>
      </div>

      <footer className="recovery-footer"><span>FULLIVE</span><span>Somni · AI bedside sleep companion</span></footer>
    </section>
  );
}
