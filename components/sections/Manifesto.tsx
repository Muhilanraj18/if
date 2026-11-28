/**
 * Manifesto (Scroll Light-Up Text) — Inan Labs
 *
 * Words start at low opacity (0.16) over a mild ambient background glow
 * and illuminate progressively to full brightness as the user scrolls.
 * Runs identically on desktop and mobile.
 */

"use client";

import React, { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, SplitText);

export default function Manifesto() {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!textRef.current || !sectionRef.current) return;

      const split = new SplitText(textRef.current, { type: "words" });
      if (!split.words.length) return;

      const mm = gsap.matchMedia();

      gsap.set(split.words, { opacity: 0.16 });
      if (glowRef.current) {
        gsap.set(glowRef.current, { opacity: 0.35, scale: 0.9 });
      }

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
              start: isMobile ? "top 82%" : "top 72%",
              end: isMobile ? "bottom 58%" : "bottom 55%",
              scrub: isMobile ? 0.6 : 1,
            },
          });

          tl.to(
            split.words,
            {
              opacity: 1,
              stagger: isMobile ? 0.055 : 0.08,
              ease: "none",
            },
            0
          );

          if (glowRef.current) {
            tl.to(
              glowRef.current,
              {
                opacity: 0.9,
                scale: 1.08,
                ease: "none",
              },
              0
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

  return (
    <section
      ref={sectionRef}
      id="manifesto"
      className="section-container relative bg-[var(--dark)] py-28 sm:py-36 px-5 sm:px-8 overflow-hidden flex items-center justify-center"
      aria-label="Inan Labs Manifesto"
    >
      {/* Subtle architectural grid */}
      <div className="absolute inset-0 gsap-grid-bg opacity-15 pointer-events-none" />

      {/* Mild ambient background glow that gently brightens on scroll */}
      <div
        ref={glowRef}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[85vw] max-w-[820px] h-[340px] sm:h-[420px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(157, 255, 47, 0.14) 0%, rgba(0, 229, 201, 0.07) 45%, transparent 72%)",
          filter: "blur(64px)",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-5xl mx-auto text-center">
        <p className="font-mono text-xs sm:text-sm tracking-[0.32em] uppercase text-[var(--gsap-green)] font-bold mb-8">
          INNOVATE ◆ INSPIRE ◆ INFINITE
        </p>

        <p
          ref={textRef}
          className="font-sans font-black uppercase text-[var(--light)] leading-[1.15] tracking-tight"
          style={{
            fontSize: "clamp(1.85rem, 4.8vw, 3.6rem)",
            letterSpacing: "-0.03em",
          }}
        >
          At{" "}
          <span className="text-[var(--gsap-green)]">Inan Labs</span>, we turn ambitious
          ideas into{" "}
          <span className="text-[var(--gsap-teal)]">SEO growth</span>, high-speed web
          platforms, mobile apps, billing software, custom software,{" "}
          <span className="text-[var(--gsap-green)]">SaaS &amp; PaaS</span> systems built
          to scale.
        </p>
      </div>
    </section>
  );
}
