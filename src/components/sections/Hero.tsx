"use client";

import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { models, formatINR } from "@/config/models";
import { site } from "@/config/site";
import { useI18n } from "@/i18n/I18nProvider";
import { Button } from "@/components/ui/Button";
import { PhoneRender } from "@/components/phone/PhoneRender";
import { scrollToSection } from "@/lib/scroll";
import { trackEvent } from "@/lib/track";

// Staggered baseline: Model 1 lowest, Model 5 highest and in front.
const DESK_Y = [176, 132, 88, 44, 0];
const MOB_Y = [34, 14, 0, 14, 34];
const MOB_ROT = [-14, -7, 0, 7, 14];

export function Hero() {
  const { t } = useI18n();
  const eyebrow = site.launchPhase === "live" ? t("hero.eyebrow.live") : t("hero.eyebrow.pre");

  return (
    <section id="hero" aria-labelledby="hero-title" className="on-dark bg-hero grain grain-dark relative overflow-hidden text-beige">
      {/* turning-page motif */}
      <div aria-hidden className="pointer-events-none absolute -right-[40vw] -top-[30vw] h-[110vw] w-[110vw] rounded-full border border-gold/40 lg:-right-[18vw] lg:-top-[22vw] lg:h-[70vw] lg:w-[70vw]" />
      <div aria-hidden className="pointer-events-none absolute -right-[36vw] -top-[26vw] h-[102vw] w-[102vw] rounded-full border border-gold/15 lg:-right-[15vw] lg:-top-[19vw] lg:h-[64vw] lg:w-[64vw]" />
      <p aria-hidden className="pointer-events-none absolute bottom-[8%] right-[-2vw] select-none whitespace-nowrap font-display text-[28vw] italic leading-none text-gold opacity-[0.04] lg:text-[22vw]">
        01–05
      </p>

      <div className="container-x relative grid min-h-[calc(100svh-var(--header-h))] grid-cols-1 items-center gap-6 pt-12 lg:grid-cols-12 lg:gap-8 lg:pt-0">
        <div className="relative z-10 lg:col-span-5 lg:py-24">
          <p className="eyebrow anim-rise text-gold">{eyebrow}</p>
          <h1 id="hero-title" className="h-hero anim-rise mt-6 text-beige" style={{ ["--d" as string]: "80ms" }}>
            {t("hero.h1a")} <em className="font-display italic text-gold">{t("hero.h1b")}</em>
          </h1>
          <p className="anim-rise mt-7 max-w-md text-lg text-beige/90" style={{ ["--d" as string]: "160ms" }}>{t("hero.body")}</p>
          <div className="anim-rise mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap" style={{ ["--d" as string]: "240ms" }}>
            <Button variant="primaryOnDark" className="w-full whitespace-nowrap sm:w-auto" onClick={() => { trackEvent("cta_click", { cta: "explore", location: "hero" }); scrollToSection("series"); }}>
              {t("cta.explore")}
            </Button>
            <Button variant="secondaryOnDark" className="w-full whitespace-nowrap sm:w-auto" onClick={() => { trackEvent("cta_click", { cta: "finder", location: "hero" }); scrollToSection("find-your-phone", "[data-finder-heading]"); }}>
              {t("cta.find")}
            </Button>
          </div>
          <p className="anim-rise mt-8 text-sm font-semibold tracking-wide text-beige/85" style={{ ["--d" as string]: "320ms" }}>
            {t("hero.trust")}
          </p>
          {site.launchEvent?.livestreamUrl ? (
            <a href={site.launchEvent.livestreamUrl} target="_blank" rel="noopener noreferrer" className="text-link mt-2">
              {t("hero.watch")} <ChevronRight aria-hidden className="h-4 w-4" />
            </a>
          ) : null}
        </div>

        <div className="relative lg:col-span-7 lg:self-end">
          <p className="absolute right-0 top-0 hidden text-[11px] tracking-wide text-beige/70 lg:block">{t("hero.caption")}</p>
          <ul aria-label="The five phones in the series" className="relative -mb-[14%] flex items-end justify-center pl-[6%] pr-[2%] lg:-mb-[7%] lg:pl-[10%] lg:pt-24">
            {models.map((m, i) => (
              <li
                key={m.id}
                className="relative w-[30%] shrink-0 origin-bottom [transform:translateY(var(--ym))_rotate(var(--rot))] lg:w-[33%] lg:[transform:translateY(var(--yd))]"
                style={{ marginLeft: i === 0 ? 0 : "-13%", zIndex: i + 1, ["--ym" as string]: `${MOB_Y[i]}px`, ["--rot" as string]: `${MOB_ROT[i]}deg`, ["--yd" as string]: `${DESK_Y[i]}px` }}
              >
                <div className="anim-rise" style={{ ["--d" as string]: `${200 + i * 120}ms` }}>
                  <Link
                    href={`/models/${m.id}/`}
                    className="group relative block rounded-[36px] transition-transform duration-500 ease-out hover:-translate-y-3 focus-visible:-translate-y-3 focus-visible:outline-beige"
                    onClick={() => trackEvent("model_select", { model: m.id, location: "hero" })}
                  >
                    <span className="sr-only">{m.name} · {t("common.startingAt")} {formatINR(m.startingAt)}</span>
                    <PhoneRender model={m.id} rim={m.nxtpaper} decorative priority shadow={false} className="drop-shadow-[0_20px_40px_rgba(41,36,38,0.10)]" />
                    <span
                      aria-hidden
                      className="pointer-events-none absolute -top-11 left-1/2 hidden -translate-x-1/2 whitespace-nowrap rounded-[4px] bg-cream px-3 py-1.5 text-xs font-bold text-burgundy opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100 lg:block"
                    >
                      {m.name} · {t("common.startingAt")} {formatINR(m.startingAt)}
                    </span>
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <button
        type="button"
        onClick={() => scrollToSection("story")}
        className="motion-only absolute bottom-6 left-1/2 z-20 hidden -translate-x-1/2 flex-col items-center gap-2 lg:left-[max(48px,calc((100vw-1280px)/2+48px))] lg:translate-x-0 text-[11px] font-bold uppercase tracking-[0.14em] text-beige/80 hover:text-beige lg:flex"
      >
        <span className="relative block h-12 w-px bg-beige/30">
          <span className="absolute -left-[2px] top-0 h-[5px] w-[5px] rounded-full bg-gold [animation:scroll-dot_2s_ease-in-out_infinite]" />
        </span>
        {t("hero.scroll")}
      </button>
    </section>
  );
}
