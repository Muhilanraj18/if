import type { MetadataRoute } from "next";

export const dynamic = "force-static";

const isGitHubPages = process.env.GITHUB_PAGES === "true";
const BASE_PATH = isGitHubPages ? "/if" : "";
const VERCEL_DOMAIN =
  process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;
const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") ||
  (VERCEL_DOMAIN ? `https://${VERCEL_DOMAIN}` : "https://inanlabs.com");

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${SITE_URL}${BASE_PATH || "/"}`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
  ];
}
