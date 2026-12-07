import { amazon, site } from "@/config/site";

function withUtm(url: string) {
  if (!amazon.utm) return url;
  const utm = amazon.utm.replace(/^[?&]/, "");
  return url + (url.includes("?") ? "&" : "?") + utm;
}

/**
 * Resolves the Amazon destination: model URL → store URL (launch/live) or notify URL (prelaunch).
 * Returns null when nothing is configured; callers then open the AmazonDialog. Never fabricates URLs.
 */
export function resolveAmazonUrl(modelId?: string): string | null {
  const modelUrl = modelId ? amazon.models[modelId] : "";
  const fallback = site.launchPhase === "prelaunch" ? amazon.notifyUrl : amazon.storeUrl;
  const url = modelUrl || fallback;
  return url ? withUtm(url) : null;
}

export function resolveBrandStoreUrl(): string | null {
  return amazon.brandStoreUrl ? withUtm(amazon.brandStoreUrl) : null;
}
