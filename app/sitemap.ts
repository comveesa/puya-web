import type { MetadataRoute } from "next";

/** โดเมนเดียวจบ — ตั้ง NEXT_PUBLIC_SITE_URL ใน Vercel เมื่อเปลี่ยน custom domain (เหมือน layout.tsx) */
const SITE =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://puya-web-three.vercel.app";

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
