import { useCallback, useState } from "react";
import { RecoveryHero } from "./components/RecoveryHero";
import { RecoveryJourney } from "./components/RecoveryJourney";
import { RecoveryWaitlist } from "./components/RecoveryWaitlist";
import { SectionTransition } from "./components/SectionTransition";

const BASE_WAITLIST_COUNT = 1284;

export function App() {
  const [waitlistCount, setWaitlistCount] = useState(BASE_WAITLIST_COUNT);
  const incrementWaitlist = useCallback((amount = 1) => {
    setWaitlistCount((count) => count + amount);
  }, []);

  return (
    <div className="site-shell">
      <main>
        <RecoveryHero />
        <SectionTransition tone="hero" />
        <RecoveryJourney />
        <RecoveryWaitlist
          waitlistCount={waitlistCount}
          onCountGrowth={incrementWaitlist}
          onJoined={incrementWaitlist}
        />
      </main>
    </div>
  );
}
