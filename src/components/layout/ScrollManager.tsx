"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { scrollToSection } from "@/lib/scroll";

/** Scroll to top on route change; honour #hash targets (retrying while lazy sections mount). */
export function ScrollManager() {
  const pathname = usePathname();
  useEffect(() => {
    const hash = decodeURIComponent(window.location.hash.slice(1));
    if (!hash) { window.scrollTo({ top: 0 }); return; }
    let tries = 0;
    const id = window.setInterval(() => {
      if (document.getElementById(hash) || ++tries > 30) {
        window.clearInterval(id);
        scrollToSection(hash);
      }
    }, 100);
    return () => window.clearInterval(id);
  }, [pathname]);
  return null;
}
