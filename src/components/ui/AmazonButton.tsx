"use client";

import { ArrowUpRight } from "lucide-react";
import { site } from "@/config/site";
import { getModel } from "@/config/models";
import { resolveAmazonUrl } from "@/lib/amazon";
import { trackEvent } from "@/lib/track";
import { useI18n } from "@/i18n/I18nProvider";
import { useSiteUI } from "@/components/layout/SiteUI";
import { buttonClass, type ButtonVariant } from "./Button";

interface Props {
  model?: string;
  size?: "md" | "sm";
  variant?: ButtonVariant;
  className?: string;
  location?: string;
}

/**
 * The single Amazon CTA. Real link when a URL is configured; otherwise opens the AmazonDialog.
 * Labels follow site.launchPhase (prelaunch → "Notify me").
 */
export function AmazonButton({ model, size = "md", variant = "amazon", className, location }: Props) {
  const { t } = useI18n();
  const { openAmazonDialog } = useSiteUI();
  const m = model ? getModel(model) : undefined;
  const url = resolveAmazonUrl(model);
  const pre = site.launchPhase === "prelaunch";
  const label = m ? t(pre ? "cta.notifyModel" : "cta.shopModel", { model: m.name }) : t(pre ? "cta.notify" : "cta.shop");
  const cls = buttonClass(variant, size, className);
  const icon = <ArrowUpRight aria-hidden className={variant === "amazon" ? "h-4 w-4 text-gold" : "h-4 w-4"} />;
  const onClick = () => trackEvent("cta_click", { cta: "amazon", model: model ?? null, location: location ?? null, configured: Boolean(url) });

  if (url) {
    return (
      <a href={url} target="_blank" rel="noopener noreferrer" className={cls} onClick={onClick}>
        {label}
        {icon}
        <span className="sr-only"> (opens Amazon in a new tab)</span>
      </a>
    );
  }
  return (
    <button type="button" className={cls} aria-haspopup="dialog" onClick={() => { onClick(); openAmazonDialog(); }}>
      {label}
      {icon}
    </button>
  );
}
