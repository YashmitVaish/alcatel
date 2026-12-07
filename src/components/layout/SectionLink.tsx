"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { AnchorHTMLAttributes, ReactNode } from "react";
import { scrollToSection } from "@/lib/scroll";

/**
 * Link to a home-page section. On the home page it smooth-scrolls, updates the hash and
 * moves focus; elsewhere it navigates to "/#id".
 */
export function SectionLink({ to, focus, children, onNavigate, ...rest }: { to: string; focus?: string; children: ReactNode; onNavigate?: () => void } & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href">) {
  const pathname = usePathname();
  const onHome = pathname === "/";
  return (
    <Link
      href={`/#${to}`}
      scroll={!onHome}
      onClick={(e) => {
        onNavigate?.();
        if (onHome && !e.metaKey && !e.ctrlKey && !e.shiftKey) {
          if (scrollToSection(to, focus)) e.preventDefault();
        }
      }}
      {...rest}
    >
      {children}
    </Link>
  );
}
