"use client";

import { SupportGuide } from "@/components/sections/SupportGuide";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { InfoCards } from "@/components/sections/SupportSection";
import { ServiceCentreLookup } from "@/components/sections/ServiceCentreLookup";
import { TrustStats } from "@/components/sections/MadeInIndia";
import { useI18n } from "@/i18n/I18nProvider";

export default function Support() {
  const { t } = useI18n();
  return (
    <>
      <section aria-labelledby="support-page-title" className="grain bg-beige py-20 lg:py-28">
        <div className="container-x max-w-4xl">
          <p className="eyebrow text-burgundy">We&apos;re with you</p>
          <h1 id="support-page-title" className="h-hero mt-4 text-burgundy">Support</h1>
          <p className="mt-6 max-w-2xl font-display text-2xl italic text-burgundy">Every new chapter deserves a dependable beginning.</p>
          <p className="mt-4 max-w-2xl text-lg text-charcoal-muted">Guides, answers and support for your first days with a new phone.</p>
        </div>
      </section>
      <section aria-label="Getting started" className="section-y bg-cream">
        <div className="container-x max-w-4xl"><SupportGuide headingLevel="h2" /></div>
      </section>
      <section id="faq" aria-labelledby="faq-title" className="section-y bg-beige">
        <div className="container-x max-w-4xl">
          <h2 id="faq-title" className="type-h2 text-burgundy">{t("footer.faq")}</h2>
          <div className="mt-10"><FaqAccordion /></div>
        </div>
      </section>
      <section id="service" aria-labelledby="service-title" className="section-y bg-cream">
        <div className="container-x max-w-5xl">
          <h2 id="service-title" className="type-h2 text-burgundy">Service across India</h2>
          <div className="mt-10"><TrustStats /></div>
          <div className="mt-12"><ServiceCentreLookup /></div>
        </div>
      </section>
      <section aria-label="More help" className="section-y bg-beige">
        <div className="container-x"><InfoCards /></div>
      </section>
    </>
  );
}
