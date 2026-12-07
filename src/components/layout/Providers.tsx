"use client";

import type { ReactNode } from "react";
import { I18nProvider } from "@/i18n/I18nProvider";
import { SiteUIProvider } from "./SiteUI";
import { AmazonDialog } from "@/components/ui/AmazonDialog";
import { ScrollManager } from "./ScrollManager";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <I18nProvider>
      <SiteUIProvider>
        <ScrollManager />
        {children}
        <AmazonDialog />
      </SiteUIProvider>
    </I18nProvider>
  );
}
