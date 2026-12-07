"use client";

import { useState } from "react";
import { useI18n } from "@/i18n/I18nProvider";
import { Dialog } from "@/components/ui/Dialog";

function toEmbed(url: string): { kind: "youtube" | "video"; src: string } {
  const m = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{6,})/);
  if (m) return { kind: "youtube", src: `https://www.youtube-nocookie.com/embed/${m[1]}?autoplay=1&rel=0` };
  return { kind: "video", src: url };
}

export function VideoDialog({ open, onOpenChange, title, url }: { open: boolean; onOpenChange: (v: boolean) => void; title: string; url: string }) {
  const { t } = useI18n();
  const [failed, setFailed] = useState(false);
  const e = toEmbed(url);
  return (
    <Dialog open={open} onOpenChange={(v) => { onOpenChange(v); if (!v) setFailed(false); }} title={title} closeLabel={t("common.close")} wide dark>
      <div className="mt-6 aspect-video w-full overflow-hidden rounded-[6px] bg-charcoal">
        {failed ? (
          <p className="flex h-full items-center justify-center p-6 text-center text-beige">This video couldn&apos;t be loaded. Please try again later.</p>
        ) : e.kind === "youtube" ? (
          <iframe src={e.src} title={title} className="h-full w-full" allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" onError={() => setFailed(true)} />
        ) : (
          <video src={e.src} controls autoPlay playsInline className="h-full w-full" onError={() => setFailed(true)}>
            <track kind="captions" />
          </video>
        )}
      </div>
    </Dialog>
  );
}
