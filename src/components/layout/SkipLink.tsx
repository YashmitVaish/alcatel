"use client";

import { useI18n } from "@/i18n/I18nProvider";

export function SkipLink() {
  const { t } = useI18n();
  return (
    <a href="#main" className="cta-text sr-only z-[100] rounded-[4px] bg-burgundy px-5 py-4 text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
      {t("skip")}
    </a>
  );
}
