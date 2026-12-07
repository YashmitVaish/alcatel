"use client";

import * as RD from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { useEffect, type ReactNode } from "react";
import { useSiteUI } from "@/components/layout/SiteUI";
import { cn } from "@/lib/cn";

/** Registers an open overlay so the sticky mobile bar can hide itself. */
export function useOverlayRegistration(open: boolean) {
  const { registerOverlay } = useSiteUI();
  useEffect(() => {
    if (!open) return;
    registerOverlay(true);
    return () => registerOverlay(false);
  }, [open, registerOverlay]);
}

interface DialogProps {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  title: ReactNode;
  description?: ReactNode;
  children?: ReactNode;
  closeLabel: string;
  wide?: boolean;
  dark?: boolean;
}

export function Dialog({ open, onOpenChange, title, description, children, closeLabel, wide, dark }: DialogProps) {
  useOverlayRegistration(open);
  return (
    <RD.Root open={open} onOpenChange={onOpenChange}>
      <RD.Portal>
        <RD.Overlay className="anim-fade fixed inset-0 z-[80] bg-charcoal/60" />
        <RD.Content
          className={cn(
            "anim-fade-up fixed left-1/2 top-1/2 z-[90] max-h-[90svh] w-[calc(100vw-32px)] -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-[6px] p-6 shadow-[0_20px_40px_rgba(41,36,38,0.18)] sm:p-8",
            wide ? "max-w-4xl" : "max-w-lg",
            dark ? "on-dark bg-burgundy-900 text-white" : "border border-line-light bg-cream text-charcoal",
          )}
        >
          <div className="flex items-start justify-between gap-6">
            <RD.Title className="type-h3">{title}</RD.Title>
            <RD.Close
              aria-label={closeLabel}
              className={cn("-mr-2 -mt-2 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[4px]", dark ? "hover:bg-white/10" : "hover:bg-beige")}
            >
              <X aria-hidden className="h-5 w-5" />
            </RD.Close>
          </div>
          {description ? <RD.Description className={cn("mt-4", dark ? "text-beige" : "text-charcoal-muted")}>{description}</RD.Description> : <RD.Description className="sr-only">{typeof title === "string" ? title : ""}</RD.Description>}
          {children}
        </RD.Content>
      </RD.Portal>
    </RD.Root>
  );
}
