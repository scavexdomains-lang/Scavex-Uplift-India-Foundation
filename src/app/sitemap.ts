import type { MetadataRoute } from "next";
import { MAIN_NAV_ITEMS, SITE_META } from "@/data/foundation";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_META.url.replace(/\/$/, "");
  const now = new Date();

  const publicRoutes = [
    ...MAIN_NAV_ITEMS.map((item) => ({
      url: `${baseUrl}${item.href === "/" ? "" : item.href}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: item.href === "/" ? 1 : 0.85,
    })),
    {
      url: `${baseUrl}/policies`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.4,
    },
  ];

  return publicRoutes;
}
