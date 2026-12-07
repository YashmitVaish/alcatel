import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export function SectionHeading({ id, eyebrow, title, sub, dark, className, align = "left" }: { id: string; eyebrow: ReactNode; title: ReactNode; sub?: ReactNode; dark?: boolean; className?: string; align?: "left" | "center" }) {
  return (
    <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center", className)}>
      <p className={cn("eyebrow", dark ? "text-gold" : "text-burgundy")}>{eyebrow}</p>
      <h2 id={id} tabIndex={-1} className={cn("type-h2 mt-4", dark ? "text-beige" : "text-burgundy")}>{title}</h2>
      {sub ? <p className={cn("mt-5 max-w-2xl text-lg", align === "center" && "mx-auto", dark ? "text-beige/90" : "text-charcoal-muted")}>{sub}</p> : null}
    </div>
  );
}
