export function SectionTransition({ tone = "forest", children }) {
  return (
    <div className={`section-transition section-transition--${tone}${children ? " section-transition--with-panel" : ""}`} aria-hidden={children ? undefined : "true"}>
      <span className="section-transition__glow" />
      <span className="section-transition__grain" />
      {children}
    </div>
  );
}
