import { useEffect, useRef, useState } from "react";

const learningStages = [
  {
    title: "Night 1",
    note: "Getting to know you",
    line: "M4 48 C16 12 26 58 40 25 S61 54 76 34 S101 45 118 24 S143 40 156 18",
    signal: "M4 58 C31 43 47 50 69 42 S106 47 126 37 S145 42 156 31",
  },
  {
    title: "Night 7",
    note: "Finding what works",
    line: "M4 43 C26 21 45 28 62 35 S93 48 111 35 S139 31 156 23",
    signal: "M4 53 C28 41 45 39 65 42 S102 45 123 36 S145 35 156 29",
  },
  {
    title: "Night 14",
    note: "Adapting with confidence",
    line: "M4 38 C25 24 44 31 64 34 S96 43 116 32 S141 32 156 22",
    signal: "M4 49 C27 39 47 38 67 39 S102 40 122 33 S145 33 156 27",
  },
  {
    title: "Tonight",
    note: "Your rhythm, refined",
    line: "M4 35 C28 24 46 31 67 32 S99 39 119 29 S142 31 156 21",
    signal: "M4 45 C29 37 47 36 69 37 S102 37 123 31 S145 31 156 26",
  },
];

const environmentSignals = [
  {
    name: "Sound",
    icon: "≈",
    className: "sound",
    line: "M0 13 C120 8 170 16 240 29 S420 39 565 35 S780 36 1000 10",
  },
  {
    name: "Light",
    icon: "☼",
    className: "light",
    line: "M0 8 C130 9 174 24 255 35 S455 42 622 40 S844 42 1000 7",
  },
  {
    name: "Scent",
    icon: "✧",
    className: "scent",
    line: "M0 34 C124 10 220 25 333 28 S565 27 720 29 S877 24 1000 39",
  },
];

function useReveal() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return undefined;

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setVisible(true);
      observer.disconnect();
    }, { threshold: 0.28, rootMargin: "0px 0px -8%" });

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return { ref, visible };
}

function LearningPanel() {
  const { ref, visible } = useReveal();

  return (
    <div ref={ref} className={`coded-panel learning-panel${visible ? " is-visible" : ""}`} aria-label="Somni learns and refines your sleep rhythm over time">
      <div className="learning-panel__stages">
        {learningStages.map((stage, index) => (
          <article className="learning-stage" key={stage.title} style={{ "--stage-delay": `${index * 140}ms` }}>
            <div className="learning-stage__heading">
              <strong>{stage.title}</strong>
              <span>{stage.note}</span>
            </div>
            <svg viewBox="0 0 160 68" preserveAspectRatio="none" aria-hidden="true">
              <path className="data-line data-line--secondary" pathLength="1" d={stage.signal} />
              <path className="data-line data-line--primary" pathLength="1" d={stage.line} />
              <circle className="data-point data-point--start" cx="5" cy={index === 0 ? "48" : index === 1 ? "43" : index === 2 ? "38" : "35"} r="2.6" />
              <circle className="data-point data-point--end" cx="156" cy={index === 0 ? "18" : index === 1 ? "23" : index === 2 ? "22" : "21"} r="2.6" />
            </svg>
            <div className="learning-stage__labels"><span>Settle</span><span>Sleep</span><span>Wake</span></div>
          </article>
        ))}
      </div>
    </div>
  );
}

function EnvironmentPanel() {
  const { ref, visible } = useReveal();

  return (
    <div ref={ref} className={`coded-panel environment-panel${visible ? " is-visible" : ""}`} aria-label="Sound, light and scent working together from wind-down to wake-up">
      <div className="environment-panel__phases" aria-hidden="true">
        <span><i>◒</i>Wind down</span>
        <span><i>☾</i>Sleep</span>
        <span><i>☾</i>Deep night</span>
        <span><i>◓</i>Wake</span>
      </div>
      <div className="environment-panel__signals">
        {environmentSignals.map((signal, index) => (
          <div className={`environment-signal environment-signal--${signal.className}`} key={signal.name} style={{ "--signal-delay": `${index * 150}ms` }}>
            <div className="environment-signal__label"><i>{signal.icon}</i><span>{signal.name}</span></div>
            <div className="environment-signal__plot">
              <span className="phase-grid" aria-hidden="true" />
              <svg viewBox="0 0 1000 48" preserveAspectRatio="none" aria-hidden="true">
                <path className="signal-line signal-line--glow" pathLength="1" d={signal.line} />
                <path className="signal-line signal-line--core" pathLength="1" d={signal.line} />
              </svg>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function FeatureDataPanel({ type }) {
  if (type === "learning") return <LearningPanel />;
  if (type === "environment") return <EnvironmentPanel />;
  return null;
}
