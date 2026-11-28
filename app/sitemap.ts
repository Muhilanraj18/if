import type { MetadataRoute } from "next";
import { BASE_PATH, FOUNDER_SLUG, SITE_URL } from "@/lib/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return [
    {
      url: `${SITE_URL}${BASE_PATH}/`,
      lastModified,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${SITE_URL}${BASE_PATH}${FOUNDER_SLUG}`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];
}
