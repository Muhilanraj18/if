/**
 * Root Layout — INAN LABS
 *
 * Configures typography, favicons, robots defaults, domain verification hooks,
 * GSAP/Lenis setup, and Meta Pixel tracking. Route-specific canonical URLs,
 * titles, descriptions, and JSON-LD graphs live inside each route `page.tsx`
 * so subpages never inherit conflicting canonicals or duplicate entities.
 */

import type { Metadata, Viewport } from "next";
import { Playfair_Display, Inter, JetBrains_Mono, Dancing_Script } from "next/font/google";
import "./globals.css";
import GSAPProvider from "@/components/GSAPProvider";
import MetaPixel from "@/components/MetaPixel";
import {
  BASE_PATH,
  FB_DOMAIN_VERIFICATION,
  GOOGLE_SITE_VERIFICATION,
  ORG_NAME,
  SITE_URL,
} from "@/lib/seo";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
  weight: ["400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
});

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
  applicationName: ORG_NAME,
  creator: ORG_NAME,
  publisher: ORG_NAME,
  category: "technology",
  icons: {
    icon: [
      { url: `${BASE_PATH}/brand-icon.png?v=3`, type: "image/png", sizes: "512x512" },
      { url: `${BASE_PATH}/favicon.ico?v=3`, sizes: "any" },
    ],
    shortcut: [`${BASE_PATH}/favicon.ico?v=3`],
    apple: [{ url: `${BASE_PATH}/apple-icon.png?v=3`, sizes: "180x180", type: "image/png" }],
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
  verification: GOOGLE_SITE_VERIFICATION ? { google: GOOGLE_SITE_VERIFICATION } : undefined,
  other: {
    ...(FB_DOMAIN_VERIFICATION
      ? { "facebook-domain-verification": FB_DOMAIN_VERIFICATION }
      : {}),
  },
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
        <GSAPProvider />
        <MetaPixel />
        {children}
      </body>
    </html>
  );
}
