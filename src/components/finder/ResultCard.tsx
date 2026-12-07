"use client";

import Link from "next/link";
import { ArrowRight, Check, RotateCcw } from "lucide-react";
import { forwardRef } from "react";
import { getModel, formatINR } from "@/config/models";
import type { Recommendation } from "@/lib/finder";
import { useI18n } from "@/i18n/I18nProvider";
import { ButtonLink } from "@/components/ui/Button";
import { AmazonButton } from "@/components/ui/AmazonButton";
import { PhoneRender } from "@/components/phone/PhoneRender";

interface Props {
  rec: Recommendation;
  onStartOver: () => void;
  onSeeAll: () => void;
}

export const ResultCard = forwardRef<HTMLHeadingElement, Props>(({ rec, onStartOver, onSeeAll }, ref) => {
  const { t } = useI18n();
  const m = getModel(rec.primary)!;
  return (
    <div className="anim-fade-up">
      <div className="grid gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:items-center">
        <div className="mx-auto w-[52%] max-w-[220px] md:w-full">
          <PhoneRender model={m.id} rim={m.nxtpaper} />
        </div>
        <div>
          <h3 ref={ref} tabIndex={-1} data-finder-heading className="font-display text-[clamp(1.9rem,4vw,3rem)] leading-tight text-white">
            <span className="block text-lg font-sans font-bold tracking-normal text-beige">{t("finder.result")}</span>
            {m.name}
          </h3>
          <p className="mt-4 text-[12px] font-bold uppercase tracking-[0.12em] text-beige">{t("common.startingAt")}</p>
          <p className="price text-4xl text-gold">{formatINR(m.startingAt)}</p>
          <h4 className="mt-6 font-sans text-sm font-bold uppercase tracking-[0.12em] text-beige">{t("finder.why")}</h4>
          <ul className="mt-3 space-y-2">
            {rec.reasons.map((r) => (
              <li key={r.key} className="flex gap-3">
                <Check aria-hidden className="mt-1 h-4 w-4 shrink-0 text-gold" strokeWidth={3} />
                <span>{t(r.key, r.params)}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <ButtonLink href={`/models/${m.id}/`} variant="primaryOnDark">{t("cta.exploreModel", { model: m.name })}</ButtonLink>
        <AmazonButton model={m.id} location="finder-result" />
      </div>
      <div className="mt-3 flex flex-wrap gap-x-6">
        <button type="button" className="text-link" onClick={onStartOver}><RotateCcw aria-hidden className="h-4 w-4" />{t("finder.startOver")}</button>
        <button type="button" className="text-link" onClick={onSeeAll}>{t("finder.seeAll")}<ArrowRight aria-hidden className="h-4 w-4" /></button>
      </div>

      {rec.alternatives.length ? (
        <div className="mt-10 border-t border-line-dark pt-8">
          <h4 className="font-sans text-sm font-bold uppercase tracking-[0.12em] text-beige">{t("finder.also")}</h4>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {rec.alternatives.map((a) => {
              const am = getModel(a.model)!;
              const price = am.startingAt.toLocaleString("en-IN");
              return (
                <li key={a.model} className="flex items-center gap-4 rounded-[6px] border border-line-dark p-4">
                  <div className="w-12 shrink-0"><PhoneRender model={am.id} decorative shadow={false} /></div>
                  <div className="min-w-0">
                    <p className="font-display text-xl font-semibold text-white">{am.name}</p>
                    <p className="text-sm text-beige">{t(`finder.price.${a.priceNote}`, { price })}</p>
                    <Link href={`/models/${am.id}/`} className="mt-1 inline-flex min-h-[44px] items-center gap-1.5 text-sm font-bold text-beige underline underline-offset-4 hover:text-white">
                      {t("cta.exploreModel", { model: am.name })} <ArrowRight aria-hidden className="h-4 w-4" />
                    </Link>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      ) : null}
      <p className="mt-8 text-sm text-beige/85">{t("finder.footnote")}</p>
    </div>
  );
});
ResultCard.displayName = "ResultCard";
