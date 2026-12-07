/**
 * Editorial illustrations drawn in brand colours (no stock photography).
 * Each accepts an optional image slot from config; when set, the image is shown instead.
 */
import { cn } from "@/lib/cn";

const C = { burgundy: "#641F32", b700: "#7A2B40", b900: "#4A1625", beige: "#F4E8DC", cream: "#FBF5EE", blush: "#E8C8CC", gold: "#D6B77A", charcoal: "#292426" };

function Slot({ src, alt, className }: { src: string; alt: string; className?: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt={alt} loading="lazy" decoding="async" className={cn("h-full w-full object-cover", className)} />;
}

function HandPhone({ x, y, s = 1, screen = C.beige, frame = C.charcoal }: { x: number; y: number; s?: number; screen?: string; frame?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x="0" y="0" width="66" height="132" rx="12" fill={frame} />
      <rect x="5" y="5" width="56" height="122" rx="8" fill={screen} />
      <rect x="14" y="26" width="30" height="4" rx="2" fill={C.burgundy} opacity=".35" />
      <rect x="14" y="36" width="38" height="4" rx="2" fill={C.burgundy} opacity=".2" />
    </g>
  );
}

export function AudienceAScene({ slot, className }: { slot?: string; className?: string }) {
  if (slot) return <Slot src={slot} alt="First-time smartphone user" className={className} />;
  return (
    <svg viewBox="0 0 480 520" role="img" aria-label="Illustration: a first smartphone held up against an open window at sunrise" className={cn("h-auto w-full", className)}>
      <rect width="480" height="520" rx="6" fill={C.blush} />
      <path d="M90 520V210a150 150 0 0 1 300 0v310Z" fill={C.cream} />
      <circle cx="240" cy="250" r="70" fill={C.gold} opacity=".55" />
      <path d="M90 400 Q 170 350 240 380 T 390 360 V520 H90Z" fill={C.beige} />
      <path d="M90 440 Q 180 400 260 430 T 390 420 V520 H90Z" fill={C.blush} opacity=".8" />
      <circle cx="240" cy="210" r="150" fill="none" stroke={C.gold} strokeWidth="1.5" />
      <path d="M200 520 C 205 440 230 410 262 392 L 286 404 C 266 430 262 470 262 520Z" fill={C.b700} />
      <HandPhone x={236} y={262} s={1.05} />
      <g fill={C.burgundy}>
        {[0, 1, 2, 3].map((i) => <circle key={i} cx={60 + i * 120} cy="70" r="5" />)}
      </g>
      <line x1="60" y1="70" x2="420" y2="70" stroke={C.gold} strokeWidth="1.5" />
    </svg>
  );
}

export function AudienceBScene({ slot, className }: { slot?: string; className?: string }) {
  if (slot) return <Slot src={slot} alt="Early-stage professional" className={className} />;
  return (
    <svg viewBox="0 0 480 520" role="img" aria-label="Illustration: a desk by a window at dusk with a notebook, a cup of tea and a phone" className={cn("h-auto w-full", className)}>
      <rect width="480" height="520" rx="6" fill={C.b900} />
      <rect x="60" y="60" width="360" height="260" fill={C.b700} />
      <g stroke={C.gold} strokeOpacity=".45" strokeWidth="1.5">
        <line x1="240" y1="60" x2="240" y2="320" />
        <line x1="60" y1="190" x2="420" y2="190" />
      </g>
      <circle cx="330" cy="140" r="34" fill={C.gold} opacity=".8" />
      <g fill={C.burgundy}>
        <rect x="80" y="230" width="40" height="90" />
        <rect x="128" y="210" width="34" height="110" />
        <rect x="170" y="250" width="50" height="70" />
        <rect x="270" y="236" width="44" height="84" />
        <rect x="322" y="200" width="30" height="120" />
        <rect x="360" y="246" width="44" height="74" />
      </g>
      <rect x="0" y="360" width="480" height="160" fill={C.burgundy} />
      <rect x="0" y="356" width="480" height="6" fill={C.gold} opacity=".5" />
      <g transform="rotate(-6 170 420)">
        <rect x="90" y="380" width="170" height="110" rx="4" fill={C.beige} />
        {[0, 1, 2, 3, 4].map((i) => <rect key={i} x="108" y={400 + i * 16} width={i === 4 ? 70 : 130} height="4" rx="2" fill={C.charcoal} opacity=".2" />)}
      </g>
      <rect x="300" y="400" width="46" height="56" rx="6" fill={C.blush} />
      <path d="M346 414 q 20 0 20 14 t -20 14" fill="none" stroke={C.blush} strokeWidth="6" />
      <HandPhone x={372} y={372} s={0.72} screen={C.blush} />
    </svg>
  );
}

export function VignetteScene({ kind, slot, className }: { kind: "reads" | "notes" | "evening"; slot?: string; className?: string }) {
  const labels = { reads: "Illustration: long reads", notes: "Illustration: notes on the move", evening: "Illustration: evening scrolling" };
  if (slot) return <Slot src={slot} alt={labels[kind]} className={className} />;
  return (
    <svg viewBox="0 0 320 240" role="img" aria-label={labels[kind]} className={cn("h-auto w-full", className)}>
      {kind === "reads" ? (
        <>
          <rect width="320" height="240" fill={C.beige} />
          <circle cx="250" cy="60" r="28" fill={C.gold} opacity=".6" />
          <path d="M40 200 Q 120 150 160 170 Q 200 150 280 200Z" fill={C.blush} />
          <path d="M160 170 V 100 Q 120 84 70 100 V170 Q 120 156 160 170Z" fill={C.cream} stroke={C.burgundy} strokeWidth="1.5" />
          <path d="M160 170 V 100 Q 200 84 250 100 V170 Q 200 156 160 170Z" fill={C.cream} stroke={C.burgundy} strokeWidth="1.5" />
          {[0, 1, 2, 3].map((i) => <line key={i} x1="84" x2="146" y1={112 + i * 12} y2={110 + i * 12} stroke={C.charcoal} strokeOpacity=".25" strokeWidth="2" />)}
          {[0, 1, 2, 3].map((i) => <line key={i} x1="174" x2="236" y1={110 + i * 12} y2={112 + i * 12} stroke={C.charcoal} strokeOpacity=".25" strokeWidth="2" />)}
        </>
      ) : kind === "notes" ? (
        <>
          <rect width="320" height="240" fill={C.blush} />
          <g stroke={C.burgundy} strokeOpacity=".35" strokeWidth="2">
            <line x1="0" y1="190" x2="320" y2="190" />
            <line x1="0" y1="200" x2="320" y2="200" />
          </g>
          {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={20 + i * 62} y="60" width="48" height="36" rx="4" fill={C.cream} />)}
          <rect x="10" y="40" width="300" height="140" rx="16" fill="none" stroke={C.b700} strokeWidth="3" />
          <HandPhone x={130} y={110} s={0.6} screen={C.beige} />
        </>
      ) : (
        <>
          <rect width="320" height="240" fill={C.b900} />
          <circle cx="70" cy="60" r="22" fill={C.beige} opacity=".85" />
          <circle cx="80" cy="54" r="20" fill={C.b900} />
          <rect x="60" y="150" width="200" height="60" rx="10" fill={C.burgundy} />
          <rect x="70" y="130" width="70" height="36" rx="10" fill={C.b700} />
          <circle cx="200" cy="120" r="70" fill={C.gold} opacity=".12" />
          <HandPhone x={178} y={80} s={0.62} screen={C.beige} />
        </>
      )}
    </svg>
  );
}

export function PosterArt({ tone, seed }: { tone: string; seed: number }) {
  const bg: Record<string, string> = { burgundy: C.burgundy, blush: C.blush, beige: C.beige, cream: C.cream, charcoal: C.charcoal, gold: C.gold };
  const dark = tone === "burgundy" || tone === "charcoal";
  const ink = dark ? C.gold : C.burgundy;
  return (
    <svg viewBox="0 0 400 300" aria-hidden preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full">
      <rect width="400" height="300" fill={bg[tone]} />
      <circle cx={80 + (seed * 70) % 260} cy={60 + (seed * 40) % 160} r={120 + seed * 8} fill="none" stroke={ink} strokeOpacity=".5" strokeWidth="1.5" />
      <circle cx={300 - (seed * 50) % 200} cy={220} r={60 + seed * 4} fill={ink} opacity=".12" />
      <HandPhone x={200 + (seed % 2 ? -120 : 60)} y={90} s={0.9} screen={dark ? C.beige : C.cream} />
    </svg>
  );
}
