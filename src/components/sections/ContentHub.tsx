"use client";

import * as Tabs from "@radix-ui/react-tabs";
import { Play } from "lucide-react";
import { useMemo, useState } from "react";
import { contentTiles, type ContentCategory, type ContentTile as Tile } from "@/config/content";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { DisclosureBadge } from "@/components/ui/DisclosureBadge";
import { PosterArt } from "@/components/ui/Illustrations";
import { cn } from "@/lib/cn";
import { VideoDialog } from "./VideoDialog";

const FILTERS: { v: "all" | ContentCategory; label: string; lang?: string }[] = [
  { v: "all", label: "All" },
  { v: "first", label: "First smartphone" },
  { v: "work", label: "Work life" },
  { v: "tutorials", label: "Tutorials" },
  { v: "hindi", label: "हिन्दी", lang: "hi" },
];

export function ContentTile({ tile, index, large }: { tile: Tile; index: number; large?: boolean }) {
  const [open, setOpen] = useState(false);
  const dark = tile.tone === "burgundy" || tile.tone === "charcoal";
  const playable = Boolean(tile.videoUrl);
  const inner = (
    <>
      {tile.poster ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={tile.poster} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
      ) : (
        <PosterArt tone={tile.tone} seed={index + 1} />
      )}
      <span aria-hidden className={cn("absolute inset-x-0 bottom-0 h-2/3", dark ? "bg-gradient-to-t from-charcoal/80 to-transparent" : "bg-gradient-to-t from-cream/95 via-cream/70 to-transparent")} />
      {tile.creator ? <DisclosureBadge className="absolute right-4 top-4 z-[1]" /> : null}
      <span className="relative z-[1] flex h-full flex-col justify-end p-5 text-left sm:p-6">
        <span className={cn("eyebrow", dark ? "text-gold" : "text-burgundy")}>{tile.type}</span>
        <span className={cn("mt-2 block font-display leading-tight", large ? "text-[clamp(1.6rem,3vw,2.5rem)]" : "text-xl", dark ? "text-white" : "text-charcoal")}>{tile.title}</span>
        <span className="mt-3 flex flex-wrap items-center gap-2">
          {playable ? (
            <span className={cn("inline-flex items-center gap-1.5 rounded-[4px] px-2 py-1 text-xs font-bold", dark ? "bg-beige text-burgundy" : "bg-burgundy text-white")}><Play aria-hidden className="type-h3 w-3" /> Watch</span>
          ) : (
            <span className={cn("rounded-[4px] border px-2 py-1 text-xs font-bold", dark ? "border-beige/60 text-beige" : "border-burgundy/40 text-burgundy")}>Coming at launch</span>
          )}
          {tile.sample ? <span className={cn("text-[11px]", dark ? "text-beige/85" : "text-charcoal-muted")}>Sample content</span> : null}
        </span>
      </span>
    </>
  );
  const cls = cn("relative block h-full min-h-[240px] overflow-hidden rounded-[6px] border border-line-light", large && "min-h-[360px] lg:min-h-[480px]");
  if (!playable) return <div className={cls}>{inner}</div>;
  return (
    <>
      <button type="button" aria-haspopup="dialog" onClick={() => setOpen(true)} className={cn(cls, "w-full transition-transform duration-300 hover:-translate-y-1")}>
        {inner}
      </button>
      <VideoDialog open={open} onOpenChange={setOpen} title={tile.title} url={tile.videoUrl} />
    </>
  );
}

export function ContentHub() {
  const [filter, setFilter] = useState<string>("all");
  const tiles = useMemo(() => (filter === "all" ? contentTiles : contentTiles.filter((t) => t.categories.includes(filter as ContentCategory))), [filter]);
  return (
    <section id="stories" aria-labelledby="stories-title" className="section-y grain bg-beige">
      <div className="container-x">
        <SectionHeading id="stories-title" eyebrow="Chapter 07 — The Next Chapter Project" title="Stories for every first step." sub="Films, guides and creator stories — in the languages you speak." />
        <Tabs.Root value={filter} onValueChange={setFilter} className="mt-12">
          <Tabs.List aria-label="Filter stories" className="no-scrollbar -mx-6 flex gap-2 overflow-x-auto px-6 sm:mx-0 sm:flex-wrap sm:px-0">
            {FILTERS.map((f) => (
              <Tabs.Trigger
                key={f.v}
                value={f.v}
                lang={f.lang}
                className="min-h-[44px] shrink-0 rounded-[4px] border border-line-light px-4 text-sm font-bold text-charcoal transition-colors hover:border-burgundy data-[state=active]:border-burgundy data-[state=active]:bg-burgundy data-[state=active]:text-white"
              >
                {f.label}
              </Tabs.Trigger>
            ))}
          </Tabs.List>
          {FILTERS.map((f) => (
            <Tabs.Content key={f.v} value={f.v} className="anim-fade mt-8 focus-visible:outline-offset-4">
              {f.v === filter ? (
                tiles.length ? (
                  <ul className="grid grid-cols-1 gap-5 md:grid-cols-12">
                    {tiles.map((tile, i) => {
                      const large = i === 0 && tile.id === "launch-film";
                      return (
                        <li key={tile.id} className={large ? "md:col-span-12 lg:col-span-7 lg:row-span-2" : tiles[0].id === "launch-film" && i <= 2 ? "md:col-span-6 lg:col-span-5" : "md:col-span-6 lg:col-span-4"}>
                          <ContentTile tile={tile} index={i} large={large} />
                        </li>
                      );
                    })}
                  </ul>
                ) : (
                  <p className="rounded-[6px] border border-dashed border-line-light p-10 text-center font-display text-2xl italic text-burgundy">More stories are on the way</p>
                )
              ) : null}
            </Tabs.Content>
          ))}
        </Tabs.Root>
      </div>
    </section>
  );
}
