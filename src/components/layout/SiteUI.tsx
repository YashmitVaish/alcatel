"use client";

import { createContext, useCallback, useContext, useMemo, useRef, useState, type ReactNode } from "react";
import type { ModelId } from "@/config/models";
import type { Q1 } from "@/lib/finder";

interface Request<T> { value: T; nonce: number }

interface SiteUIValue {
  /** Number of open overlays (menu, dialogs) — used to hide the sticky mobile bar. */
  overlays: number;
  registerOverlay: (open: boolean) => void;
  amazonDialogOpen: boolean;
  openAmazonDialog: () => void;
  setAmazonDialogOpen: (v: boolean) => void;
  finderRequest: Request<Q1 | null> | null;
  requestFinder: (q1?: Q1) => void;
  seriesRequest: Request<ModelId> | null;
  requestSeriesModel: (id: ModelId) => void;
}

const Ctx = createContext<SiteUIValue | null>(null);

export function SiteUIProvider({ children }: { children: ReactNode }) {
  const [overlays, setOverlays] = useState(0);
  const [amazonDialogOpen, setAmazonDialogOpen] = useState(false);
  const [finderRequest, setFinderRequest] = useState<Request<Q1 | null> | null>(null);
  const [seriesRequest, setSeriesRequest] = useState<Request<ModelId> | null>(null);
  const nonce = useRef(0);

  const registerOverlay = useCallback((open: boolean) => setOverlays((n) => Math.max(0, n + (open ? 1 : -1))), []);
  const openAmazonDialog = useCallback(() => setAmazonDialogOpen(true), []);
  const requestFinder = useCallback((q1?: Q1) => setFinderRequest({ value: q1 ?? null, nonce: ++nonce.current }), []);
  const requestSeriesModel = useCallback((id: ModelId) => setSeriesRequest({ value: id, nonce: ++nonce.current }), []);

  const value = useMemo(
    () => ({ overlays, registerOverlay, amazonDialogOpen, openAmazonDialog, setAmazonDialogOpen, finderRequest, requestFinder, seriesRequest, requestSeriesModel }),
    [overlays, registerOverlay, amazonDialogOpen, openAmazonDialog, finderRequest, requestFinder, seriesRequest, requestSeriesModel],
  );
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useSiteUI() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useSiteUI must be used inside SiteUIProvider");
  return v;
}
