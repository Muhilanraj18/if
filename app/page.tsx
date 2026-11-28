/**
 * Official Homepage — INAN LABS (`https://inanlabs.tech/`)
 *
 * Emits company-focused metadata (Objective A: INAN LABS company discovery)
 * and a deduplicated Schema.org JSON-LD graph (`Organization` + `WebSite` +
 * `WebPage`) referencing verified company details and the founder entity ID.
 */

import type { Metadata } from "next";
import HomePageClient from "@/components/HomePageClient";
import {
  FOUNDER_ID,
  FOUNDER_NAME,
  FOUNDER_URL,
  ORG_ALT_NAME,
  ORG_ID,
  ORG_LOGO_URL,
  ORG_NAME,
  ORG_OG_IMAGE_URL,
  ORG_URL,
  SITE_URL,
  WEBSITE_ID,
  buildVerifiedSameAs,
} from "@/lib/seo";

const HOMEPAGE_TITLE = "INAN LABS | AI, Software & Product Innovation";
const HOMEPAGE_DESCRIPTION =
  "INAN LABS is a technology company focused on building innovative software products, artificial intelligence solutions, intelligent systems and digital experiences.";

export const metadata: Metadata = {
  title: {
    absolute: HOMEPAGE_TITLE,
  },
  description: HOMEPAGE_DESCRIPTION,
  authors: [{ name: ORG_NAME, url: ORG_URL }],
  keywords: [
    "INAN LABS",
    "Inan Labs",
    "INAN LABS India",
    "AI solutions",
    "software product innovation",
    "custom software development",
    "SaaS platforms",
    "PaaS solutions",
    "web development",
    "mobile app development",
  ],
  alternates: {
    canonical: ORG_URL,
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: ORG_URL,
    siteName: ORG_NAME,
    title: HOMEPAGE_TITLE,
    description: HOMEPAGE_DESCRIPTION,
    images: [
      {
        url: ORG_OG_IMAGE_URL,
        width: 1200,
        height: 630,
        alt: "INAN LABS — AI, Software & Product Innovation",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: HOMEPAGE_TITLE,
    description: HOMEPAGE_DESCRIPTION,
    images: [ORG_OG_IMAGE_URL],
  },
};

export default function HomePage() {
  const verifiedSameAs = buildVerifiedSameAs();

  const homeSchemaGraph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": ORG_ID,
        name: ORG_NAME,
        alternateName: ORG_ALT_NAME,
        url: ORG_URL,
        logo: {
          "@type": "ImageObject",
          url: ORG_LOGO_URL,
          width: 2048,
          height: 682,
        },
        description:
          "INAN LABS is a technology company focused on developing innovative software products, AI solutions and digital experiences.",
        founder: {
          "@type": "Person",
          "@id": FOUNDER_ID,
          name: FOUNDER_NAME,
          jobTitle: "Founder",
          url: FOUNDER_URL,
        },
        email: "inaninfinites@gmail.com",
        telephone: "+919363621922",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Nagercoil",
          addressRegion: "Tamil Nadu",
          addressCountry: "IN",
        },
        ...(verifiedSameAs.length > 0 ? { sameAs: verifiedSameAs } : {}),
      },
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        name: ORG_NAME,
        url: ORG_URL,
        publisher: {
          "@id": ORG_ID,
        },
        inLanguage: "en",
      },
      {
        "@type": "WebPage",
        "@id": `${SITE_URL}/#webpage`,
        url: ORG_URL,
        name: HOMEPAGE_TITLE,
        description: HOMEPAGE_DESCRIPTION,
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@id": ORG_ID },
        inLanguage: "en",
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeSchemaGraph) }}
      />
      <HomePageClient />
    </>
  );
}
