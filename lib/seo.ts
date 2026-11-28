/**
 * Centralized Technical SEO & Entity Identity Configuration — INAN LABS
 *
 * Keeps canonical URLs, Schema.org `@id` references, and asset paths consistent
 * across Homepage, Founder Profile, robots.txt, and sitemap.xml.
 */

const isGitHubPages = process.env.GITHUB_PAGES === "true";

export const BASE_PATH = isGitHubPages ? "/if" : "";

// Official non-www canonical domain
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/+$/, "") ||
  "https://inanlabs.tech";

export const ORG_NAME = "INAN LABS";
export const ORG_ALT_NAME = "Inan Labs";
export const ORG_URL = `${SITE_URL}/`;
export const ORG_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

export const FOUNDER_NAME = "Muhilan Raj";
export const FOUNDER_SLUG = "/founder/muhilan-raj";
export const FOUNDER_URL = `${SITE_URL}${FOUNDER_SLUG}`;
export const FOUNDER_ID = FOUNDER_URL;

export const ORG_LOGO_URL = `${SITE_URL}${BASE_PATH}/inan_labs_transparent.png`;
export const ORG_OG_IMAGE_URL = `${SITE_URL}${BASE_PATH}/og-image.png`;

// Optional verified profile / verification environment hooks (never fabricated if unset)
export const GOOGLE_SITE_VERIFICATION =
  process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION?.trim() || undefined;
export const FB_DOMAIN_VERIFICATION =
  process.env.NEXT_PUBLIC_FB_DOMAIN_VERIFICATION?.trim() || undefined;

export function buildVerifiedSameAs(): string[] {
  const raw = process.env.NEXT_PUBLIC_ORG_SAME_AS?.trim();
  if (!raw) return [];
  return raw
    .split(",")
    .map((u) => u.trim())
    .filter((u) => /^https?:\/\//i.test(u));
}

export function buildFounderSameAs(): string[] {
  const urls = [
    process.env.NEXT_PUBLIC_FOUNDER_LINKEDIN?.trim(),
    process.env.NEXT_PUBLIC_FOUNDER_GITHUB?.trim(),
    process.env.NEXT_PUBLIC_FOUNDER_X?.trim(),
  ].filter((u): u is string => Boolean(u && /^https?:\/\//i.test(u)));
  return urls;
}
