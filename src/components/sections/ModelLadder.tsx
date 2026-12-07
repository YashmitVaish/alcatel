"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { models, type ModelId } from "@/config/models";
import { useSiteUI } from "@/components/layout/SiteUI";
import { trackEvent } from "@/lib/track";
import { prefersReducedMotion } from "@/lib/scroll";
import { cn } from "@/lib/cn";
import { ModelCard } from "./ModelCard";
import { ModelDetailPanel } from "./ModelDetailPanel";

const PANEL_DESKTOP = "model-panel";
const PANEL_MOBILE = "model-panel-mobile";

/** Panel position in the 2-column tablet grid: directly below the selected row. */
const tabletPanelOrder = (idx: number) => (idx <= 1 ? 3 : idx <= 3 ? 7 : 9);

export function ModelLadder() {
  const { seriesRequest } = useSiteUI();
  const [selected, setSelected] = useState<ModelId | null>(null);
  const [shown, setShown] = useState<ModelId | null>(null); // keeps content during close animation
  const [slide, setSlide] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => { if (selected) setShown(selected); }, [selected]);
  useEffect(() => {
    if (!selected && shown) {
      const id = window.setTimeout(() => setShown(null), 360);
      return () => window.clearTimeout(id);
    }
  }, [selected, shown]);
  useEffect(() => { if (seriesRequest) select(seriesRequest.value, false); }, [seriesRequest]); // eslint-disable-line react-hooks/exhaustive-deps

  const selectedIdx = selected ? models.findIndex((m) => m.id === selected) : -1;

  function select(id: ModelId, focus = true) {
    setSelected(id);
    trackEvent("model_select", { model: id, location: "series" });
    const i = models.findIndex((m) => m.id === id);
    if (focus) tabs.current[i]?.focus();
    scrollCardIntoTrack(i);
  }

  function scrollCardIntoTrack(i: number) {
    const el = track.current;
    const card = tabs.current[i];
    if (!el || !card || el.scrollWidth <= el.clientWidth) return;
    el.scrollTo({ left: card.offsetLeft - (el.clientWidth - card.clientWidth) / 2, behavior: prefersReducedMotion() ? "auto" : "smooth" });
  }

  function onKeyDown(e: KeyboardEvent<HTMLButtonElement>, i: number) {
    const last = models.length - 1;
    let next: number | null = null;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") next = i === last ? 0 : i + 1;
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = i === 0 ? last : i - 1;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = last;
    else if (e.key === "Escape" && selected) { e.preventDefault(); setSelected(null); return; }
    if (next !== null) { e.preventDefault(); select(models[next].id); }
  }

  function onTrackScroll() {
    const el = track.current;
    if (!el) return;
    const center = el.scrollLeft + el.clientWidth / 2;
    let best = 0, bestD = Infinity;
    tabs.current.forEach((c, i) => {
      if (!c) return;
      const d = Math.abs(c.offsetLeft + c.clientWidth / 2 - center);
      if (d < bestD) { bestD = d; best = i; }
    });
    setSlide(best);
  }

  const focusIdx = selectedIdx >= 0 ? selectedIdx : 0;

  return (
    <div className="mt-14 lg:mt-20">
      {/* The tabs live in the grid next to the panel (so the panel can sit under the selected row on tablet);
          aria-owns gives assistive tech a clean tablist. */}
      <div role="tablist" aria-label="The five models" aria-owns={models.map((m) => `tab-${m.id}`).join(" ")} />
      <div
        ref={track}
        onScroll={onTrackScroll}
        className="no-scrollbar -mx-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-4 pt-2 md:mx-0 md:grid md:grid-cols-2 md:gap-5 md:overflow-visible md:px-0 md:pb-0 lg:grid-cols-5 lg:items-end"
      >
        {models.map((m, i) => (
            <ModelCard
              key={m.id}
              ref={(el) => { tabs.current[i] = el; }}
              model={m}
              index={i}
              selected={selected === m.id}
              focusable={i === focusIdx}
              controls={`${PANEL_DESKTOP} ${PANEL_MOBILE}`}
              onSelect={() => (selected === m.id ? setSelected(null) : select(m.id, false))}
              onKeyDown={(e) => onKeyDown(e, i)}
            />
        ))}
        <ModelDetailPanel
          id={PANEL_DESKTOP}
          model={shown}
          open={Boolean(selected)}
          onClose={() => { setSelected(null); tabs.current[focusIdx]?.focus(); }}
          className="hidden md:col-span-2 md:grid md:[order:var(--po)] lg:col-span-5 lg:order-[99]"
        />
      </div>
      <style>{`#${PANEL_DESKTOP}{--po:${tabletPanelOrder(selectedIdx)}}` + models.map((m, i) => `[data-card="${m.id}"]{order:${i * 2}}`).join("")}</style>

      {/* Mobile carousel controls */}
      <div className="mt-4 flex items-center justify-between md:hidden">
        <button type="button" aria-label="Previous model" disabled={slide === 0} onClick={() => scrollCardIntoTrack(Math.max(0, slide - 1))} className="inline-flex h-11 w-11 items-center justify-center rounded-[4px] border border-line-light text-burgundy disabled:opacity-40">
          <ChevronLeft aria-hidden className="h-5 w-5" />
        </button>
        <div className="flex">
          {models.map((m, i) => (
            <button key={m.id} type="button" aria-label={`Show ${m.name}`} aria-current={slide === i ? "true" : undefined} onClick={() => scrollCardIntoTrack(i)} className="inline-flex h-11 w-7 items-center justify-center">
              <span className={cn("block h-2 rounded-full transition-all", slide === i ? "w-5 bg-burgundy" : "w-2 bg-burgundy/30")} />
            </button>
          ))}
        </div>
        <button type="button" aria-label="Next model" disabled={slide === models.length - 1} onClick={() => scrollCardIntoTrack(Math.min(models.length - 1, slide + 1))} className="inline-flex h-11 w-11 items-center justify-center rounded-[4px] border border-line-light text-burgundy disabled:opacity-40">
          <ChevronRight aria-hidden className="h-5 w-5" />
        </button>
      </div>
      <ModelDetailPanel id={PANEL_MOBILE} model={shown} open={Boolean(selected)} onClose={() => setSelected(null)} className="md:hidden" />
    </div>
  );
}
