"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { models, getModel, formatINR, bandText, displayLine, SPECS_LINE, STANDARD_DISPLAY_LINE, type ModelId } from "@/config/models";
import { useI18n } from "@/i18n/I18nProvider";
import { AmazonButton } from "@/components/ui/AmazonButton";
import { PhoneRender } from "@/components/phone/PhoneRender";
import { NxtpaperShowcase } from "@/components/sections/NxtpaperShowcase";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { cn } from "@/lib/cn";

export default function ModelDetail({ id }: { id: ModelId }) {
  const { t } = useI18n();
  const m = getModel(id)!;
  const i = models.findIndex((x) => x.id === id);
  const prev = models[(i - 1 + models.length) % models.length];
  const next = models[(i + 1) % models.length];
  const dark = m.nxtpaper;

  return (
    <>
      <section aria-labelledby="model-title" className={cn("relative overflow-hidden", dark ? "on-dark bg-hero grain grain-dark text-beige" : i % 2 ? "grain bg-cream" : "grain bg-blush")}>
        <div className="container-x grid items-center gap-10 pb-0 pt-12 lg:grid-cols-12 lg:pt-20">
          <div className="lg:col-span-6 lg:pb-24">
            <nav aria-label="Breadcrumb" className="text-sm">
              <Link href="/#series" className={cn("inline-flex min-h-[44px] items-center gap-2 font-semibold underline underline-offset-4", dark ? "text-beige" : "text-burgundy")}>
                <ArrowLeft aria-hidden className="h-4 w-4" /> {t("nav.series")}
              </Link>
            </nav>
            <p className={cn("eyebrow mt-6", dark ? "text-gold" : "text-burgundy")}>0{m.n} — {m.tier}</p>
            <h1 id="model-title" className={cn("h-hero mt-4", dark ? "text-beige" : "text-burgundy")}>{m.name}</h1>
            <p className={cn("mt-4 font-display text-2xl italic", dark ? "text-gold" : "text-burgundy")}>{m.tagline}</p>
            <p className={cn("mt-8 text-[12px] font-bold uppercase tracking-[0.12em]", dark ? "text-beige" : "text-charcoal-muted")}>{t("common.startingAt")}</p>
            <p className={cn("price text-5xl", dark ? "text-beige" : "text-burgundy")}>{formatINR(m.startingAt)}</p>
            <p className={cn("mt-1 text-sm", dark ? "text-beige/85" : "text-charcoal-muted")}>Expected range {bandText(m)} · {t("common.tentative")}</p>
            <p className="mt-8 max-w-lg text-lg">{m.positioning}</p>
            <p className={cn("mt-3 max-w-lg", dark ? "text-beige/85" : "text-charcoal-muted")}>Designed with {m.audience} in mind.</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <AmazonButton model={m.id} location="model-page" />
              <Link href="/#find-your-phone" className="text-link">Not sure it&apos;s the one? Find your phone <ArrowRight aria-hidden className="h-4 w-4" /></Link>
            </div>
          </div>
          <div className="relative lg:col-span-6 lg:self-end">
            <div className="mx-auto -mb-[18%] w-[64%] max-w-[380px]">
              <PhoneRender model={m.id} rim={dark} priority />
            </div>
            <p className={cn("absolute right-0 top-0 text-[11px] tracking-wide", dark ? "text-beige/75" : "text-charcoal-muted")}>Conceptual illustration</p>
          </div>
        </div>
      </section>

      <section aria-labelledby="family-title" className="section-y grain bg-beige">
        <div className="container-x">
          <h2 id="family-title" className="type-h2 text-burgundy">Where it sits in the family</h2>
          <ol className="mt-10 grid grid-cols-5 items-end gap-2 sm:gap-4">
            {models.map((x, k) => {
              const current = x.id === m.id;
              return (
                <li key={x.id}>
                  <Link
                    href={`/models/${x.id}/`}
                    aria-current={current ? "page" : undefined}
                    className={cn("flex flex-col items-center rounded-[6px] border px-1 pb-3 pt-4 text-center transition-colors sm:px-3", current ? (x.nxtpaper ? "on-dark border-gold bg-burgundy text-white" : "border-burgundy bg-blush") : "border-line-light bg-cream hover:bg-white")}
                    style={{ minHeight: 120 + k * 18 }}
                  >
                    <span className={cn("numeral text-lg", !current && "text-burgundy")}>0{x.n}</span>
                    <span className="mt-auto font-display text-sm font-semibold sm:text-lg">{x.name}</span>
                    <span className={cn("hidden text-xs sm:block", current && x.nxtpaper ? "text-beige" : "text-charcoal-muted")}>{formatINR(x.startingAt)}</span>
                  </Link>
                </li>
              );
            })}
          </ol>
          <div className="mt-6 flex justify-between gap-3">
            <Link href={`/models/${prev.id}/`} className="text-link"><ArrowLeft aria-hidden className="h-4 w-4" /> Previous: {prev.name}</Link>
            <Link href={`/models/${next.id}/`} className="text-link">Next: {next.name} <ArrowRight aria-hidden className="h-4 w-4" /></Link>
          </div>

          <div className="mt-20 grid gap-10 lg:grid-cols-12">
            <h2 className="type-h2 text-burgundy lg:col-span-5">What we can share today</h2>
            <div className="lg:col-span-7">
              <dl className="divide-y divide-line-light rounded-[6px] border border-line-light bg-cream">
                {[
                  ["Price band", `${bandText(m)} (tentative)`],
                  ["Starting at", formatINR(m.startingAt)],
                  ["Positioning", m.tier],
                  ["Its role in the series", m.role],
                  ["Display", m.nxtpaper ? displayLine(m) : `Standard display. ${STANDARD_DISPLAY_LINE}`],
                ].map(([k, v]) => (
                  <div key={k} className="grid gap-1 p-5 sm:grid-cols-[180px_1fr] sm:gap-6">
                    <dt className="font-bold">{k}</dt>
                    <dd className="text-charcoal-muted">{v}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-5 text-charcoal-muted">{SPECS_LINE}</p>
              <div className="mt-6"><AmazonButton model={m.id} location="model-page-facts" /></div>
            </div>
          </div>
        </div>
      </section>

      {m.nxtpaper ? <NxtpaperShowcase compact /> : null}

      <section aria-labelledby="model-faq-title" className="section-y bg-cream">
        <div className="container-x grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 id="model-faq-title" className="type-h2 text-burgundy">Questions, answered</h2>
            <Link href="/support/" className="text-link mt-6">Open the full support page <ArrowRight aria-hidden className="h-4 w-4" /></Link>
          </div>
          <div className="lg:col-span-7"><FaqAccordion limit={6} /></div>
        </div>
      </section>
    </>
  );
}
