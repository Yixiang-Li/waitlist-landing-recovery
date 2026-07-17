import { AnimatedCount } from "./AnimatedCount";
import { WaitlistForm } from "./WaitlistForm";

const earlyAccessReasons = ["Early access", "Founding-member updates", "Help shape Somni"];

export function RecoveryWaitlist({ waitlistCount, onCountGrowth, onJoined }) {
  return (
    <section className="recovery-waitlist" id="waitlist">
      <div className="waitlist-glow waitlist-glow--one" />
      <div className="waitlist-glow waitlist-glow--two" />

      <div className="early-access-glass" aria-label="Early access benefits">
        {earlyAccessReasons.map((reason, index) => (
          <span key={reason}><i>{String(index + 1).padStart(2, "0")}</i>{reason}</span>
        ))}
      </div>

      <div className="recovery-waitlist__inner">
        <p className="soft-kicker">BE FIRST TO RECOVER DIFFERENTLY</p>
        <h2 className="recovery-count-headline">
          <span>Join</span>
          <AnimatedCount value={waitlistCount} onCountGrowth={onCountGrowth} />
          <span>people waiting for Somni.</span>
        </h2>
        <WaitlistForm onJoined={onJoined} />
        <p className="recovery-meta">Free to join. No payment or card required.</p>
      </div>

      <footer className="recovery-footer"><span>FULLIVE</span><span>Somni · Recovery-first concept</span></footer>
    </section>
  );
}
