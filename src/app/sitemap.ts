import type { MetadataRoute } from "next";
import { site } from "@/data/site";
import { blogPosts } from "@/data/blog";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: site.url,
      lastModified: new Date("2026-12-14"),
      changeFrequency: "weekly",
      priority: 1,
      images: [
        `${site.url}${site.seoImages.landscape4x3}`,
        `${site.url}${site.seoImages.square}`,
        `${site.url}${site.seoImages.landscape16x9}`,
        `${site.url}${site.heroImage}`,
        `${site.url}/images/puya-twin-villas-aerial.webp`,
        `${site.url}/images/puya-twin-villas-front.webp`,
        `${site.url}/images/puya-living-room-pool-view.webp`,
        `${site.url}/images/img0608.webp`,
        `${site.url}/images/img1861.webp`,
        `${site.url}/images/img1225.webp`,
        `${site.url}/images/img6757.webp`,
        `${site.url}/images/img6708.webp`,
      ],
    },
    {
      url: `${site.url}/blog`,
      lastModified: new Date("2026-12-14"),
      changeFrequency: "weekly",
      priority: 0.8,
      images: [`${site.url}${site.seoImages.landscape16x9}`],
    },
  ];

  const postRoutes: MetadataRoute.Sitemap = blogPosts.map((post) => ({
    url: `${site.url}/blog/${post.slug}`,
    lastModified: new Date(post.updatedAt),
    changeFrequency: "monthly",
    priority: 0.7,
    images: [`${site.url}${post.coverImage}`],
  }));

  return [...staticRoutes, ...postRoutes];
}
