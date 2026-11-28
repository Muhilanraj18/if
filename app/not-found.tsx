/**
 * Custom 404 Not Found Page — INAN LABS
 *
 * Ensures clean HTTP 404 handling on Next.js App Router with valid recovery links
 * back to the official homepage and founder profile.
 */

import Link from "next/link";
import Logo from "@/components/ui/Logo";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-[var(--dark)] text-[var(--light)] flex flex-col items-center justify-center px-6 py-20 text-center relative overflow-hidden">
      <div className="absolute inset-0 gsap-grid-bg opacity-20 pointer-events-none" />
      <div className="relative z-10 max-w-md space-y-6">
        <div className="flex justify-center">
          <Logo size={42} variant="cream" markOnly />
        </div>
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-[var(--gsap-green)] font-bold">
          404 — Page Not Found
        </p>
        <h1 className="font-sans font-black text-3xl sm:text-4xl uppercase tracking-tight">
          Route Does Not Exist
        </h1>
        <p className="font-sans text-sm text-[var(--light)]/70 leading-relaxed">
          The page you requested could not be found on INAN LABS. Return to our main website or explore leadership information below.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link href="/" className="clay-btn px-6 py-3 text-xs">
            <span>INAN LABS Home →</span>
          </Link>
          <Link
            href="/founder/muhilan-raj"
            className="font-mono text-xs uppercase tracking-wider px-5 py-3 rounded-full border border-white/20 hover:border-[var(--gsap-green)] text-[var(--light)] transition-colors"
          >
            Founder Profile
          </Link>
        </div>
      </div>
    </main>
  );
}
