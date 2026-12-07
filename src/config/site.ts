/**
 * All editable campaign settings and feature flags.
 * Every empty value degrades gracefully (a "To be announced" / "Available at launch"
 * state or a dialog). Never put invented data here. See README "Replace before launch".
 */
import logoFiles from "./logo.generated.json";

export type LaunchPhase = "prelaunch" | "launch" | "live";

export interface LaunchEvent {
  date: string; // e.g. "2027-01-17"
  city: string;
  livestreamUrl: string;
}

export const site = {
  name: "The Next Chapter Project",
  url: "https://example.com", // canonical base, replace with the real domain
  ogImage: "/og-image.png", // placeholder path, add the file before launch

  campaign: {
    headline: "Ready for what's next.",
    coreMessage: "Your journey. Our commitment.",
    supportingLine: "Dependable technology and accessible choices for the journey ahead.",
    promise: "Every new chapter deserves a dependable beginning.",
  },

  /** prelaunch → "Notify me on Amazon"; launch / live → "Shop on Amazon". */
  launchPhase: "prelaunch" as LaunchPhase,
  /** Set to { date, city, livestreamUrl } to show "Watch the launch live" in the hero. */
  launchEvent: null as LaunchEvent | null,

  /** Show the "2 million phones a year" capacity stat. */
  showCapacity: true,
  /** false → meta robots noindex,nofollow. */
  indexable: false,

  /**
   * Logo files are picked up automatically from src/assets/brand/:
   *   alcatel-logo.(svg|png|webp)           → header + footer plate
   *   alcatel-logo-reversed.(svg|png|webp)  → used on the dark footer if supplied
   */
  logo: logoFiles.logo as string | null,
  logoReversed: logoFiles.logoReversed as string | null,
};

export const amazon = {
  storeUrl: "",
  brandStoreUrl: "",
  notifyUrl: "",
  models: {
    "model-1": "",
    "model-2": "",
    "model-3": "",
    "model-4": "",
    "model-5": "",
  } as Record<string, string>,
  /** Query string appended to every Amazon link, e.g. "utm_source=microsite&utm_medium=cta". */
  utm: "",
};

export const offers = {
  offerPeriod: "",
  eligibleBanks: "",
  effectivePrice: "",
  terms: "",
};

export const support = {
  phone: "",
  email: "",
  whatsapp: "", // full https://wa.me/… link
  /** If set, the PIN code is appended: `${serviceLocatorUrl}${pin}` */
  serviceLocatorUrl: "",
};

/** Icon links render only for platforms with a URL. */
export const social: Partial<Record<"instagram" | "youtube" | "facebook" | "x" | "linkedin", string>> = {};

export const languages = {
  /** Shown as "Coming soon" tags in the support section. */
  comingSoon: ["தமிழ்", "తెలుగు", "বাংলা", "मराठी", "ಕನ್ನಡ", "ગુજરાતી"],
};
