"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

interface KineticLoaderProps {
  onComplete: () => void;
  preloaderDone?: boolean;
}

export default function KineticLoader({ onComplete, preloaderDone = true }: KineticLoaderProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const typeRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: reduce)", () => {
        // Skip animation if user prefers reduced motion
        onComplete();
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        if (!typeRef.current || !containerRef.current) return;

        const kineticType = typeRef.current;
        const typeLines = gsap.utils.toArray<HTMLElement>(".type-line");
        const oddLines = gsap.utils.toArray<HTMLElement>(".type-line.odd");
        const evenLines = gsap.utils.toArray<HTMLElement>(".type-line.even");

        // Set initial static state (this is what's revealed when Preloader wipes up)
        gsap.set(kineticType, { scale: 1, rotation: 0 });
        gsap.set(typeLines, { opacity: 0.015, x: "0%" });

        // If preloader is not done, just sit there statically
        if (!preloaderDone) return;

        // Build the timeline
        const tl = gsap.timeline({
          onComplete: () => {
            // Fade out the entire container rapidly before calling onComplete
            gsap.to(containerRef.current, {
              opacity: 0,
              duration: 0.15,
              ease: "power2.out",
              onComplete: onComplete,
            });
          },
        });

        const isMobile = window.innerWidth < 768;
        const customEase = "expo.inOut";
        const scaleTarget = isMobile ? 1.65 : 2.2;
        const mainDur = isMobile ? 1.25 : 1.6;
        const slideOutDur = isMobile ? 1.15 : 1.5;

        // Main scaling and rotation — uses translateZ to stay on GPU compositor
        tl.to(kineticType, {
          duration: mainDur,
          ease: customEase,
          scale: scaleTarget,
          rotation: -90,
          z: 0.01,
        });

        // Odd lines slide left
        tl.to(
          oddLines,
          {
            keyframes: [
              { x: "20%", duration: mainDur * 0.62, ease: customEase },
              { x: "-200%", duration: slideOutDur, ease: customEase },
            ],
            stagger: isMobile ? 0.055 : 0.08,
          },
          0
        );

        // Even lines slide right
        tl.to(
          evenLines,
          {
            keyframes: [
              { x: "-20%", duration: mainDur * 0.62, ease: customEase },
              { x: "200%", duration: slideOutDur, ease: customEase },
            ],
            stagger: isMobile ? 0.055 : 0.08,
          },
          0
        );

        // Opacity fade in then fade out
        tl.to(
          typeLines,
          {
            keyframes: [
              { opacity: 1, duration: mainDur * 0.62, ease: customEase },
              { opacity: 0, duration: slideOutDur, ease: customEase },
            ],
            stagger: isMobile ? 0.035 : 0.05,
          },
          0
        );
      });

      return () => mm.revert();
    },
    { scope: containerRef, dependencies: [preloaderDone] }
  );

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[95] flex items-center justify-center overflow-hidden pointer-events-none"
      style={{ backgroundColor: "var(--dark)" }}
      aria-hidden="true"
      suppressHydrationWarning
    >
      <div
        ref={typeRef}
        className="kinetic-type flex flex-col justify-center items-center text-center uppercase"
        suppressHydrationWarning
        style={{
          width: "100vmax",
          height: "100vmax",
          transformStyle: "preserve-3d",
          perspective: 1000,
          backfaceVisibility: "hidden",
          WebkitBackfaceVisibility: "hidden",
        }}
      >
        {Array.from({ length: 12 }).map((_, i) => (
          <div
            key={i}
            className={`type-line ${
              i % 2 === 0 ? "even" : "odd"
            } whitespace-nowrap font-bold text-[var(--gsap-green)]`}
            style={{
              fontSize: "clamp(3.5rem, 10vw, 14rem)",
              lineHeight: 0.75,
              opacity: 0.015,
              zIndex: i % 2 === 0 ? 150 : 50,
              willChange: "transform, opacity",
              backfaceVisibility: "hidden",
              WebkitBackfaceVisibility: "hidden",
              transform: "translateZ(0)",
              WebkitFontSmoothing: "subpixel-antialiased",
            }}
          >
            INAN LABS INAN LABS INAN LABS
          </div>
        ))}
      </div>
    </div>
  );
}
