"use client";

import { forwardRef, type KeyboardEvent } from "react";
import { ArrowRight } from "lucide-react";
import type { Model } from "@/config/models";
import { formatINR } from "@/config/models";
import { PhoneRender } from "@/components/phone/PhoneRender";
import { useI18n } from "@/i18n/I18nProvider";
import { cn } from "@/lib/cn";

interface Props {
  model: Model;
  index: number;
  selected: boolean;
  focusable: boolean;
  controls: string;
  onSelect: () => void;
  onKeyDown: (e: KeyboardEvent<HTMLButtonElement>) => void;
}

/** A selectable card in the price ladder (role="tab"). */
export const ModelCard = forwardRef<HTMLButtonElement, Props>(({ model: m, index, selected, focusable, controls, onSelect, onKeyDown }, ref) => {
  const { t } = useI18n();
  const five = m.nxtpaper;
  return (
    <button
      ref={ref}
      id={`tab-${m.id}`}
      type="button"
      role="tab"
      aria-selected={selected}
      aria-controls={controls}
      tabIndex={focusable ? 0 : -1}
      onClick={onSelect}
      onKeyDown={onKeyDown}
      data-card={m.id}
      style={{ ["--lh" as string]: `${500 + index * 24}px` }}
      className={cn(
        "group relative flex w-[80%] shrink-0 snap-center flex-col rounded-[6px] border p-6 text-left transition-[box-shadow,transform] duration-300 sm:w-[60%] md:w-auto",
        "lg:min-h-[var(--lh)]",
        five ? "on-dark border-gold bg-burgundy text-white md:col-span-2 md:flex-row md:items-center md:gap-8 lg:col-span-1 lg:flex-col lg:items-stretch lg:gap-0" : "border-line-light bg-blush text-charcoal",
        selected ? (five ? "outline-2 outline-offset-4 outline-gold [outline-style:solid]" : "outline-2 outline-offset-4 outline-burgundy [outline-style:solid]") : "hover:-translate-y-1",
      )}
    >
      <span className="flex items-start justify-between">
        <span className={cn("numeral text-3xl", !five && "text-burgundy")}>0{m.n}</span>
        {five ? <span className="rounded-[4px] border border-gold px-2 py-1 text-[11px] font-bold tracking-[0.12em] text-gold">NXTPAPER</span> : null}
      </span>
      <span className={cn("mx-auto mt-4 block w-[62%] max-w-[180px] md:w-[52%] lg:mt-auto lg:w-[78%] lg:pt-4", five && "md:mx-0 md:w-[22%] lg:mx-auto lg:w-[78%]")}>
        <PhoneRender model={m.id} decorative />
      </span>
      <span className={cn("mt-5 block", five && "md:mt-0 md:flex-1 lg:mt-5 lg:flex-none")}>
        <span className="block font-display text-2xl font-semibold">{m.name}</span>
        <span className={cn("mt-1 block text-sm font-semibold", five ? "text-beige" : "text-charcoal-muted")}>{m.tier}</span>
        <span className={cn("mt-5 block text-[12px] font-bold uppercase tracking-[0.12em]", five ? "text-beige" : "text-charcoal-muted")}>{t("common.startingAt")}</span>
        <span className="price block text-[clamp(1.9rem,2.6vw,2.25rem)] leading-tight">{formatINR(m.startingAt)}</span>
        <span className={cn("mt-3 inline-flex min-h-[28px] items-center gap-1.5 text-sm font-bold underline underline-offset-4", five ? "text-beige" : "text-burgundy")}>
          Details <ArrowRight aria-hidden className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </span>
      </span>
    </button>
  );
});
ModelCard.displayName = "ModelCard";
