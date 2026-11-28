/**
 * Root Layout — Inan Labs
 *
 * Next.js App Router root layout.
 * - Full variable typography (Inter 100..900, Playfair Display, JetBrains Mono, Dancing Script)
 * - Favicon & Apple Touch Icons powered by uploaded Inan Labs emblem
 * - Production SEO, OpenGraph (1200x630), Twitter cards, Schema.org JSON-LD graph
 * - Meta Ads / OpenGraph & optional Meta Pixel conversion hooks
 */

import type { Metadata, Viewport } from "next";
import { Playfair_Display, Inter, JetBrains_Mono, Dancing_Script } from "next/font/google";
import "./globals.css";
import GSAPProvider from "@/components/GSAPProvider";
import MetaPixel from "@/components/MetaPixel";

const isGitHubPages = process.env.GITHUB_PAGES === "true";
const BASE_PATH = isGitHubPages ? "/if" : "";
const VERCEL_DOMAIN =
  process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;
const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") ||
  (VERCEL_DOMAIN ? `https://${VERCEL_DOMAIN}` : "https://inanlabs.com");
const FB_DOMAIN_VERIFICATION = process.env.NEXT_PUBLIC_FB_DOMAIN_VERIFICATION?.trim();

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
  weight: ["400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
});

// Load full variable weight axis so font-black (900) renders true bold display strokes
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const dancingScript = Dancing_Script({
  subsets: ["latin"],
  variable: "--font-cursive",
  display: "swap",
  weight: ["600", "700"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#080a09",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Inan Labs — SEO, Web & App Development, Billing, SaaS & PaaS Software",
    template: "%s | Inan Labs",
  },
  description:
    "Inan Labs in Nagercoil, Tamil Nadu builds high-converting websites, mobile apps, SEO & digital marketing systems, billing software, custom software, SaaS platforms, and PaaS solutions.",
  applicationName: "Inan Labs",
  authors: [{ name: "Inan Labs", url: SITE_URL }],
  creator: "Inan Labs",
  publisher: "Inan Labs",
  category: "technology",
  alternates: {
    canonical: `${SITE_URL}${BASE_PATH || "/"}`,
  },
  keywords: [
    "Inan Labs",
    "Inan Labs Nagercoil",
    "software development company Nagercoil",
    "digital marketing agency Tamil Nadu",
    "SEO services India",
    "web development Nagercoil",
    "mobile app development",
    "billing software",
    "custom software development",
    "SaaS platform development",
    "PaaS cloud solutions",
    "Meta ads landing pages",
    "Next.js engineering",
  ],
  icons: {
    icon: [
      { url: `${BASE_PATH}/brand-icon.png?v=3`, type: "image/png", sizes: "512x512" },
      { url: `${BASE_PATH}/favicon.ico?v=3`, sizes: "any" },
    ],
    shortcut: [`${BASE_PATH}/favicon.ico?v=3`],
    apple: [{ url: `${BASE_PATH}/apple-icon.png?v=3`, sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: `${SITE_URL}${BASE_PATH || "/"}`,
    siteName: "Inan Labs",
    title: "Inan Labs — Infinite Ideas. Engineered.",
    description:
      "Full-stack engineering studio delivering SEO & digital marketing, custom websites, mobile apps, billing software, SaaS platforms, and PaaS solutions.",
    images: [
      {
        url: `${BASE_PATH}/og-image.png`,
        width: 1200,
        height: 630,
        alt: "Inan Labs — SEO, Web & App Development, Billing Software, SaaS & PaaS",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Inan Labs — Infinite Ideas. Engineered.",
    description:
      "SEO & digital marketing, custom web & mobile apps, billing software, SaaS platforms, and PaaS cloud solutions.",
    images: [`${BASE_PATH}/og-image.png`],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  other: {
    "geo.region": "IN-TN",
    "geo.placename": "Nagercoil, Tamil Nadu",
    "geo.position": "8.1833;77.4119",
    ICBM: "8.1833, 77.4119",
    ...(FB_DOMAIN_VERIFICATION
      ? { "facebook-domain-verification": FB_DOMAIN_VERIFICATION }
      : {}),
  },
};

const JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["Organization", "ProfessionalService"],
      "@id": `${SITE_URL}/#organization`,
      name: "Inan Labs",
      url: SITE_URL,
      logo: `${SITE_URL}${BASE_PATH}/inan_labs_transparent.png`,
      image: `${SITE_URL}${BASE_PATH}/og-image.png`,
      email: "inaninfinites@gmail.com",
      telephone: "+919363621922",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Nagercoil",
        addressRegion: "Tamil Nadu",
        addressCountry: "IN",
      },
      areaServed: ["IN", "Global"],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Inan Labs Software & Digital Services",
        itemListElement: [
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "SEO & Digital Marketing" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Web Development" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Mobile App Development" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Billing Software" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Custom Software Development" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "SaaS Platforms" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "PaaS Solutions" } },
        ],
      },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: "Inan Labs",
      url: SITE_URL,
      publisher: { "@id": `${SITE_URL}/#organization` },
      inLanguage: "en",
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${inter.variable} ${jetbrainsMono.variable} ${dancingScript.variable}`}
      suppressHydrationWarning
    >
      <body className="antialiased" suppressHydrationWarning>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
        />
        <GSAPProvider />
        <MetaPixel />
        {children}
      </body>
    </html>
  );
}
