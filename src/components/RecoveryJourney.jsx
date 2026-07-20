import { Fragment } from "react";
import { FeatureDataPanel } from "./FeatureDataPanel";
import { SectionTransition } from "./SectionTransition";

const features = [
  {
    id: "learning",
    eyebrow: "01 — Learns night after night.",
    title: "Your room learns your rhythm.",
    body: "Somni’s bio OS learns from physiological and environmental signals. Night after night, it refines what helps you settle, stay asleep and wake restored.",
    desktop: "assets/features/learning-desktop-background-v3.png",
    mobile: "assets/features/learning-mobile-background-v3.png",
    alt: "Somni learning beside a sleeping woman, with a night-by-night adaptation timeline.",
    dataPanel: "learning",
  },
  {
    id: "environment",
    eyebrow: "02 — Sound. Light. Scent. One environment.",
    title: "Your whole night, in sync.",
    body: "Somni coordinates sound, light and scent as one responsive sleep environment — shifting with you from wind-down to deep night to wake-up.",
    desktop: "assets/features/environment-desktop-background-v2.png",
    mobile: "assets/features/environment-mobile-background-v2.png",
    alt: "Somni coordinating sound, light and scent throughout the night beside a sleeping man.",
    dataPanel: "environment",
  },
  {
    id: "effortless",
    eyebrow: "03 — Nothing to manage.",
    title: "All that intelligence. None of the work.",
    body: "No wearables. No app rituals. Nothing to remember. Somni works quietly from your bedside, even while you sleep.",
    desktop: "assets/features/effortless-desktop-retina.webp",
    mobile: "assets/features/effortless-mobile-retina.webp",
    alt: "Somni working quietly from a bedside table while a man sleeps without a wearable.",
  },
];

export function RecoveryJourney() {
  const base = import.meta.env.BASE_URL;

  return (
    <section className="feature-story" id="recovery-rhythm" aria-labelledby="feature-story-title">
      <h2 className="sr-only" id="feature-story-title">How Somni cares for your sleep</h2>

      {features.map((feature, index) => (
        <Fragment key={feature.id}>
          <article className={`feature-panel feature-panel--${feature.id}`} id={`feature-${feature.id}`}>
            <picture className="feature-panel__media">
              <source media="(max-width: 700px)" srcSet={`${base}${feature.mobile}`} />
              <img src={`${base}${feature.desktop}`} alt={feature.alt} loading="lazy" decoding="async" />
            </picture>
            <div className="feature-panel__copy">
              <p>{feature.eyebrow}</p>
              <h3>{feature.title}</h3>
              <p>{feature.body}</p>
            </div>
          </article>
          {index < features.length - 1 && (
            <SectionTransition tone={index === 0 ? "learning" : "environment"}>
              {feature.dataPanel && <FeatureDataPanel type={feature.dataPanel} />}
            </SectionTransition>
          )}
        </Fragment>
      ))}
    </section>
  );
}
