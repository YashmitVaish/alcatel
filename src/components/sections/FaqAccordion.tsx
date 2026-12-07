"use client";

import * as Acc from "@radix-ui/react-accordion";
import { ChevronDown } from "lucide-react";
import { faq } from "@/config/faq";
import { useI18n } from "@/i18n/I18nProvider";
import { useSiteUI } from "@/components/layout/SiteUI";
import { trackEvent } from "@/lib/track";
import { Button } from "@/components/ui/Button";

export function FaqAccordion({ limit, headingLevel = "h3" }: { limit?: number; headingLevel?: "h2" | "h3" }) {
  const { lang, t } = useI18n();
  const { requestFinder } = useSiteUI();
  const items = limit ? faq.slice(0, limit) : faq;
  const H = headingLevel;
  return (
    <Acc.Root type="single" collapsible onValueChange={(v) => v && trackEvent("faq_open", { id: v })} className="border-t border-line-light">
      {items.map((f) => (
        <Acc.Item key={f.id} value={f.id} className="border-b border-line-light">
          <Acc.Header asChild>
            <H className="font-sans text-base tracking-normal">
              <Acc.Trigger className="group flex min-h-[60px] w-full items-center justify-between gap-4 py-4 text-left text-lg font-bold text-charcoal hover:text-burgundy">
                {f.q[lang]}
                <ChevronDown aria-hidden className="h-5 w-5 shrink-0 text-burgundy transition-transform duration-300 group-data-[state=open]:rotate-180" />
              </Acc.Trigger>
            </H>
          </Acc.Header>
          <Acc.Content className="overflow-hidden data-[state=open]:anim-fade-up">
            <div className="pb-6 pr-8 text-charcoal-muted">
              <p>{f.a[lang]}</p>
              {f.action === "finder" ? <Button size="sm" variant="secondary" className="mt-4" onClick={() => requestFinder()}>{t("cta.find")}</Button> : null}
            </div>
          </Acc.Content>
        </Acc.Item>
      ))}
    </Acc.Root>
  );
}
