"use client";

import * as RD from "@radix-ui/react-dialog";
import { useI18n } from "@/i18n/I18nProvider";
import { Dialog } from "@/components/ui/Dialog";
import { Button } from "@/components/ui/Button";

export function NxtpaperDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (v: boolean) => void }) {
  const { t } = useI18n();
  return (
    <Dialog open={open} onOpenChange={onOpenChange} title={t("nxt.title")} closeLabel={t("common.close")}>
      <div className="mt-4 space-y-3">
        <p>{t("nxt.body")}</p>
        <p className="font-bold text-burgundy">{t("nxt.only")}</p>
        <p className="text-charcoal-muted">{t("nxt.standard")}</p>
      </div>
      <div className="mt-8 flex justify-end">
        <RD.Close asChild><Button>{t("common.close")}</Button></RD.Close>
      </div>
    </Dialog>
  );
}
