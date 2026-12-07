import type { NextConfig } from "next";
import { execFileSync } from "node:child_process";

// Generate src/config/logo.generated.json and public/brand/ even when the host
// runs `next build` directly (skipping the npm prebuild hook).
execFileSync(process.execPath, ["scripts/sync-logo.mjs"], { stdio: "inherit" });

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: true,
};

export default nextConfig;
