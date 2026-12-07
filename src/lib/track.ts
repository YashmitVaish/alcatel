export type TrackName = "cta_click" | "finder_start" | "finder_complete" | "model_select" | "faq_open" | "language_change";

/** Analytics stub — logs only. Wire to a real analytics tool before launch if needed. */
export function trackEvent(name: TrackName, props: Record<string, unknown> = {}) {
  if (typeof console !== "undefined") console.debug("[track]", name, props);
}
