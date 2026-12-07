"use client";

import * as RP from "@radix-ui/react-progress";

export function ProgressBar({ value, max, label }: { value: number; max: number; label: string }) {
  return (
    <RP.Root value={value} max={max} aria-label={label} aria-valuemin={0} aria-valuemax={max} aria-valuenow={value} className="relative h-1 w-full overflow-hidden rounded-full bg-white/15">
      <RP.Indicator className="h-full bg-gold transition-[width] duration-500 ease-out" style={{ width: `${(value / max) * 100}%` }} />
    </RP.Root>
  );
}
