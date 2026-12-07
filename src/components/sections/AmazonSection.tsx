"use client";

import { ArrowUpRight, Store } from "lucide-react";
import { models, formatINR } from "@/config/models";
import { offers } from "@/config/site";
import { useI18n } from "@/i18n/I18nProvider";
import { useSiteUI } from "@/components/layout/SiteUI";
import { AmazonButton } from "@/components/ui/AmazonButton";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { PhoneRender } from "@/components/phone/PhoneRender";
import { resolveBrandStoreUrl } from "@/lib/amazon";
import { buttonClass } from "@/components/ui/Button";
import { scrollToSection } from "@/lib/scroll";

export function OfferCard() {
  const fields: [string, string][] = [
    ["Offer period", offers.offerPeriod],
    ["Eligible banks", offers.eligibleBanks],
    ["Effective price", offers.effectivePrice],
    ["Terms & conditions", offers.terms],
  ];
  return (
    <div className="rounded-[6px] border border-line-light bg-beige p-6 text-charcoal sm:p-8">
      <h3 className="type-h3 text-burgundy">Launch offers</h3>
      <dl className="mt-6 grid gap-4 sm:grid-cols-2">
        {fields.map(([k, v]) => (
          <div key={k} className="rounded-[4px] border border-line-light bg-cream p-4">
            <dt className="text-xs font-bold uppercase tracking-[0.12em] text-charcoal-muted">{k}</dt>
            <dd className="mt-1 font-semibold">{v || "To be announced"}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-5 text-sm text-charcoal-muted">
        Offer details, eligible banks, effective prices and terms will appear here once confirmed. Prices are always shown as &lsquo;Starting at ₹X&rsquo;.
      </p>
    </div>
  );
}

export function AmazonSection() {
  const { t } = useI18n();
  const { openAmazonDialog } = useSiteUI();
  const brand = resolveBrandStoreUrl();
  const steps = [
    { n: "01", title: "Discover", body: "Explore the series." },
    { n: "02", title: "Choose your model", body: "Use the Phone Finder." },
    { n: "03", title: "Order on Amazon", body: "The only online store for the series." },
  ];
  return (
    <section id="amazon" aria-labelledby="amazon-title" className="on-dark bg-hero grain grain-dark section-y text-beige">
      <div className="container-x">
        <SectionHeading dark id="amazon-title" eyebrow="Chapter 09 — Get yours" title="Discover here. Order on Amazon." sub="This site helps you explore the series. When you're ready, orders are placed on Amazon — the only online store for the next Alcatel series." />

        <ol className="mt-14 grid gap-8 border-y border-line-dark py-10 sm:grid-cols-3">
          {steps.map((s) => (
            <li key={s.n}>
              <span className="numeral text-4xl">{s.n}</span>
              <p className="mt-2 font-display text-2xl text-beige">{s.title}</p>
              <p className="text-beige/85">{s.body}</p>
            </li>
          ))}
        </ol>

        <ul className="mt-14 grid gap-4" aria-label="Order a model">
          {models.map((m, i) => (
            <Reveal as="li" key={m.id} delay={i * 60} className="flex flex-col gap-4 rounded-[6px] bg-beige p-5 text-charcoal sm:flex-row sm:items-center sm:gap-6">
              <div className="flex items-center gap-5 sm:flex-1">
                <div className="w-12 shrink-0"><PhoneRender model={m.id} decorative shadow={false} /></div>
                <div className="min-w-0">
                  <p className="flex flex-wrap items-center gap-2 font-display text-2xl font-semibold text-burgundy">
                    {m.name}
                    {m.nxtpaper ? <span className="rounded-[4px] bg-burgundy px-2 py-0.5 font-sans text-[11px] font-bold tracking-[0.12em] text-gold">NXTPAPER</span> : null}
                  </p>
                  <p className="text-charcoal-muted">{m.tier}</p>
                </div>
              </div>
              <p className="sm:w-48">
                <span className="block text-[12px] font-bold uppercase tracking-[0.12em] text-charcoal-muted">{t("common.startingAt")}</span>
                <span className="price text-2xl text-burgundy">{formatINR(m.startingAt)}</span>
              </p>
              <AmazonButton model={m.id} size="sm" location="amazon-section" className="whitespace-nowrap sm:w-auto" />
            </Reveal>
          ))}
        </ul>

        <div className="mt-10 grid gap-5 lg:grid-cols-[3fr_2fr]">
          <OfferCard />
          <div className="flex flex-col justify-between rounded-[6px] border border-line-light bg-beige p-6 text-charcoal sm:p-8">
            <div>
              <Store aria-hidden className="h-6 w-6 text-burgundy" />
              <h3 className="type-h3 mt-4 text-burgundy">Visit the Alcatel Brand Store on Amazon</h3>
              <p className="mt-3 text-charcoal-muted">See the whole series in one place.</p>
            </div>
            {brand ? (
              <a href={brand} target="_blank" rel="noopener noreferrer" className={buttonClass("amazon", "md", "mt-6 self-start")}>
                Visit the Brand Store <ArrowUpRight aria-hidden className="h-4 w-4 text-gold" /><span className="sr-only"> (opens Amazon in a new tab)</span>
              </a>
            ) : (
              <button type="button" aria-haspopup="dialog" onClick={openAmazonDialog} className={buttonClass("amazon", "md", "mt-6 self-start")}>
                Visit the Brand Store <ArrowUpRight aria-hidden className="h-4 w-4 text-gold" />
              </button>
            )}
          </div>
        </div>
        <p className="mt-8 text-beige/90">Also available through selected retail partners. Details at launch.</p>
      </div>
    </section>
  );
}

export function FinalCta() {
  const { t } = useI18n();
  const { requestFinder } = useSiteUI();
  return (
    <section aria-labelledby="final-title" className="on-dark section-y relative overflow-hidden bg-burgundy text-center text-beige">
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-1/2 h-[120vw] w-[120vw] -translate-x-1/2 -translate-y-1/2 rounded-full border border-gold/25 lg:h-[60vw] lg:w-[60vw]" />
      <div className="container-x relative">
        <h2 id="final-title" className="h-hero text-beige">Ready for <em className="italic text-gold">what&apos;s next.</em></h2>
        <p className="mx-auto mt-8 max-w-xl font-display text-2xl italic text-beige/90">Every new chapter deserves a dependable beginning.</p>
        <div className="mt-12 flex flex-col justify-center gap-3 sm:flex-row">
          <button type="button" onClick={() => scrollToSection("series")} className={buttonClass("primaryOnDark")}>{t("cta.explore")}</button>
          <button type="button" className={buttonClass("secondaryOnDark")} onClick={() => requestFinder()}>{t("cta.find")}</button>
          <AmazonButton location="final-cta" />
        </div>
      </div>
    </section>
  );
}
