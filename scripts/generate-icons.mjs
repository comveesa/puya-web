/**
 * generate-icons.mjs — rasterize app/icon.svg → app/apple-icon.png (180×180)
 * Uses the existing devDependency `sharp` — no new dependencies.
 * Run: node scripts/generate-icons.mjs
 */
import { readFileSync } from "node:fs";
import { join } from "node:path";
import sharp from "sharp";

const ROOT = join(import.meta.dirname, "..");
const svg = readFileSync(join(ROOT, "app", "icon.svg"));

await sharp(svg, { density: 300 })
  .resize(180, 180)
  .png()
  .toFile(join(ROOT, "app", "apple-icon.png"));

console.log("generated app/apple-icon.png (180x180)");
