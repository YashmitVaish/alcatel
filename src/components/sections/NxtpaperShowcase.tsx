"use client";

import { imageSlots } from "@/config/content";
import { useI18n } from "@/i18n/I18nProvider";
import { ButtonLink } from "@/components/ui/Button";
import { AmazonButton } from "@/components/ui/AmazonButton";
import { Reveal } from "@/components/ui/Reveal";
import { VignetteScene } from "@/components/ui/Illustrations";
import { SurfaceLens } from "./SurfaceLens";

const NOTES = [
  { n: "01", title: "Paper-like matte finish", body: "A display surface designed to feel calm and natural." },
  { n: "02", title: "Built for eye comfort", body: "The reason NXTPAPER exists." },
  { n: "03", title: "Only in Model 5", body: "The top of the series." },
];
const VIGNETTES = [
  { kind: "reads" as const, caption: "Long reads", slot: imageSlots.nxtpaperLongReads },
  { kind: "notes" as const, caption: "Notes on the move", slot: imageSlots.nxtpaperNotes },
  { kind: "evening" as const, caption: "Evening scrolling", slot: imageSlots.nxtpaperEvening },
];

/** Section 6. With `compact`, renders only the showcase block (used on the Model 5 page). */
export function NxtpaperShowcase({ compact = false }: { compact?: boolean }) {
  const { t } = useI18n();
  const H = compact ? "h3" : "h2";
  return (
    <section id={compact ? "nxtpaper-showcase" : "nxtpaper"} aria-labelledby="nxtpaper-title" className="on-dark bg-hero grain grain-dark section-y overflow-hidden text-beige">
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <p className="eyebrow text-gold">Chapter 05 — NXTPAPER · Model 5 only</p>
            <H id="nxtpaper-title" tabIndex={-1} className="mt-4 font-display text-[clamp(3rem,9vw,6rem)] leading-[0.9] text-beige">NXTPAPER.</H>
            <p className="mt-6 font-display text-[clamp(1.5rem,2.6vw,2.25rem)] italic leading-snug text-gold">A paper-like matte display, built for eye comfort.</p>
            <p className="mt-6 max-w-xl text-lg text-beige/90">
              NXTPAPER is Alcatel&apos;s patented paper-like matte display built for eye comfort. It is available exclusively in Model 5, the top of the series. Models 1–4 use a standard display.
            </p>
          </div>
          <Reveal className="lg:col-span-6">
            {/* paper panel overlapping the burgundy */}
            <div className="grain relative rounded-[6px] border border-gold bg-beige px-6 pb-8 pt-10 text-charcoal sm:px-12 lg:-mr-12 lg:px-16">
              <div aria-hidden className="pointer-events-none absolute inset-3 rounded-[4px] border border-gold/50" />
              <div className="mx-auto max-w-[260px]">
                <SurfaceLens />
              </div>
            </div>
          </Reveal>
        </div>

        <div className="mt-20 grid gap-10 md:grid-cols-3 lg:mt-28">
          {NOTES.map((n, i) => (
            <Reveal key={n.n} delay={i * 100} className="border-t border-gold pt-6">
              <p className="numeral text-3xl">{n.n}</p>
              <p className="mt-3 font-display text-2xl text-beige">{n.title}</p>
              <p className="mt-2 text-beige/85">{n.body}</p>
            </Reveal>
          ))}
        </div>

        {!compact ? (
          <ul className="mt-20 grid gap-5 sm:grid-cols-3 lg:mt-24" aria-label="Moments with Model 5">
            {VIGNETTES.map((v, i) => (
              <Reveal as="li" key={v.kind} delay={i * 100}>
                <figure>
                  <div className="overflow-hidden rounded-[6px] border border-line-dark"><VignetteScene kind={v.kind} slot={v.slot} /></div>
                  <figcaption className="mt-3 text-sm font-semibold text-beige">{v.caption}</figcaption>
                </figure>
              </Reveal>
            ))}
          </ul>
        ) : null}

        <div className="mt-16 flex flex-col items-start gap-3 sm:flex-row sm:items-center">
          {!compact ? <ButtonLink href="/models/model-5/" variant="primaryOnDark">{t("cta.exploreModel", { model: "Model 5" })}</ButtonLink> : null}
          <AmazonButton model="model-5" location="nxtpaper" />
        </div>
        <p className="mt-4 text-sm text-beige/85">{t("common.startingAt")} ₹18,000 · {t("common.tentative")}.</p>
      </div>
    </section>
  );
}
