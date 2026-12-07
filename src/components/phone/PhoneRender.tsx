"use client";

import { useId, useState } from "react";
import { getModel, type ModelId } from "@/config/models";
import { cn } from "@/lib/cn";

interface Props {
  model: ModelId;
  className?: string;
  /** Faint gold rim light (Model 5 in the hero). */
  rim?: boolean;
  /** Hide from assistive tech when a label is provided elsewhere. */
  decorative?: boolean;
  priority?: boolean;
  shadow?: boolean;
}

const VB_W = 220;
const VB_H = 476;

/**
 * Conceptual front-view phone render. All five share identical proportions;
 * only the on-screen wallpaper changes. Uses model.image when supplied (falls back to SVG on error).
 */
export function PhoneRender({ model, className, rim, decorative, priority, shadow = true }: Props) {
  const m = getModel(model)!;
  const [imgFailed, setImgFailed] = useState(false);
  const uid = useId().replace(/:/g, "");
  const label = `${m.name} — conceptual illustration`;

  if (m.image && !imgFailed) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={m.image}
        alt={decorative ? "" : label}
        width={m.imageWidth ?? VB_W}
        height={m.imageHeight ?? VB_H}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding="async"
        onError={() => setImgFailed(true)}
        className={cn("h-auto w-full", className)}
      />
    );
  }

  const id = (s: string) => `${s}-${uid}`;
  return (
    <svg
      viewBox={`0 0 ${VB_W} ${VB_H}`}
      className={cn("h-auto w-full", className)}
      role={decorative ? undefined : "img"}
      aria-hidden={decorative ? true : undefined}
      aria-label={decorative ? undefined : label}
      focusable="false"
    >
      <defs>
        <linearGradient id={id("body")} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#3b3437" />
          <stop offset="0.5" stopColor="#292426" />
          <stop offset="1" stopColor="#1c1819" />
        </linearGradient>
        <linearGradient id={id("sheen")} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#fff" stopOpacity="0.16" />
          <stop offset="0.12" stopColor="#fff" stopOpacity="0" />
          <stop offset="0.9" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#fff" stopOpacity="0.08" />
        </linearGradient>
        <linearGradient id={id("glass")} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.14" />
          <stop offset="0.35" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <radialGradient id={id("shadow")} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#292426" stopOpacity="0.28" />
          <stop offset="1" stopColor="#292426" stopOpacity="0" />
        </radialGradient>
        <clipPath id={id("screen")}>
          <rect x="22" y="22" width="176" height="406" rx="24" />
        </clipPath>
        <Wallpaper n={m.n} id={id} />
      </defs>

      {shadow ? <ellipse cx="110" cy="458" rx="92" ry="12" fill={`url(#${id("shadow")})`} /> : null}

      {/* side keys */}
      <rect x="208" y="118" width="4" height="54" rx="2" fill="#1c1819" />
      <rect x="208" y="184" width="4" height="30" rx="2" fill="#1c1819" />

      {/* body */}
      <rect x="10" y="10" width="200" height="430" rx="36" fill={`url(#${id("body")})`} />
      <rect x="10" y="10" width="200" height="430" rx="36" fill={`url(#${id("sheen")})`} />
      {rim ? <rect x="10.75" y="10.75" width="198.5" height="428.5" rx="35.5" fill="none" stroke="#D6B77A" strokeOpacity="0.75" strokeWidth="1.5" /> : null}
      <rect x="16" y="16" width="188" height="418" rx="30" fill="#141112" />

      {/* screen */}
      <g clipPath={`url(#${id("screen")})`}>
        <rect x="22" y="22" width="176" height="406" fill={`url(#${id("wall")})`} />
        <WallpaperArt n={m.n} id={id} />
        <rect x="22" y="22" width="176" height="406" fill={`url(#${id("glass")})`} />
      </g>
    </svg>
  );
}

function Wallpaper({ n, id }: { n: number; id: (s: string) => string }) {
  const stops: Record<number, [string, string]> = {
    1: ["#F2DCDF", "#E8C8CC"],
    2: ["#FBF5EE", "#EAD6B0"],
    3: ["#F4E8DC", "#D6B77A"],
    4: ["#7A2B40", "#4A1625"],
    5: ["#F6ECE0", "#EFE2D3"],
  };
  const [a, b] = stops[n];
  return (
    <>
      <linearGradient id={id("wall")} x1="0" y1="0" x2="0.4" y2="1">
        <stop offset="0" stopColor={a} />
        <stop offset="1" stopColor={b} />
      </linearGradient>
      {n === 5 ? (
        <filter id={id("grain")} x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="1.1" numOctaves="2" seed="7" result="noise" />
          <feColorMatrix in="noise" values="0 0 0 0 0.16  0 0 0 0 0.14  0 0 0 0 0.15  0 0 0 0.16 0" />
        </filter>
      ) : null}
    </>
  );
}

function WallpaperArt({ n, id }: { n: number; id: (s: string) => string }) {
  const dark = n === 4;
  const ink = dark ? "#F4E8DC" : "#641F32";
  if (n === 5) {
    // matte "paper" page with faint lines of text
    const lines = [96, 118, 134, 150, 166, 182, 198, 222, 238, 254, 270, 286, 310, 326, 342, 358];
    return (
      <g>
        <rect x="22" y="22" width="176" height="406" filter={`url(#${id("grain")})`} />
        <rect x="42" y="64" width="78" height="9" rx="2" fill="#292426" opacity="0.32" />
        {lines.map((y, i) => (
          <rect key={y} x="42" y={y} width={i % 5 === 4 ? 82 : 136} height="4" rx="2" fill="#292426" opacity="0.13" />
        ))}
        <line x1="42" y1="396" x2="178" y2="396" stroke="#D6B77A" strokeWidth="1" />
        <text x="110" y="414" textAnchor="middle" fontFamily="Georgia, serif" fontStyle="italic" fontSize="10" fill="#641F32" opacity="0.55">05</text>
      </g>
    );
  }
  return (
    <g>
      <circle cx={n % 2 ? 210 : 10} cy={120 + n * 28} r={120 + n * 6} fill="none" stroke="#D6B77A" strokeOpacity={dark ? 0.55 : 0.7} strokeWidth="1" />
      <circle cx={n % 2 ? 210 : 10} cy={120 + n * 28} r={86 + n * 6} fill="none" stroke={ink} strokeOpacity="0.08" strokeWidth="18" />
      <text x="40" y="96" fontFamily="Georgia, serif" fontStyle="italic" fontSize="34" fill={dark ? "#D6B77A" : "#641F32"} opacity={dark ? 0.9 : 0.5}>
        0{n}
      </text>
      <rect x="40" y="370" width="44" height="3" rx="1.5" fill={ink} opacity="0.35" />
      <rect x="40" y="380" width="70" height="3" rx="1.5" fill={ink} opacity="0.2" />
    </g>
  );
}
