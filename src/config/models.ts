export type ModelId = "model-1" | "model-2" | "model-3" | "model-4" | "model-5";

export interface Model {
  id: ModelId;
  n: 1 | 2 | 3 | 4 | 5;
  name: string;
  tagline: string;
  tier: string;
  startingAt: number;
  band: [number, number];
  positioning: string;
  audience: string;
  role: string;
  /** Short role phrase used in finder explanations. */
  rolePhrase: string;
  nxtpaper: boolean;
  /** Optional official render. Leave empty to use the conceptual SVG render. */
  image: string;
  imageWidth?: number;
  imageHeight?: number;
}

export const NXTPAPER_DESCRIPTION = "Alcatel's patented paper-like matte display built for eye comfort.";
export const STANDARD_DISPLAY_LINE = "Models 1–4 use a standard display.";
export const SPECS_LINE = "Full specifications will be published on the Amazon product page at launch.";

export const models: Model[] = [
  {
    id: "model-1",
    n: 1,
    name: "Model 1",
    tagline: "Your first step in.",
    tier: "Entry level",
    startingAt: 8000,
    band: [8000, 10000],
    positioning: "An accessible way to begin with a smartphone.",
    audience: "first-time smartphone users — people moving up from a feature phone or buying their first phone",
    role: "The entry point of the series.",
    rolePhrase: "the entry point of the series",
    nxtpaper: false,
    image: "",
  },
  {
    id: "model-2",
    n: 2,
    name: "Model 2",
    tagline: "Everyday value.",
    tier: "Value",
    startingAt: 10000,
    band: [10000, 12000],
    positioning: "Simple, dependable value for everyday life.",
    audience: "first-time users and feature-phone upgraders",
    role: "The value tier, a step up in price band from Model 1.",
    rolePhrase: "the value tier of the series",
    nxtpaper: false,
    image: "",
  },
  {
    id: "model-3",
    n: 3,
    name: "Model 3",
    tagline: "The balanced everyday choice.",
    tier: "Mainstream",
    startingAt: 12000,
    band: [12000, 14000],
    positioning: "A dependable all-rounder for everyday life and work.",
    audience: "early-stage professionals, and anyone who wants a mainstream choice",
    role: "The mainstream centre of the series.",
    rolePhrase: "the mainstream centre of the series",
    nxtpaper: false,
    image: "",
  },
  {
    id: "model-4",
    n: 4,
    name: "Model 4",
    tagline: "A step up for work and life.",
    tier: "Upper mainstream",
    startingAt: 15000,
    band: [15000, 17000],
    positioning: "For people who want a dependable phone that looks and feels better than its price.",
    audience: "early-stage professionals",
    role: "The upper-mainstream tier.",
    rolePhrase: "the upper-mainstream tier of the series",
    nxtpaper: false,
    image: "",
  },
  {
    id: "model-5",
    n: 5,
    name: "Model 5",
    tagline: "The NXTPAPER experience.",
    tier: "Top of the series",
    startingAt: 18000,
    band: [18000, 20000],
    positioning: "The top of the series, with Alcatel's patented paper-like matte display built for eye comfort.",
    audience: "early-stage professionals, and anyone who spends long hours on a screen",
    role: "The top of the series and the only model with NXTPAPER.",
    rolePhrase: "the top of the series",
    nxtpaper: true,
    image: "",
  },
];

export const getModel = (id: string) => models.find((m) => m.id === id);
export const modelByN = (n: number) => models[n - 1];

export const formatINR = (v: number) => "₹" + v.toLocaleString("en-IN");
export const startingAt = (m: Model) => `Starting at ${formatINR(m.startingAt)}`;
export const bandText = (m: Model) => `${formatINR(m.band[0])}–${formatINR(m.band[1])}`;
export const displayLine = (m: Model) =>
  m.nxtpaper ? `NXTPAPER — ${NXTPAPER_DESCRIPTION.replace(/\.$/, "")}` : "Standard display";
