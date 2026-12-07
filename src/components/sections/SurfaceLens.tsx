"use client";

import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { Search, X } from "lucide-react";
import { PhoneRender } from "@/components/phone/PhoneRender";
import { cn } from "@/lib/cn";

const LENS = 160;
const ZOOM = 3;
// Illustrative matte grain, drawn at 3x.
const GRAIN =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='g'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.55' numOctaves='3' seed='4'/%3E%3CfeColorMatrix values='0 0 0 0 .16 0 0 0 0 .14 0 0 0 0 .15 0 0 0 .55 0'/%3E%3C/filter%3E%3Crect width='120' height='120' filter='url(%23g)'/%3E%3C/svg%3E\")";

/** Model 5 render with a "Look closer" magnifier that reveals an illustrative matte texture. */
export function SurfaceLens({ className }: { className?: string }) {
  const box = useRef<HTMLDivElement>(null);
  const lensRef = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  const [size, setSize] = useState({ w: 0, h: 0 });
  const [pos, setPos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setSize({ w: el.clientWidth, h: el.clientHeight }));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    if (on) {
      setPos({ x: size.w / 2, y: size.h * 0.4 });
      window.setTimeout(() => lensRef.current?.focus({ preventScroll: true }), 0);
    }
  }, [on]); // eslint-disable-line react-hooks/exhaustive-deps

  const clamp = (x: number, y: number) => ({ x: Math.max(0, Math.min(size.w, x)), y: Math.max(0, Math.min(size.h, y)) });

  function move(e: PointerEvent<HTMLDivElement>) {
    if (!on || !box.current) return;
    if (e.pointerType === "touch" && e.buttons === 0 && e.type === "pointermove") return;
    const r = box.current.getBoundingClientRect();
    setPos(clamp(e.clientX - r.left, e.clientY - r.top));
  }

  function onKey(e: KeyboardEvent<HTMLDivElement>) {
    const step = e.shiftKey ? 48 : 16;
    const d: Record<string, [number, number]> = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] };
    if (d[e.key]) { e.preventDefault(); setPos((p) => clamp(p.x + d[e.key][0], p.y + d[e.key][1])); }
    if (e.key === "Escape") { e.preventDefault(); setOn(false); }
  }

  return (
    <div className={cn("relative", className)}>
      <div
        ref={box}
        onPointerMove={move}
        onPointerDown={move}
        className={cn("relative mx-auto w-full select-none", on && "cursor-none touch-none")}
      >
        <PhoneRender model="model-5" rim />
        {on && size.w > 0 ? (
          <div
            ref={lensRef}
            tabIndex={0}
            role="img"
            aria-label="Illustrative close-up of a matte display texture. Use the arrow keys to move the lens."
            onKeyDown={onKey}
            className="absolute overflow-hidden rounded-full border-2 border-gold bg-beige shadow-[0_20px_40px_rgba(41,36,38,0.18)] focus-visible:outline-beige"
            style={{ width: LENS, height: LENS, left: pos.x - LENS / 2, top: pos.y - LENS / 2 }}
          >
            <div aria-hidden className="absolute left-0 top-0" style={{ width: size.w * ZOOM, transform: `translate(${-pos.x * ZOOM + LENS / 2}px, ${-pos.y * ZOOM + LENS / 2}px)` }}>
              <PhoneRender model="model-5" decorative shadow={false} />
            </div>
            <div aria-hidden className="absolute inset-0 opacity-60 mix-blend-multiply" style={{ backgroundImage: GRAIN, backgroundSize: "120px 120px" }} />
          </div>
        ) : null}
      </div>
      <div className="mt-6 flex flex-col items-center gap-2">
        <button
          type="button"
          aria-pressed={on}
          onClick={() => setOn((v) => !v)}
          className="cta-text inline-flex min-h-[48px] items-center gap-2 rounded-[4px] border-[1.5px] border-burgundy px-5 text-burgundy transition-colors hover:bg-burgundy hover:text-white"
        >
          {on ? <X aria-hidden className="h-4 w-4" /> : <Search aria-hidden className="h-4 w-4" />}
          {on ? "Close lens" : "Look closer"}
        </button>
        <p className="text-[11px] tracking-wide text-charcoal-muted">Conceptual illustration.</p>
      </div>
    </div>
  );
}
