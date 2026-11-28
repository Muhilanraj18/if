/**
 * Founder Profile Page — Muhilan Raj (`/founder/muhilan-raj`)
 *
 * Dedicated, indexable Entity Profile linking Muhilan Raj as the Founder of INAN LABS.
 * Implements Google's ProfilePage + Person + BreadcrumbList Schema.org structured data
 * using consistent entity `@id`s and strictly verified factual copy.
 */

import type { Metadata } from "next";
import Link from "next/link";
import Logo from "@/components/ui/Logo";
import {
  FOUNDER_ID,
  FOUNDER_NAME,
  FOUNDER_URL,
  ORG_ID,
  ORG_NAME,
  ORG_OG_IMAGE_URL,
  ORG_URL,
  SITE_URL,
  WEBSITE_ID,
  buildFounderSameAs,
} from "@/lib/seo";

const PAGE_TITLE = "Muhilan Raj – Founder of INAN LABS";
const PAGE_DESCRIPTION =
  "Meet Muhilan Raj, the founder of INAN LABS, a technology company focused on innovative software products, AI solutions and digital experiences.";

export const metadata: Metadata = {
  title: {
    absolute: PAGE_TITLE,
  },
  description: PAGE_DESCRIPTION,
  authors: [{ name: FOUNDER_NAME, url: FOUNDER_URL }],
  keywords: [
    "Muhilan Raj",
    "Muhilan Raj INAN LABS",
    "Founder of INAN LABS",
    "INAN LABS founder",
    "INAN LABS India",
  ],
  alternates: {
    canonical: FOUNDER_URL,
  },
  openGraph: {
    type: "profile",
    locale: "en_IN",
    url: FOUNDER_URL,
    siteName: ORG_NAME,
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    firstName: "Muhilan",
    lastName: "Raj",
    images: [
      {
        url: ORG_OG_IMAGE_URL,
        width: 1200,
        height: 630,
        alt: "Muhilan Raj – Founder of INAN LABS",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: [ORG_OG_IMAGE_URL],
  },
};

const FOCUS_AREAS = [
  {
    title: "AI Solutions & Intelligent Systems",
    desc: "Designing practical automation, LLM-integrated workflows, and data-driven software systems.",
    accent: "var(--gsap-green)",
  },
  {
    title: "Web & Mobile Product Engineering",
    desc: "Architecting responsive Next.js web platforms, interactive interfaces, and cross-platform mobile applications.",
    accent: "var(--gsap-teal)",
  },
  {
    title: "Billing, Custom & Enterprise Software",
    desc: "Building GST billing tools, operational dashboards, and tailored business workflows engineered for reliability.",
    accent: "var(--gsap-purple)",
  },
  {
    title: "SaaS, PaaS & Technical Growth",
    desc: "Delivering multi-tenant SaaS architecture, scalable deployment pipelines, and search-optimized digital foundations.",
    accent: "var(--gsap-blue)",
  },
];

export default function FounderProfilePage() {
  const founderSameAs = buildFounderSameAs();

  const linkedinUrl = process.env.NEXT_PUBLIC_FOUNDER_LINKEDIN?.trim();
  const githubUrl = process.env.NEXT_PUBLIC_FOUNDER_GITHUB?.trim();

  const profileSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfilePage",
        "@id": `${FOUNDER_URL}#webpage`,
        url: FOUNDER_URL,
        name: PAGE_TITLE,
        description: PAGE_DESCRIPTION,
        isPartOf: { "@id": WEBSITE_ID },
        mainEntity: { "@id": FOUNDER_ID },
        inLanguage: "en",
      },
      {
        "@type": "Person",
        "@id": FOUNDER_ID,
        name: FOUNDER_NAME,
        jobTitle: "Founder of INAN LABS",
        description: PAGE_DESCRIPTION,
        url: FOUNDER_URL,
        knowsAbout: [
          "Artificial Intelligence Solutions",
          "Software Product Innovation",
          "Full-Stack Web Engineering",
          "Mobile Application Development",
          "SaaS Platforms",
          "PaaS Solutions",
          "Billing & Custom Software Systems",
          "Technical SEO",
        ],
        worksFor: {
          "@type": "Organization",
          "@id": ORG_ID,
          name: ORG_NAME,
          url: ORG_URL,
        },
        ...(founderSameAs.length > 0 ? { sameAs: founderSameAs } : {}),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${FOUNDER_URL}#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: ORG_NAME,
            item: ORG_URL,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: `${FOUNDER_NAME} – Founder of INAN LABS`,
            item: FOUNDER_URL,
          },
        ],
      },
    ],
  };

  return (
    <div className="min-h-screen bg-[var(--dark)] text-[var(--light)] relative overflow-x-clip">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profileSchema) }}
      />

      {/* Ambient grid + subtle glows matching INAN LABS theme */}
      <div className="absolute inset-0 gsap-grid-bg opacity-20 pointer-events-none" />
      <div
        className="absolute -top-32 right-[10%] w-[460px] h-[460px] rounded-full pointer-events-none opacity-10 blur-[120px]"
        style={{ background: "var(--gsap-green)" }}
      />
      <div
        className="absolute bottom-0 left-[5%] w-[420px] h-[420px] rounded-full pointer-events-none opacity-10 blur-[130px]"
        style={{ background: "var(--gsap-teal)" }}
      />

      {/* Header bar */}
      <header className="relative z-10 border-b border-white/10 bg-[var(--dark)]/80 backdrop-blur-md">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 py-4 flex items-center justify-between gap-4">
          <Link href="/" className="shrink-0" aria-label="INAN LABS Home">
            <Logo size={28} variant="cream" markOnly />
          </Link>

          <nav aria-label="Founder page navigation" className="flex items-center gap-5 sm:gap-7">
            <Link
              href="/"
              className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--light)]/75 hover:text-[var(--gsap-green)] transition-colors"
            >
              Company Home
            </Link>
            <Link
              href="/#services"
              className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--light)]/75 hover:text-[var(--gsap-green)] transition-colors hidden sm:inline"
            >
              What We Do
            </Link>
            <Link
              href="/#contact"
              className="clay-btn px-4 py-2 text-xs"
            >
              <span>Contact</span>
            </Link>
          </nav>
        </div>
      </header>

      <main className="relative z-10 max-w-5xl mx-auto px-5 sm:px-8 py-12 sm:py-20 space-y-12">
        {/* Visible Semantic Breadcrumb */}
        <nav aria-label="Breadcrumb" className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--light)]/55">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link href="/" className="hover:text-[var(--gsap-green)] transition-colors">
                INAN LABS
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="text-[var(--gsap-green)] font-bold" aria-current="page">
              Muhilan Raj
            </li>
          </ol>
        </nav>

        {/* Hero / Profile Intro */}
        <section className="clay-card p-6 sm:p-10 md:p-12" style={{ borderRadius: 28 }}>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
            <div className="space-y-4 max-w-2xl">
              <p className="font-mono text-xs font-bold uppercase tracking-[0.28em] text-[var(--gsap-green)]">
                Leadership Profile • INAN LABS
              </p>
              <h1
                className="font-sans font-black uppercase text-[var(--light)]"
                style={{ fontSize: "clamp(2.4rem, 6vw, 4.25rem)", letterSpacing: "-0.04em", lineHeight: 0.96 }}
              >
                Muhilan Raj
              </h1>
              <p className="font-sans text-lg sm:text-xl font-bold text-[var(--gsap-teal)]">
                Founder of INAN LABS
              </p>
              <p className="font-sans text-sm sm:text-base text-[var(--light)]/80 leading-relaxed">
                Muhilan Raj is the founder of <Link href="/" className="text-[var(--gsap-green)] font-bold underline-offset-4 hover:underline">INAN LABS</Link>, a technology company based in Nagercoil, Tamil Nadu, India, focused on building innovative software products, artificial intelligence solutions, intelligent systems, and modern digital experiences.
              </p>
            </div>

            {/* Verified brand emblem mark */}
            <div className="shrink-0 self-start md:self-center rounded-2xl bg-[#080a09] border border-[var(--gsap-green)]/40 p-6 flex flex-col items-center gap-3 shadow-[0_12px_32px_rgba(0,0,0,0.6)]">
              <Logo size={64} variant="cream" markOnly />
              <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[var(--light)]/70">
                INAN LABS
              </span>
            </div>
          </div>
        </section>

        {/* Biography & Engineering Vision */}
        <section aria-labelledby="bio-heading" className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 clay-card p-6 sm:p-8 space-y-4" style={{ borderRadius: 24 }}>
            <h2
              id="bio-heading"
              className="font-sans font-black uppercase text-xl sm:text-2xl text-[var(--light)] tracking-tight"
            >
              About Muhilan Raj
            </h2>
            <p className="font-sans text-sm sm:text-base text-[var(--light)]/80 leading-relaxed">
              As the founder of INAN LABS, Muhilan Raj leads product strategy, systems architecture, and full-cycle software engineering — turning complex business requirements into reliable software platforms, AI-enabled workflows, and fast web and mobile products.
            </p>
            <p className="font-sans text-sm sm:text-base text-[var(--light)]/80 leading-relaxed">
              Under his direction, INAN LABS partners directly with clients from discovery through production deployment, having delivered two tailored production software engagements built for clean maintainability and uptime reliability.
            </p>
          </div>

          {/* Quick Facts Card */}
          <aside className="clay-card p-6 sm:p-8 space-y-5" style={{ borderRadius: 24 }}>
            <h2 className="font-mono text-xs uppercase tracking-[0.24em] text-[var(--gsap-green)] font-bold">
              Verified Profile
            </h2>
            <dl className="space-y-4 text-sm">
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-wider text-[var(--light)]/45">Full Name</dt>
                <dd className="font-sans font-bold text-[var(--light)] mt-0.5">{FOUNDER_NAME}</dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-wider text-[var(--light)]/45">Role</dt>
                <dd className="font-sans font-bold text-[var(--light)] mt-0.5">Founder of INAN LABS</dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-wider text-[var(--light)]/45">Organization</dt>
                <dd className="mt-0.5">
                  <Link href="/" className="font-sans font-bold text-[var(--gsap-green)] hover:underline">
                    {ORG_NAME} ({SITE_URL.replace(/^https?:\/\//, "")})
                  </Link>
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-wider text-[var(--light)]/45">Location</dt>
                <dd className="font-sans font-bold text-[var(--light)] mt-0.5">Nagercoil, Tamil Nadu, India</dd>
              </div>
            </dl>
          </aside>
        </section>

        {/* Technical Interests & Focus Areas */}
        <section aria-labelledby="expertise-heading" className="space-y-5">
          <h2
            id="expertise-heading"
            className="font-sans font-black uppercase text-2xl sm:text-3xl text-[var(--light)] tracking-tight"
          >
            Technical Interests &amp; Focus Areas
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {FOCUS_AREAS.map((area) => (
              <div key={area.title} className="clay-card p-6 space-y-2" style={{ borderRadius: 20 }}>
                <h3 className="font-sans font-black text-lg text-[var(--light)]" style={{ color: area.accent }}>
                  {area.title}
                </h3>
                <p className="font-sans text-sm text-[var(--light)]/75 leading-relaxed">
                  {area.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Company Connection & Contact */}
        <section aria-labelledby="connect-heading" className="clay-card p-6 sm:p-8" style={{ borderRadius: 24 }}>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2">
              <h2
                id="connect-heading"
                className="font-sans font-black uppercase text-xl sm:text-2xl text-[var(--light)] tracking-tight"
              >
                Connect with INAN LABS
              </h2>
              <p className="font-sans text-sm text-[var(--light)]/75">
                Official email:{" "}
                <a href="mailto:inaninfinites@gmail.com" className="text-[var(--gsap-green)] font-bold hover:underline">
                  inaninfinites@gmail.com
                </a>{" "}
                • Phone:{" "}
                <a href="tel:+919363621922" className="text-[var(--gsap-teal)] font-bold hover:underline">
                  +91 93636 21922
                </a>
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {linkedinUrl && (
                <a
                  href={linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-xs uppercase tracking-wider px-4 py-2.5 rounded-full border border-white/20 hover:border-[var(--gsap-green)] text-[var(--light)] transition-colors"
                >
                  LinkedIn ↗
                </a>
              )}
              {githubUrl && (
                <a
                  href={githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-xs uppercase tracking-wider px-4 py-2.5 rounded-full border border-white/20 hover:border-[var(--gsap-green)] text-[var(--light)] transition-colors"
                >
                  GitHub ↗
                </a>
              )}
              <Link href="/" className="clay-btn px-5 py-2.5 text-xs">
                <span>Visit Official Site →</span>
              </Link>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
