"use client";

import { useI18n, type Lang } from "@/i18n/I18nProvider";
import { cn } from "@/lib/cn";

export function LanguageToggle({ dark, className }: { dark?: boolean; className?: string }) {
  const { lang, setLang, t } = useI18n();
  const opts: { v: Lang; label: string; lang: string }[] = [
    { v: "en", label: "EN", lang: "en" },
    { v: "hi", label: "हिन्दी", lang: "hi" },
  ];
  return (
    <div role="group" aria-label={t("lang.label")} className={cn("inline-flex items-center", className)}>
      {opts.map((o, i) => (
        <span key={o.v} className="inline-flex items-center">
          {i > 0 ? <span aria-hidden className={cn("px-1", dark ? "text-beige/50" : "text-charcoal/40")}>|</span> : null}
          <button
            type="button"
            lang={o.lang}
            aria-pressed={lang === o.v}
            onClick={() => setLang(o.v)}
            className={cn(
              "min-h-[44px] min-w-[44px] px-2 text-sm font-bold transition-colors",
              dark
                ? lang === o.v ? "text-beige underline underline-offset-4" : "text-beige/75 hover:text-beige"
                : lang === o.v ? "text-burgundy underline underline-offset-4" : "text-charcoal-muted hover:text-burgundy",
            )}
          >
            {o.label}
          </button>
        </span>
      ))}
    </div>
  );
}
