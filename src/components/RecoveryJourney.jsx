import { Fragment } from "react";
import { FeatureDataPanel } from "./FeatureDataPanel";
import { SectionTransition } from "./SectionTransition";

const features = [
  {
    id: "learning",
    eyebrow: "Intelligence",
    title: "Learns night after night.",
    body: "Somni learns what helps you settle, stay asleep and wake restored. Over time, it refines how your sleep environment responds to you.",
    desktop: "assets/features/learning-desktop-background-v3.png",
    mobile: "assets/features/learning-mobile-background-v3.png",
    alt: "Somni learning beside a sleeping woman, with a night-by-night adaptation timeline.",
    dataPanel: "learning",
  },
  {
    id: "environment",
    eyebrow: "Orchestration",
    title: "Sound. Light. Scent.",
    titleBreak: "One rhythm.",
    body: "Somni coordinates sound, light and scent across the whole night—from winding down through deep night to a gentler wake.",
    desktop: "assets/features/environment-desktop-background-v2.png",
    mobile: "assets/features/environment-mobile-background-v2.png",
    alt: "Somni coordinating sound, light and scent throughout the night beside a sleeping man.",
    dataPanel: "environment",
  },
  {
    id: "effortless",
    eyebrow: "Contactless",
    title: "Nothing to wear.",
    titleBreak: "Nothing to manage.",
    body: "Contactless millimeter-wave sensing reads subtle breathing and movement from your bedside, while built-in sensors understand the room around you. No wearable. No nightly setup. Somni works quietly from your bedside while you sleep.",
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
              <h3>{feature.title}{feature.titleBreak && <><br />{feature.titleBreak}</>}</h3>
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
