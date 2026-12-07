"use client";

import { useI18n } from "@/i18n/I18nProvider";
import { useSiteUI } from "@/components/layout/SiteUI";
import { Dialog } from "./Dialog";
import { Button } from "./Button";
import * as RD from "@radix-ui/react-dialog";

export function AmazonDialog() {
  const { t } = useI18n();
  const { amazonDialogOpen, setAmazonDialogOpen } = useSiteUI();
  return (
    <Dialog open={amazonDialogOpen} onOpenChange={setAmazonDialogOpen} title={t("amazon.dialogTitle")} description={t("amazon.dialogBody")} closeLabel={t("common.close")}>
      <div className="mt-8 flex justify-end">
        <RD.Close asChild>
          <Button>{t("common.close")}</Button>
        </RD.Close>
      </div>
    </Dialog>
  );
}
