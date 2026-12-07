// Copies the supplied Alcatel logo (src/assets/brand/alcatel-logo.*) into public/brand/
// so the static export can serve it unchanged. Runs before dev and build.
import { readdirSync, mkdirSync, copyFileSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();
const srcDir = join(root, "src/assets/brand");
const outDir = join(root, "public/brand");
const manifest = join(root, "src/config/logo.generated.json");

const find = (base) =>
  existsSync(srcDir) ? readdirSync(srcDir).find((f) => /^(.+)\.(svg|png|webp|jpe?g)$/i.test(f) && f.startsWith(base + ".")) : undefined;

const result = {};
for (const [key, base] of [["logo", "alcatel-logo"], ["logoReversed", "alcatel-logo-reversed"]]) {
  const file = find(base);
  if (file) {
    mkdirSync(outDir, { recursive: true });
    copyFileSync(join(srcDir, file), join(outDir, file));
    result[key] = `/brand/${file}`;
  } else {
    result[key] = null;
  }
}
writeFileSync(manifest, JSON.stringify(result, null, 2) + "\n");
if (!result.logo) console.warn("[logo] No file at src/assets/brand/alcatel-logo.* — the text placeholder will be shown.");
else console.log(`[logo] Using ${result.logo}`);
