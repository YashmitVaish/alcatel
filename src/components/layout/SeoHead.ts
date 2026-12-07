import type { Metadata } from "next";
import { site } from "@/config/site";

export const DEFAULT_TITLE = "Alcatel — Ready for What's Next | The Next Alcatel Series";
export const DEFAULT_DESCRIPTION = "Five Alcatel phones, starting at ₹8,000. Explore the next Alcatel series, find your phone and order on Amazon.";

/** Per-page SEO (Next.js metadata API). Robots follow site.indexable. No Product/Offer structured data. */
export function seo({ title = DEFAULT_TITLE, description = DEFAULT_DESCRIPTION, path = "/" }: { title?: string; description?: string; path?: string } = {}): Metadata {
  const url = new URL(path, site.url).toString();
  return {
    title,
    description,
    alternates: { canonical: url },
    robots: site.indexable ? { index: true, follow: true } : { index: false, follow: false },
    openGraph: { title, description, url, siteName: "Alcatel — The Next Chapter Project", images: [{ url: site.ogImage, width: 1200, height: 630 }], type: "website", locale: "en_IN" },
    twitter: { card: "summary_large_image", title, description, images: [site.ogImage] },
  };
}
