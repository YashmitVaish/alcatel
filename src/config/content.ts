/**
 * Campaign content tiles (Section 8). Set videoUrl to make a tile playable:
 * YouTube links are embedded via youtube-nocookie.com, other URLs play in <video>.
 * Tiles without a videoUrl show "Coming at launch" and are not interactive.
 */
export type ContentCategory = "first" | "work" | "tutorials" | "hindi";

export interface ContentTile {
  id: string;
  type: string;
  title: string;
  categories: ContentCategory[];
  videoUrl: string;
  /** Optional poster image; otherwise an illustrated poster is drawn. */
  poster: string;
  creator: boolean;
  sample: boolean;
  tone: "burgundy" | "blush" | "beige" | "cream" | "charcoal" | "gold";
}

export const contentTiles: ContentTile[] = [
  { id: "launch-film", type: "Film", title: "Launch film: Ready for what's next", categories: ["first", "work"], videoUrl: "", poster: "", creator: false, sample: true, tone: "burgundy" },
  { id: "meet-series", type: "Film", title: "Meet the series: five phones, one family", categories: ["first", "work"], videoUrl: "", poster: "", creator: false, sample: true, tone: "beige" },
  { id: "first-guides", type: "Guide", title: "Your first smartphone, step by step", categories: ["first", "tutorials"], videoUrl: "", poster: "", creator: false, sample: true, tone: "blush" },
  { id: "regional", type: "Story", title: "Regional-language stories: अपनी भाषा में", categories: ["first", "hindi"], videoUrl: "", poster: "", creator: false, sample: true, tone: "gold" },
  { id: "creators", type: "Creator story", title: "Creator stories: first weeks at a new job", categories: ["work"], videoUrl: "", poster: "", creator: true, sample: true, tone: "charcoal" },
  { id: "tutorials", type: "Tutorial", title: "Tutorials: setting up and staying connected", categories: ["tutorials", "first"], videoUrl: "", poster: "", creator: false, sample: true, tone: "cream" },
];

/** Replaceable illustration slots for lifestyle visuals. Empty → illustrated SVG scene. */
export const imageSlots = {
  audienceA: "",
  audienceB: "",
  nxtpaperLongReads: "",
  nxtpaperNotes: "",
  nxtpaperEvening: "",
};
