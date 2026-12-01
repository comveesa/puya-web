import type { MetadataRoute } from "next";

/** static export: metadata route ต้องถูก generate ตอน build */
export const dynamic = "force-static";

/** โดเมนเดียวจบ — ตั้ง NEXT_PUBLIC_SITE_URL ใน Cloudflare Pages (เหมือน layout.tsx) */
const SITE =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://puyabeachvilla.com";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
  ];
}
