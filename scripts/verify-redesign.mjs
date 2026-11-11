/**
 * verify-redesign.mjs — RED→GREEN gate for the Modern Tropical implementation
 * (docs/redesign/IMPLEMENTATION_ROADMAP.md)
 *
 * Usage: node scripts/verify-redesign.mjs <task>
 *   tasks: icons | seo-env | avif | tokens | font | planner | hero | all
 *
 * Each task = a set of source/build invariants. Run before implementing (must
 * FAIL) and after (must PASS). `npm run build` is the per-task suite gate.
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const ROOT = join(import.meta.dirname, "..");
const read = (p) => readFileSync(join(ROOT, p), "utf8");

const TASKS = {
  /* ---- Task 1: favicon / apple-icon / manifest / theme-color ---- */
  icons: () => {
    test("app/icon.svg exists (teal brand mark)", () => {
      const svg = read("app/icon.svg");
      assert.match(svg, /#0F4C4C/i, "uses Deep Teal #0F4C4C");
      assert.match(svg, /<svg/i);
    });
    test("app/apple-icon.png is a 180x180 PNG", () => {
      assert.ok(existsSync(join(ROOT, "app", "apple-icon.png")), "apple-icon.png exists");
      const buf = readFileSync(join(ROOT, "app", "apple-icon.png"));
      // PNG signature + IHDR dimensions
      assert.ok(buf.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])));
      assert.equal(buf.readUInt32BE(16), 180, "width 180");
      assert.equal(buf.readUInt32BE(20), 180, "height 180");
    });
    test("app/manifest.ts declares PWA manifest with teal theme", () => {
      const m = read("app/manifest.ts");
      assert.match(m, /MetadataRoute\.Manifest/);
      assert.match(m, /#0F4C4C/i, "theme_color teal");
      assert.match(m, /icon\.svg/);
    });
    test("layout.tsx sets themeColor via viewport export + manifest link", () => {
      const l = read("app/layout.tsx");
      assert.match(l, /export const viewport[\s\S]*themeColor/i, "viewport themeColor");
      assert.match(l, /manifest:\s*["'`]\/manifest\.webmanifest["'`]/, "manifest reference");
    });
  },
  /* ---- Task 2: robots/sitemap read NEXT_PUBLIC_SITE_URL (single domain source) ---- */
  "seo-env": () => {
    test("robots.ts reads NEXT_PUBLIC_SITE_URL with fallback", () => {
      const r = read("app/robots.ts");
      assert.match(r, /process\.env\.NEXT_PUBLIC_SITE_URL/, "env-driven");
      assert.match(r, /\?\?/, "has fallback");
      assert.doesNotMatch(r, /=\s*["'`]https:\/\/puya-web-three\.vercel\.app["'`]\s*;/, "no hardcoded const SITE");
    });
    test("sitemap.ts reads NEXT_PUBLIC_SITE_URL with fallback", () => {
      const s = read("app/sitemap.ts");
      assert.match(s, /process\.env\.NEXT_PUBLIC_SITE_URL/, "env-driven");
      assert.match(s, /\?\?/, "has fallback");
      assert.doesNotMatch(s, /=\s*["'`]https:\/\/puya-web-three\.vercel\.app["'`]\s*;/, "no hardcoded const SITE");
    });
  },
  /* ---- Task 3: next/image serves AVIF (smaller than webp at same quality) ---- */
  avif: () => {
    test("next.config.mjs formats = [image/avif, image/webp]", () => {
      const cfg = read("next.config.mjs");
      assert.match(cfg, /formats:\s*\[\s*["'`]image\/avif["'`]\s*,\s*["'`]image\/webp["'`]\s*\]/, "avif first, webp fallback");
    });
  },
  /* ---- Task 4: Modern Tropical color tokens added to @theme (existing colors kept) ---- */
  tokens: () => {
    test("globals.css @theme has warm-white/deep-teal/soft-gold/line-green, existing colors kept", () => {
      const css = read("app/globals.css");
      assert.match(css, /--color-warm-white:\s*#FDFBF7/i);
      assert.match(css, /--color-deep-teal:\s*#0F4C4C/i);
      assert.match(css, /--color-soft-gold:\s*#C7A252/i);
      assert.match(css, /--color-line-green:\s*#0A5C33/i);
      // เก็บสีเดิมทั้งหมด
      assert.match(css, /--color-sand:/, "existing sand kept");
      assert.match(css, /--color-charcoal:\s*#26292E/i, "existing charcoal kept");
    });
  },
  /* ---- Task 5: Thai font swapped to Noto Sans Thai (owner decision D1, variant B) ---- */
  font: () => {
    test("layout.tsx uses Noto Sans Thai (--font-thai), globals.css fallback updated, no Prompt left", () => {
      const l = read("app/layout.tsx");
      assert.match(l, /Noto_Sans_Thai/, "imports Noto_Sans_Thai from next/font/google");
      assert.match(l, /--font-thai/, "css variable named --font-thai");
      assert.doesNotMatch(l, /Prompt/, "no Prompt left in layout");
      const css = read("app/globals.css");
      assert.match(css, /var\(--font-thai\)/, ".font-display falls back to --font-thai");
      assert.doesNotMatch(css, /--font-prompt/, "no stale --font-prompt reference");
    });
  },
  /* ---- Task 6: BookingPlanner lazy-loaded, 44px touch targets, min check-in = today ---- */
  planner: () => {
    const p = read("app/page.tsx");
    assert.match(p, /dynamic\(\s*\(\)\s*=>\s*import\(["'`]@\/components\/BookingPlanner["'`]\)/, "BookingPlanner dynamic import");
    const bp = read("components/BookingPlanner.tsx");
    assert.match(bp, /h-11 w-11/, "stepper buttons 44px");
    assert.match(bp, /min-h-\[44px\]/, "villa choice pills ≥44px tall");
    assert.match(bp, /minCheckIn|minCheckInDate|min=\{/, "check-in input has min date");
  },
};

const task = process.argv[2] ?? "all";
if (task !== "all" && !TASKS[task]) {
  console.error(`unknown task: ${task}`);
  process.exit(2);
}
const selected = task === "all" ? Object.entries(TASKS) : [[task, TASKS[task]]];
for (const [name, fn] of selected) {
  console.log(`== task: ${name} ==`);
  fn();
}
