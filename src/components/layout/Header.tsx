"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Menu } from "lucide-react";
import { useI18n } from "@/i18n/I18nProvider";
import { Logo } from "@/components/ui/Logo";
import { AmazonButton } from "@/components/ui/AmazonButton";
import { cn } from "@/lib/cn";
import { NAV } from "./navigation";
import { SectionLink } from "./SectionLink";
import { LanguageToggle } from "./LanguageToggle";
import { MobileMenu } from "./MobileMenu";

export function Header() {
  const { t } = useI18n();
  const pathname = usePathname();
  const [active, setActive] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  // Active-section highlighting on the home page.
  useEffect(() => {
    if (pathname !== "/") { setActive(pathname.startsWith("/support") ? "support" : null); return; }
    const visible = new Map<string, boolean>();
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => visible.set(e.target.id, e.isIntersecting));
        const current = NAV.find((n) => visible.get(n.id));
        setActive(current ? current.id : null);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    const observeAll = () => NAV.forEach((n) => { const el = document.getElementById(n.id); if (el) io.observe(el); });
    observeAll();
    // Lazy sections mount later — observe them when they appear.
    const mo = new MutationObserver(observeAll);
    mo.observe(document.getElementById("main") ?? document.body, { childList: true, subtree: true });
    return () => { io.disconnect(); mo.disconnect(); };
  }, [pathname]);

  return (
    <header className="sticky top-0 z-50 h-[var(--header-h)] border-b border-line-light bg-cream">
      <div className="container-x flex h-full items-center justify-between gap-6">
        <Link href="/" className="-ml-3 flex items-center" aria-label="Alcatel — The Next Chapter Project, home">
          <Logo height={24} className="max-w-[150px] sm:max-w-[200px] lg:max-w-[140px] xl:max-w-[200px]" />
        </Link>

        <nav aria-label={t("nav.label")} className="hidden lg:block">
          <ul className="flex items-center xl:gap-3">
            {NAV.map((n) => (
              <li key={n.id}>
                <SectionLink
                  to={n.id}
                  aria-current={active === n.id ? "true" : undefined}
                  className={cn(
                    "relative inline-flex min-h-[44px] items-center whitespace-nowrap px-2 text-sm xl:px-3 font-semibold transition-colors hover:text-burgundy",
                    active === n.id ? "text-burgundy after:absolute after:inset-x-3 after:bottom-2 after:h-px after:bg-gold" : "text-charcoal",
                  )}
                >
                  {t(n.key)}
                </SectionLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <LanguageToggle className="hidden sm:inline-flex lg:-mr-1" />
          <AmazonButton variant="primary" size="sm" className="hidden whitespace-nowrap px-3 lg:inline-flex xl:px-4" location="header" />
          <button
            ref={menuButton}
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-[4px] text-burgundy hover:bg-beige lg:hidden"
            aria-label={t("nav.menu")}
            aria-expanded={menuOpen}
            aria-haspopup="dialog"
            onClick={() => setMenuOpen(true)}
          >
            <Menu aria-hidden className="h-6 w-6" />
          </button>
        </div>
      </div>
      <MobileMenu open={menuOpen} onOpenChange={setMenuOpen} returnFocusRef={menuButton} />
    </header>
  );
}
