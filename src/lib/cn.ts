import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

// Teach tailwind-merge about our custom type scale so it isn't confused with other utilities.
const twMerge = extendTailwindMerge({
  extend: { classGroups: { "font-size": [{ type: ["h2", "h3"] }] } },
});

export const cn = (...v: ClassValue[]) => twMerge(clsx(v));
