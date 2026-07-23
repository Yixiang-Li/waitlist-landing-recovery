import { useCallback, useState } from "react";
import { PostJoinSurvey } from "./components/PostJoinSurvey";
import { RecoveryHero } from "./components/RecoveryHero";
import { RecoveryJourney } from "./components/RecoveryJourney";
import { RecoveryWaitlist } from "./components/RecoveryWaitlist";
import { SectionTransition } from "./components/SectionTransition";

const BASE_WAITLIST_COUNT = 1284;

export function App() {
  const [waitlistCount, setWaitlistCount] = useState(BASE_WAITLIST_COUNT);
  const [surveyEmail, setSurveyEmail] = useState("");
  const [isSurveyOpen, setIsSurveyOpen] = useState(false);

  const incrementWaitlist = useCallback((amount = 1) => {
    setWaitlistCount((count) => count + amount);
  }, []);

  const handleJoined = useCallback((email) => {
    incrementWaitlist();
    setSurveyEmail(email);
    setIsSurveyOpen(true);
  }, [incrementWaitlist]);

  const closeSurvey = useCallback(() => setIsSurveyOpen(false), []);

  const completeSurvey = useCallback((answers) => {
    try {
      const storedResponses = JSON.parse(localStorage.getItem("somni-waitlist-surveys") || "[]");
      storedResponses.push({ email: surveyEmail, ...answers, submittedAt: new Date().toISOString() });
      localStorage.setItem("somni-waitlist-surveys", JSON.stringify(storedResponses));
    } catch {
      // The confirmation experience should still complete if browser storage is unavailable.
    }
    setIsSurveyOpen(false);
  }, [surveyEmail]);

  return (
    <div className="site-shell">
      <main>
        <RecoveryHero />
        <SectionTransition tone="hero" />
        <RecoveryJourney />
        <div className="waitlist-zone">
          <SectionTransition tone="waitlist" />
          <RecoveryWaitlist
            waitlistCount={waitlistCount}
            onCountGrowth={incrementWaitlist}
            onJoined={handleJoined}
          />
        </div>
      </main>
      <PostJoinSurvey
        open={isSurveyOpen}
        email={surveyEmail}
        onClose={closeSurvey}
        onComplete={completeSurvey}
      />
    </div>
  );
}
