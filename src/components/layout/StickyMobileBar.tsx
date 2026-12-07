"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useI18n } from "@/i18n/I18nProvider";
import { AmazonButton } from "@/components/ui/AmazonButton";
import { buttonClass } from "@/components/ui/Button";
import { cn } from "@/lib/cn";
import { useSiteUI } from "./SiteUI";
import { SectionLink } from "./SectionLink";

export function StickyMobileBar() {
  const { t } = useI18n();
  const { overlays } = useSiteUI();
  const pathname = usePathname();
  const [show, setShow] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("hero");
    if (hero) {
      const io = new IntersectionObserver(([e]) => setShow(!e.isIntersecting), { threshold: 0 });
      io.observe(hero);
      return () => io.disconnect();
    }
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  const visible = show && overlays === 0;
  return (
    <div
      aria-hidden={!visible}
      inert={!visible}
      className={cn(
        "fixed inset-x-0 bottom-0 z-40 border-t border-line-light bg-cream/95 px-4 pt-3 shadow-[0_-8px_24px_rgba(41,36,38,0.08)] transition-[transform,opacity] duration-500 lg:hidden",
        "pb-[max(12px,env(safe-area-inset-bottom))]",
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-full opacity-0",
      )}
    >
      <div className="mx-auto flex max-w-xl gap-3">
        <SectionLink to="find-your-phone" focus="[data-finder-heading]" className={buttonClass("secondary", "md", "flex-1 px-3")}>
          {t("cta.find")}
        </SectionLink>
        <AmazonButton variant="primary" className="flex-1 px-3" location="sticky-bar" />
      </div>
    </div>
  );
}
