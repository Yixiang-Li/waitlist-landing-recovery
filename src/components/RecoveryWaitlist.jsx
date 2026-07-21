import { AnimatedCount } from "./AnimatedCount";
import { WaitlistForm } from "./WaitlistForm";

const earlyAccessReasons = [
  {
    label: "FIRST ACCESS",
    title: "Be first in line.",
    body: "Get priority access to Somni before the public launch.",
  },
  {
    label: "FOUNDING OFFER",
    title: "More value from day one.",
    body: "Receive a private founding-member launch offer, reserved for the waitlist.",
  },
  {
    label: "PRIVATE TRIALS",
    title: "A chance to try it sooner.",
    body: "Be considered for early product trials and private feedback sessions.",
  },
];

export function RecoveryWaitlist({ waitlistCount, onCountGrowth, onJoined }) {
  return (
    <section className="recovery-waitlist" id="waitlist">
      <div className="waitlist-glow waitlist-glow--one" />
      <div className="waitlist-glow waitlist-glow--two" />

      <div className="early-access-story" aria-labelledby="early-access-title">
        <div className="early-access-story__intro">
          <p className="soft-kicker">WAITLIST BENEFITS</p>
          <h2 id="early-access-title">Join early.<br />Get more.</h2>
          <p>The waitlist is more than a launch alert. It puts you first in line for Somni, a private founding-member offer and selected early trials.</p>
        </div>

        <div className="early-access-benefits" role="list" aria-label="Waitlist benefits">
          {earlyAccessReasons.map((reason, index) => (
            <article className="early-access-benefit" role="listitem" key={reason.title}>
              <span className="early-access-benefit__number">{index + 1}</span>
              <div>
                <p>{reason.label}</p>
                <h3>{reason.title}</h3>
                <p>{reason.body}</p>
              </div>
            </article>
          ))}
        </div>
      </div>

      <div className="recovery-waitlist__inner">
        <p className="soft-kicker">JOIN THE WAITLIST</p>
        <h2 className="recovery-count-headline">
          <span>Join</span>
          <AnimatedCount value={waitlistCount} onCountGrowth={onCountGrowth} />
          <span>people waiting for Somni.</span>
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
