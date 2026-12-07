"use client";

import { X, ArrowRight } from "lucide-react";
import { getModel, formatINR, bandText, displayLine, SPECS_LINE, type ModelId } from "@/config/models";
import { useI18n } from "@/i18n/I18nProvider";
import { ButtonLink } from "@/components/ui/Button";
import { AmazonButton } from "@/components/ui/AmazonButton";
import { PhoneRender } from "@/components/phone/PhoneRender";
import { scrollToSection } from "@/lib/scroll";
import { cn } from "@/lib/cn";

export function ModelDetailPanel({ id, model, open, onClose, className }: { id: string; model: ModelId | null; open: boolean; onClose: () => void; className?: string }) {
  const { t } = useI18n();
  const m = model ? getModel(model) : null;
  return (
    <div
      id={id}
      role="tabpanel"
      aria-labelledby={m ? `tab-${m.id}` : undefined}
      hidden={!m}
      className={cn("grid transition-[grid-template-rows,opacity] duration-[350ms] ease-out", open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0", className)}
    >
      <div className="min-h-0 overflow-hidden">
        {m ? (
          <div className="relative mt-6 grid gap-8 rounded-[6px] border border-line-light bg-cream p-6 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:p-10">
            <button type="button" onClick={onClose} aria-label="Close details" className="absolute right-3 top-3 inline-flex h-11 w-11 items-center justify-center rounded-[4px] text-burgundy hover:bg-beige">
              <X aria-hidden className="h-5 w-5" />
            </button>
            <div className="mx-auto w-[56%] max-w-[260px] md:w-[70%]">
              <PhoneRender model={m.id} rim={m.nxtpaper} />
            </div>
            <div>
              <p className="numeral text-2xl">0{m.n}</p>
              <h3 className="type-h3 mt-2 text-burgundy">{m.name} — <em className="italic">{m.tagline}</em></h3>
              <p className="mt-5 text-[12px] font-bold uppercase tracking-[0.12em] text-charcoal-muted">{t("common.startingAt")}</p>
              <p className="price text-4xl text-burgundy lg:text-5xl">{formatINR(m.startingAt)}</p>
              <p className="mt-1 text-sm text-charcoal-muted">Expected range {bandText(m)} · {t("common.tentative")}</p>
              <dl className="mt-6 grid gap-4 text-base">
                <div><dt className="font-bold">Positioning</dt><dd className="text-charcoal-muted">{m.positioning}</dd></div>
                <div><dt className="font-bold">Designed with you in mind</dt><dd className="text-charcoal-muted">Designed with {m.audience} in mind.</dd></div>
                <div><dt className="font-bold">Its role in the series</dt><dd className="text-charcoal-muted">{m.role}</dd></div>
                <div><dt className="font-bold">Display</dt><dd className="text-charcoal-muted">{displayLine(m)}{m.nxtpaper ? "." : ""}</dd></div>
              </dl>
              <p className="mt-6 border-t border-line-light pt-4 text-sm text-charcoal-muted">{SPECS_LINE}</p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <ButtonLink href={`/models/${m.id}/`}>{t("cta.exploreModel", { model: m.name })}</ButtonLink>
                <AmazonButton model={m.id} location="detail-panel" />
              </div>
              <button type="button" className="text-link mt-3" onClick={() => scrollToSection("find-your-phone", "[data-finder-heading]")}>
                Not sure? Find your phone <ArrowRight aria-hidden className="h-4 w-4" />
              </button>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
