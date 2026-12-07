export const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Smooth-scrolls to a section, updates the URL hash and moves focus to the
 * section heading (or `focusSelector` inside it) for keyboard and screen-reader users.
 */
export function scrollToSection(id: string, focusSelector?: string) {
  const el = document.getElementById(id);
  if (!el) return false;
  el.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "start" });
  if (window.location.hash !== `#${id}`) history.pushState(null, "", `#${id}`);
  const target = (focusSelector && el.querySelector<HTMLElement>(focusSelector)) || el.querySelector<HTMLElement>("h2, h3");
  if (target) {
    if (!target.hasAttribute("tabindex") && !/^(BUTTON|A|INPUT)$/.test(target.tagName)) target.setAttribute("tabindex", "-1");
    window.setTimeout(() => target.focus({ preventScroll: true }), prefersReducedMotion() ? 0 : 450);
  }
  return true;
}
