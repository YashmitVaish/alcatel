"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getModel, formatINR, type ModelId } from "@/config/models";
import { imageSlots } from "@/config/content";
import { useSiteUI } from "@/components/layout/SiteUI";
import { useI18n } from "@/i18n/I18nProvider";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { AudienceAScene, AudienceBScene } from "@/components/ui/Illustrations";
import { scrollToSection } from "@/lib/scroll";
import { cn } from "@/lib/cn";
import type { Q1 } from "@/lib/finder";

interface PanelProps {
  variant: "a" | "b";
  numeral: string;
  title: string;
  quote: string;
  copy: string;
  journey: string[];
  models: ModelId[];
  preset: Q1;
}

export function AudiencePanel({ variant, numeral, title, quote, copy, journey, models: ids, preset }: PanelProps) {
  const { t } = useI18n();
  const { requestFinder } = useSiteUI();
  const dark = variant === "b";
  const headingId = `audience-${variant}-title`;
  return (
    <article aria-labelledby={headingId} className={cn("relative flex min-h-[80vh] items-center overflow-hidden py-20 lg:py-28", dark ? "on-dark bg-hero grain grain-dark text-beige" : "grain bg-beige text-charcoal")}>
      {!dark ? <div aria-hidden className="absolute inset-y-0 right-0 hidden w-[42%] bg-blush lg:block" /> : null}
      <div className="container-x relative grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <Reveal className={cn("lg:col-span-5", dark ? "lg:order-1" : "lg:order-2 lg:col-start-8")}>
          <div className="mx-auto max-w-md">{dark ? <AudienceBScene slot={imageSlots.audienceB} /> : <AudienceAScene slot={imageSlots.audienceA} />}</div>
        </Reveal>
        <Reveal delay={100} className={cn("lg:col-span-6", dark ? "lg:order-2 lg:col-start-7" : "lg:order-1")}>
          <p className={cn("font-display text-xl italic", dark ? "text-gold" : "text-burgundy")}>
            <span className="numeral text-4xl">{numeral.slice(0, 2)}</span> {numeral.slice(2)}
          </p>
          <h3 id={headingId} className={cn("type-h2 mt-4", dark ? "text-beige" : "text-burgundy")}>{title}</h3>
          <p className={cn("mt-6 font-display text-2xl italic leading-snug lg:text-3xl", dark ? "text-gold" : "text-burgundy")}>“{quote}”</p>
          <p className={cn("mt-6 max-w-xl text-lg", dark ? "text-beige/90" : "text-charcoal")}>{copy}</p>

          <ol className="mt-10 flex flex-col gap-0 sm:flex-row sm:items-start" aria-label="The journey">
            {journey.map((step, i) => (
              <li key={step} className="relative flex items-center gap-3 pb-5 sm:flex-1 sm:flex-col sm:items-start sm:pb-0">
                <span aria-hidden className={cn("absolute left-[5px] top-3 h-full w-px bg-gold sm:left-3 sm:top-[5px] sm:h-px sm:w-full", i === journey.length - 1 && "hidden")} />
                <span aria-hidden className={cn("relative z-[1] h-[11px] w-[11px] shrink-0 rounded-full border-2 border-gold", i === journey.length - 1 ? "bg-gold" : dark ? "bg-burgundy" : "bg-beige")} />
                <span className="text-sm font-bold sm:mt-3 sm:pr-3">{step}</span>
              </li>
            ))}
          </ol>

          <ul className="mt-10 flex flex-wrap gap-3" aria-label="Models for this journey">
            {ids.map((id) => {
              const m = getModel(id)!;
              return (
                <li key={id}>
                  <Link href={`/models/${id}/`} className={cn("inline-flex min-h-[44px] items-center gap-2 rounded-[4px] border px-4 py-2 text-sm font-semibold transition-colors", dark ? "border-line-dark hover:bg-white/10" : "border-line-light bg-cream hover:bg-white")}>
                    <span className="font-display text-base font-semibold">{m.name}</span>
                    <span aria-hidden className="text-gold">·</span>
                    <span>{t("common.startingAt")} {formatINR(m.startingAt)}</span>
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
            <Button variant={dark ? "primaryOnDark" : "primary"} onClick={() => requestFinder(preset)}>{t("cta.find")}</Button>
            {dark ? (
              <button type="button" className="text-link" onClick={() => scrollToSection("nxtpaper")}>Explore NXTPAPER <ArrowRight aria-hidden className="h-4 w-4" /></button>
            ) : (
              <Link href="/support/#getting-started" className="text-link">Getting started guide <ArrowRight aria-hidden className="h-4 w-4" /></Link>
            )}
          </div>
        </Reveal>
      </div>
    </article>
  );
}

export function AudienceJourneys() {
  return (
    <section id="journeys" aria-labelledby="journeys-title">
      <div className="bg-beige pt-[clamp(80px,10vw,160px)]">
        <div className="container-x">
          <p className="eyebrow text-burgundy">Chapter 04 — Your journey</p>
          <h2 id="journeys-title" tabIndex={-1} className="type-h2 mt-4 max-w-3xl text-burgundy">Different journeys. <em className="italic">One ambition.</em></h2>
        </div>
      </div>
      <AudiencePanel
        variant="a"
        numeral="01 — The first chapter"
        title="First-time smartphone users"
        quote="A confident beginning to a more connected world."
        copy="Your first smartphone is the start of something new — staying connected, discovering, learning, finding what's next. Model 1 and Model 2 are made to make that first step simple, from a global brand whose phones are made in India, with service support across the country."
        journey={["First smartphone", "Connectivity", "Discovery", "New possibilities"]}
        models={["model-1", "model-2"]}
        preset="first"
      />
      <AudiencePanel
        variant="b"
        numeral="02 — The next chapter"
        title="Early-stage professionals"
        quote="A dependable companion for the journey ahead."
        copy="Your first years at work are about building independence and taking on new responsibility. Model 3, Model 4 and Model 5 are made for that stage: dependable phones at prices that suit an early career."
        journey={["Everyday progress", "Responsibilities", "Independence"]}
        models={["model-3", "model-4", "model-5"]}
        preset="upgrade"
      />
    </section>
  );
}
