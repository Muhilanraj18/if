/**
 * PopStatement Section — Inan Labs (Image 1 Reference Animation)
 *
 * Bold condensed uppercase statement whose letters appear first, followed by
 * tilted dark pill badges with crisp icons popping up over the typography,
 * plus a pill CTA button linking smoothly to Contact.
 * Uses the exact Inan Labs dark + Electric Lime palette.
 */

"use client";

import React, { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, SplitText);

const POP_PILLS = [
  {
    id: "pill-1",
    text: "Built to convert",
    posClass: "top-[14%] left-[8%] sm:left-[18%] -rotate-6",
    accent: "var(--gsap-green)",
    icon: (
      <svg viewBox="0 0 20 20" className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" fill="none">
        <path d="M11 2 L4 11 H10 L9 18 L16 9 H10 Z" fill="#9dff2f" />
      </svg>
    ),
  },
  {
    id: "pill-2",
    text: "SEO, Web & Apps",
    posClass: "top-[10%] right-[6%] sm:right-[16%] rotate-3",
    accent: "var(--gsap-teal)",
    icon: (
      <svg viewBox="0 0 20 20" className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" fill="none">
        <circle cx="10" cy="10" r="7" stroke="#00e5c9" strokeWidth="2" />
        <path d="M7 10 L9.2 12.2 L13.5 7.5" stroke="#f0f2ef" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    id: "pill-3",
    text: "SaaS & PaaS ready",
    posClass: "bottom-[21%] right-[8%] sm:right-[15%] -rotate-3",
    accent: "var(--gsap-purple)",
    icon: (
      <svg viewBox="0 0 20 20" className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" fill="none">
        <rect x="3" y="4" width="14" height="5" rx="2" fill="#c026ff" />
        <rect x="3" y="11" width="14" height="5" rx="2" fill="#9dff2f" />
      </svg>
    ),
  },
];

export default function PopStatement() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);

  useGSAP(
    () => {
      if (!headlineRef.current || !sectionRef.current) return;

      const split = new SplitText(headlineRef.current, { type: "chars,lines", mask: "lines" });
      const pills = gsap.utils.toArray<HTMLElement>(".pop-badge-pill");
      const cta = sectionRef.current.querySelector<HTMLElement>(".pop-cta-btn");
      const mm = gsap.matchMedia();

      gsap.set(pills, { scale: 0, autoAlpha: 0, y: 20 });
      if (cta) gsap.set(cta, { y: 24, autoAlpha: 0 });

      mm.add(
        {
          isMobile: "(max-width: 767px)",
          isDesktop: "(min-width: 768px)",
        },
        (ctx) => {
          const { isMobile } = ctx.conditions ?? { isMobile: false };

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: sectionRef.current,
              start: isMobile ? "top 90%" : "top 86%",
              once: true,
            },
          });

          // 1. Big bold letters appear first (snappier on narrower viewports)
          tl.from(split.chars, {
            yPercent: isMobile ? 75 : 95,
            opacity: 0,
            duration: isMobile ? 0.5 : 0.65,
            stagger: isMobile ? 0.008 : 0.012,
            ease: "power3.out",
          })
            // 2. Small dark pill badges with icons pop smoothly onto the headline
            .to(
              pills,
              {
                scale: 1,
                autoAlpha: 1,
                y: 0,
                duration: isMobile ? 0.45 : 0.52,
                stagger: isMobile ? 0.1 : 0.12,
                ease: "back.out(1.45)",
              },
              ">-0.15"
            );

          if (cta) {
            tl.to(
              cta,
              {
                y: 0,
                autoAlpha: 1,
                duration: isMobile ? 0.38 : 0.45,
                ease: "power3.out",
              },
              "<0.16"
            );
          }
        }
      );

      return () => {
        mm.revert();
        split.revert();
      };
    },
    { scope: sectionRef }
  );

  const handleScrollToContact = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const target = document.querySelector("#contact");
    if (target) {
      import("@/lib/animations/gsapSetup").then(({ getLenis }) => {
        getLenis()?.scrollTo(target as HTMLElement, { offset: -80 });
      });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="statement"
      className="section-container relative bg-[var(--dark-surface)] py-24 sm:py-36 px-4 sm:px-6 overflow-hidden"
      aria-label="Inan Labs Statement"
    >
      <div className="absolute inset-0 gsap-grid-bg opacity-20 pointer-events-none" />

      <div className="max-w-5xl mx-auto relative z-10 flex flex-col items-center text-center">
        {/* Headline + Overlaid Pop-Up Pills */}
        <div className="relative w-full py-6 sm:py-10">
          <h2
            ref={headlineRef}
            className="font-sans font-black uppercase text-[var(--gsap-green)] select-none"
            style={{
              fontSize: "clamp(2.55rem, 7.6vw, 6.2rem)",
              lineHeight: 0.92,
              letterSpacing: "-0.045em",
            }}
          >
            WE COULD KEEP
            <br />
            GOING, OR BUILD
            <br />
            YOUR PRODUCT
            <br />
            RIGHT NOW.
          </h2>

          {/* Pop-up dark pill badges with mini icons */}
          {POP_PILLS.map((pill) => (
            <div
              key={pill.id}
              className={`pop-badge-pill absolute ${pill.posClass} z-20 inline-flex items-center gap-2 px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full bg-[#080a09] border border-white/20 shadow-[0_12px_30px_rgba(0,0,0,0.65)] pointer-events-none`}
            >
              {pill.icon}
              <span className="font-sans text-xs sm:text-sm font-bold text-[var(--light)] tracking-tight whitespace-nowrap">
                {pill.text}
              </span>
            </div>
          ))}
        </div>

        {/* Image 1 style pill CTA button */}
        <a
          href="#contact"
          onClick={handleScrollToContact}
          className="pop-cta-btn mt-8 sm:mt-12 inline-flex items-center gap-3 pl-5 pr-2 py-2 rounded-full bg-[#080a09] border border-white/20 hover:border-[var(--gsap-green)] transition-colors duration-300 shadow-[0_12px_32px_rgba(0,0,0,0.5)] group"
        >
          <span className="font-sans text-xs sm:text-sm font-bold text-[var(--light)] tracking-wide">
            Start your project
          </span>
          <span className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[var(--gsap-green)] text-[#080a09] flex items-center justify-center transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
            <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
              <line x1="7" y1="17" x2="17" y2="7" />
              <polyline points="7 7 17 7 17 17" />
            </svg>
          </span>
        </a>
      </div>
    </section>
  );
}
