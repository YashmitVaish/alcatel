"use client";

import { useI18n } from "@/i18n/I18nProvider";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PhoneFinder } from "@/components/finder/PhoneFinder";

export function FinderSection() {
  const { t } = useI18n();
  return (
    <section id="find-your-phone" aria-labelledby="finder-title" className="section-y bg-cream">
      <div className="container-x">
        <div className="mx-auto max-w-5xl">
          <SectionHeading id="finder-title" eyebrow={t("finder.eyebrow")} title={t("finder.h2")} sub={t("finder.sub")} />
          <PhoneFinder />
        </div>
      </div>
    </section>
  );
}
