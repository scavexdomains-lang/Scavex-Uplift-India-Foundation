import type { MetadataRoute } from "next";
import { SITE_META } from "@/data/foundation";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = SITE_META.url.replace(/\/$/, "");
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin", "/api/"],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
