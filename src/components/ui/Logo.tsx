"use client";

import { useEffect } from "react";
import { site } from "@/config/site";
import { cn } from "@/lib/cn";

let warned = false;

/**
 * Renders the supplied Alcatel logo file exactly as provided (no recolouring or effects),
 * always on a plain solid plate with clear space ≥ 50% of the logo height.
 * Falls back to a neutral text placeholder if the file is missing.
 */
export function Logo({ height = 28, reversed = false, className }: { height?: number; reversed?: boolean; className?: string }) {
  const src = reversed && site.logoReversed ? site.logoReversed : site.logo;
  useEffect(() => {
    if (!site.logo && !warned) {
      warned = true;
      console.warn("[logo] Alcatel logo missing — upload it to src/assets/brand/alcatel-logo.(svg|png|webp)");
    }
  }, []);
  const pad = Math.ceil(height / 2);
  if (!src) {
    return (
      <span
        className={cn("inline-flex items-center justify-center border border-dashed border-charcoal/40 text-center text-[10px] font-bold uppercase leading-tight tracking-[0.08em] text-charcoal-muted", className)}
        style={{ padding: `${Math.max(6, pad / 2)}px ${pad}px`, minHeight: height + pad }}
      >
        Alcatel logo — upload to /src/assets/brand/
      </span>
    );
  }
  return (
    <span className={cn("inline-flex", className)} style={{ padding: pad }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt="Alcatel" style={{ height, width: "auto" }} />
    </span>
  );
}
