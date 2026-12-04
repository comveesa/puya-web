/**
 * verify-hosting.mjs — gate สำหรับ Cloudflare Pages + puyabeachvilla.com
 * Usage: node scripts/verify-hosting.mjs [source | dist | all]
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync, readdirSync, statSync } from "node:fs";
import { join, extname } from "node:path";

const ROOT = join(import.meta.dirname, "..");
const read = (p) => readFileSync(join(ROOT, p), "utf8");

const TASKS = {
  source: () => {
    test("next.config.mjs exports static site with unoptimized images", () => {
      const cfg = read("next.config.mjs");
      assert.match(cfg, /output:\s*["'`]export["'`]/, "output: export");
      assert.match(cfg, /unoptimized:\s*true/, "images.unoptimized (required by output: export)");
    });

    test("src/data/site.ts reads NEXT_PUBLIC_SITE_URL with puyabeachvilla.com fallback", () => {
      const src = read("src/data/site.ts");
      assert.match(src, /process\.env\.NEXT_PUBLIC_SITE_URL/, "env-driven");
      assert.doesNotMatch(src, /puya-web-three\.vercel\.app/, "no vercel.app left");
      assert.match(src, /puyabeachvilla\.com/, "fallback = puyabeachvilla.com");
    });

    for (const file of ["src/app/sitemap.ts", "src/app/robots.ts", "src/app/manifest.ts"]) {
      test(`${file} declares force-static for static export`, () => {
        const src = read(file);
        assert.match(src, /export const dynamic\s*=\s*["']force-static["']/, "force-static required");
      });
    }

    test("public/_headers caches hashed build assets and sets security headers", () => {
      const h = read("public/_headers");
      assert.match(h, /\/_next\/static\/\*[\s\S]*max-age=31536000,\s*immutable/, "immutable for /_next/static");
      assert.match(h, /\/images\/\*[\s\S]*max-age=\d+/, "browser cache for /images");
      assert.match(h, /X-Content-Type-Options:\s*nosniff/i, "nosniff");
      assert.match(h, /Referrer-Policy:\s*strict-origin-when-cross-origin/i, "referrer policy");
    });

    test("vercel.json 301-redirects legacy host to canonical domain", () => {
      const cfg = JSON.parse(read("vercel.json"));
      assert.ok(Array.isArray(cfg.redirects), "redirects array");
      const rule = cfg.redirects.find((r) => r.source === "/(.*)");
      assert.ok(rule, "catch-all redirect from legacy Vercel deployment");
      assert.match(rule.destination, /^https:\/\/puyabeachvilla\.com\/\$1$/, "keeps path suffix");
      assert.equal(rule.statusCode, 301, "permanent 301");
    });
  },

  dist: () => {
    const out = join(ROOT, "out");
    test("out/ exists with homepage, blog, and OG image", () => {
      assert.ok(existsSync(out), "run `npm run build` first");
      assert.ok(existsSync(join(out, "index.html")), "out/index.html");
      assert.ok(existsSync(join(out, "blog.html")) || existsSync(join(out, "blog", "index.html")), "out/blog");
      assert.ok(existsSync(join(out, "images", "og-puya.jpg")), "OG image copied");
    });

    test("out/sitemap.xml points to puyabeachvilla.com and includes blog", () => {
      const xml = readFileSync(join(out, "sitemap.xml"), "utf8");
      assert.match(xml, /https:\/\/puyabeachvilla\.com/, "new domain present");
      assert.match(xml, /https:\/\/puyabeachvilla\.com\/blog/, "blog present in sitemap");
      assert.doesNotMatch(xml, /vercel\.app/, "no vercel.app");
    });

    test("out/robots.txt declares the sitemap", () => {
      const txt = readFileSync(join(out, "robots.txt"), "utf8");
      assert.match(txt, /Sitemap:\s*https:\/\/puyabeachvilla\.com\/sitemap\.xml/);
    });

    test("out/index.html canonical + og:url use puyabeachvilla.com", () => {
      const html = readFileSync(join(out, "index.html"), "utf8");
      assert.match(html, /rel="canonical" href="https:\/\/puyabeachvilla\.com\/?"/);
      assert.match(html, /property="og:url" content="https:\/\/puyabeachvilla\.com\/?"/);
    });

    test("out/_headers is copied for Cloudflare Pages", () => {
      const h = readFileSync(join(out, "_headers"), "utf8");
      assert.match(h, /max-age=31536000,\s*immutable/);
    });

    test("no vercel.app string anywhere in out/", () => {
      const TEXT = new Set([".html", ".xml", ".txt", ".json", ".js", ".css", ".webmanifest"]);
      const hits = [];
      const walk = (dir) => {
        for (const name of readdirSync(dir)) {
          const full = join(dir, name);
          if (statSync(full).isDirectory()) {
            walk(full);
          } else if (TEXT.has(extname(full)) && readFileSync(full, "utf8").includes("vercel.app")) {
            hits.push(full.slice(ROOT.length + 1));
          }
        }
      };
      walk(out);
      assert.deepEqual(hits, [], `stale domain in: ${hits.join(", ")}`);
    });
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
