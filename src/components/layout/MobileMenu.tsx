"use client";

import * as RD from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, type RefObject } from "react";
import { useI18n } from "@/i18n/I18nProvider";
import { useOverlayRegistration } from "@/components/ui/Dialog";
import { AmazonButton } from "@/components/ui/AmazonButton";
import { NAV } from "./navigation";
import { SectionLink } from "./SectionLink";
import { LanguageToggle } from "./LanguageToggle";

/** Full-screen burgundy sheet. Radix provides focus trap, ESC to close and body scroll lock. */
export function MobileMenu({ open, onOpenChange, returnFocusRef }: { open: boolean; onOpenChange: (v: boolean) => void; returnFocusRef: RefObject<HTMLButtonElement | null> }) {
  const { t } = useI18n();
  const pathname = usePathname();
  useOverlayRegistration(open);
  useEffect(() => { onOpenChange(false); }, [pathname]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const close = () => mq.matches && onOpenChange(false);
    mq.addEventListener("change", close);
    return () => mq.removeEventListener("change", close);
  }, [onOpenChange]);

  return (
    <RD.Root open={open} onOpenChange={onOpenChange}>
      <RD.Portal>
        {/* The overlay enables Radix's body scroll lock. */}
        <RD.Overlay className="fixed inset-0 z-[69] bg-burgundy-900 lg:hidden" />
        <RD.Content
          onCloseAutoFocus={(e) => {
            // Keep focus where a section link sent it; otherwise return it to the menu button.
            if (document.activeElement && document.activeElement !== document.body) return;
            e.preventDefault();
            returnFocusRef.current?.focus();
          }}
          className="on-dark anim-sheet bg-hero grain grain-dark fixed inset-0 z-[70] flex flex-col overflow-y-auto text-beige lg:hidden">
          <RD.Title className="sr-only">Menu</RD.Title>
          <RD.Description className="sr-only">Site navigation</RD.Description>
          <div className="container-x flex h-[var(--header-h)] shrink-0 items-center justify-between">
            <span className="eyebrow text-gold">The Next Chapter Project</span>
            <RD.Close aria-label={t("nav.close")} className="-mr-2 inline-flex h-11 w-11 items-center justify-center rounded-[4px] hover:bg-white/10">
              <X aria-hidden className="h-6 w-6" />
            </RD.Close>
          </div>
          <nav aria-label={t("nav.label")} className="container-x flex-1 pt-6">
            <ul className="space-y-1">
              {NAV.map((n, i) => (
                <li key={n.id} className="border-b border-line-dark">
                  <SectionLink
                    to={n.id}
                    onNavigate={() => onOpenChange(false)}
                    className="flex min-h-[64px] items-baseline gap-4 py-3 font-display text-[2rem] leading-tight text-beige"
                  >
                    <span className="numeral text-base">0{i + 1}</span>
                    {t(n.key)}
                  </SectionLink>
                </li>
              ))}
            </ul>
          </nav>
          <div className="container-x space-y-6 pb-[max(32px,env(safe-area-inset-bottom))] pt-10">
            <LanguageToggle dark />
            <AmazonButton variant="primaryOnDark" className="w-full" location="mobile-menu" />
          </div>
        </RD.Content>
      </RD.Portal>
    </RD.Root>
  );
}
