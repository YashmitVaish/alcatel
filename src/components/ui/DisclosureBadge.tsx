import { cn } from "@/lib/cn";

/** Visible paid-content disclosure for creator-led items. */
export function DisclosureBadge({ label = "#collab", className }: { label?: "#collab" | "#ad"; className?: string }) {
  return (
    <span className={cn("inline-flex items-center rounded-[4px] bg-white px-2 py-1 text-xs font-bold tracking-wide text-charcoal ring-1 ring-charcoal/20", className)}>
      {label}
      <span className="sr-only"> — paid partnership</span>
    </span>
  );
}
