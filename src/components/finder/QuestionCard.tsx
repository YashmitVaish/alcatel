"use client";

import * as RG from "@radix-ui/react-radio-group";
import { Check } from "lucide-react";
import { forwardRef, useState } from "react";
import { useI18n } from "@/i18n/I18nProvider";
import type { QuestionId } from "@/lib/finder";
import { cn } from "@/lib/cn";
import { NxtpaperDialog } from "./NxtpaperDialog";

interface Props {
  qid: QuestionId;
  options: string[];
  value: string | undefined;
  onChange: (v: string) => void;
  onEnter: () => void;
}

export const QuestionCard = forwardRef<HTMLHeadingElement, Props>(({ qid, options, value, onChange, onEnter }, headingRef) => {
  const { t } = useI18n();
  const [nxtOpen, setNxtOpen] = useState(false);
  const headingId = `finder-${qid}-title`;
  return (
    <div className="anim-fade-up">
      <h3 ref={headingRef} id={headingId} tabIndex={-1} data-finder-heading className="type-h3 text-white">
        {t(`finder.${qid}`)}
      </h3>
      {qid === "q3" ? <p className="mt-2 text-sm text-beige/85">{t("finder.q3.helper")}</p> : null}
      {qid === "q4" ? (
        <button type="button" onClick={() => setNxtOpen(true)} aria-haspopup="dialog" className="mt-1 inline-flex min-h-[44px] items-center text-sm font-bold text-beige underline underline-offset-4 hover:text-white">
          {t("finder.q4.what")}
        </button>
      ) : null}
      <RG.Root
        value={value ?? ""}
        onValueChange={onChange}
        aria-labelledby={headingId}
        className={cn("mt-6 grid gap-3", options.length > 4 && "sm:grid-cols-2")}
        onKeyDown={(e) => { if (e.key === "Enter" && value) { e.preventDefault(); onEnter(); } }}
      >
        {options.map((o) => {
          const selected = value === o;
          return (
            <RG.Item
              key={o}
              value={o}
              onKeyDown={(e) => { if (e.key === "Enter" && !selected) { e.preventDefault(); e.stopPropagation(); onChange(o); } }}
              className={cn(
                "flex min-h-[56px] w-full items-center justify-between gap-4 rounded-[6px] border px-5 py-3 text-left font-semibold transition-colors duration-200 focus-visible:outline-beige",
                selected ? "border-beige bg-beige text-burgundy" : "border-line-dark text-white hover:bg-white/5",
              )}
            >
              <span>{t(`finder.${qid}.${o}`)}</span>
              <span aria-hidden className={cn("inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border", selected ? "border-burgundy bg-burgundy" : "border-beige/50")}>
                {selected ? <Check className="h-4 w-4 text-gold" strokeWidth={3} /> : null}
              </span>
            </RG.Item>
          );
        })}
      </RG.Root>
      {qid === "q4" ? <NxtpaperDialog open={nxtOpen} onOpenChange={setNxtOpen} /> : null}
    </div>
  );
});
QuestionCard.displayName = "QuestionCard";
