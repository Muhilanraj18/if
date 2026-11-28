/**
 * Preloader (Starting Loader) — Inan Labs
 *
 * Blank Electric Lime (#9dff2f) viewport composed of 7 seamless vertical slides.
 * Starts completely invisible (no SSR flash/glitch), initializes DrawSVG to 0%,
 * cleanly hand-writes "Inan Labs" in non-overlapping calligraphic cursive strokes,
 * waits 1 second, then peels all 7 Electric Lime panels upward one by one.
 */

"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(DrawSVGPlugin);

interface PreloaderProps {
  onComplete: () => void;
}

const SLIDE_COUNT = 7;

// Visually verified non-overlapping calligraphic cursive stroke paths for "Inan Labs"
const INAN_PATH =
  "M 34 40 C 52 24, 96 22, 102 32 C 102 38, 86 38, 76 34 C 66 56, 56 88, 48 110 C 44 122, 26 120, 32 108 C 38 98, 56 106, 74 108 C 82 96, 88 68, 100 68 C 110 68, 106 100, 108 108 C 116 86, 126 68, 136 68 C 146 68, 140 100, 146 108 C 152 112, 166 96, 178 74 C 166 64, 150 76, 150 94 C 150 112, 172 114, 182 94 C 185 84, 185 70, 185 70 C 184 92, 184 108, 192 108 C 200 92, 206 68, 218 68 C 228 68, 224 100, 226 108 C 234 86, 244 68, 254 68 C 264 68, 258 100, 264 108 C 270 112, 282 104, 290 96";

const LABS_PATH =
  "M 326 42 C 344 24, 370 20, 360 30 C 348 44, 336 78, 328 108 C 322 122, 304 116, 310 104 C 316 96, 332 110, 350 108 C 362 106, 372 96, 386 74 C 374 64, 356 76, 356 94 C 356 112, 378 114, 388 94 C 392 84, 392 70, 392 70 C 390 92, 390 108, 398 108 C 410 108, 430 68, 440 36 C 444 22, 432 20, 428 36 C 422 64, 418 92, 422 108 C 426 116, 452 112, 460 90 C 464 74, 446 68, 436 76 C 428 82, 436 96, 454 92 C 468 90, 478 80, 488 68 C 498 66, 514 82, 512 98 C 510 112, 490 114, 482 106 C 478 100, 496 98, 514 108 C 522 112, 534 104, 544 94";

export default function Preloader({ onComplete }: PreloaderProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const svgWrapRef = useRef<HTMLDivElement>(null);
  const inanPathRef = useRef<SVGPathElement>(null);
  const labsPathRef = useRef<SVGPathElement>(null);
  const swashPathRef = useRef<SVGPathElement>(null);
  const slidesRef = useRef<HTMLDivElement[]>([]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: reduce)", () => {
        onComplete();
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        if (!rootRef.current || !inanPathRef.current || !labsPathRef.current || !svgWrapRef.current) return;

        const slides = slidesRef.current.filter(Boolean);
        const paths = [inanPathRef.current, labsPathRef.current, swashPathRef.current].filter(
          Boolean
        );
        const isMobile = window.innerWidth < 768;

        gsap.set(slides, { yPercent: 0 });
        // Hide draw progress first WHILE svgWrapRef is still hidden -> zero flash glitch on load
        gsap.set(paths, { drawSVG: "0% 0%" });
        gsap.set(svgWrapRef.current, { autoAlpha: 1, y: 0 });

        const tl = gsap.timeline({ onComplete });

        tl.to(
          inanPathRef.current,
          {
            drawSVG: "0% 100%",
            duration: isMobile ? 0.8 : 0.95,
            ease: "power1.inOut",
          },
          0.18
        ).to(
          labsPathRef.current,
          {
            drawSVG: "0% 100%",
            duration: isMobile ? 0.8 : 0.95,
            ease: "power1.inOut",
          },
          ">-0.04"
        );

        if (swashPathRef.current) {
          tl.to(
            swashPathRef.current,
            {
              drawSVG: "0% 100%",
              duration: 0.4,
              ease: "power2.out",
            },
            ">-0.08"
          );
        }

        // Required 1 second pause after handwriting completes
        tl.to({}, { duration: 1.0 })
          .to(
            svgWrapRef.current,
            { autoAlpha: 0, y: -24, duration: 0.32, ease: "power2.in" },
            ">"
          )
          // 7 Electric Lime panels glide upward one by one
          .to(
            slides,
            {
              yPercent: -100,
              duration: isMobile ? 0.55 : 0.65,
              stagger: isMobile ? 0.085 : 0.11,
              ease: "power4.inOut",
            },
            "<0.06"
          );
      });

      return () => mm.revert();
    },
    { scope: rootRef }
  );

  return (
    <div
      ref={rootRef}
      className="fixed inset-0 z-[100] overflow-hidden select-none"
      aria-label="Loading Inan Labs"
      role="status"
      suppressHydrationWarning
    >
      {/* 7 seamless Electric Lime vertical slides */}
      <div className="absolute inset-0 flex w-full h-full" suppressHydrationWarning>
        {Array.from({ length: SLIDE_COUNT }).map((_, idx) => (
          <div
            key={idx}
            ref={(el) => {
              if (el) slidesRef.current[idx] = el;
            }}
            className="h-full flex-1 will-change-transform"
            style={{
              backgroundColor: "var(--gsap-green)",
              marginRight: idx < SLIDE_COUNT - 1 ? "-1px" : "0",
            }}
            suppressHydrationWarning
          />
        ))}
      </div>

      {/* Starts hidden via inline styles so zero full-text frame flashes before DrawSVG begins */}
      <div
        ref={svgWrapRef}
        className="relative z-10 flex items-center justify-center w-full h-full px-6 pointer-events-none"
        style={{ opacity: 0, visibility: "hidden" }}
        suppressHydrationWarning
      >
        <svg
          viewBox="0 0 580 165"
          className="w-[84vw] max-w-[540px] h-auto overflow-visible"
          shapeRendering="geometricPrecision"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-label="Inan Labs"
        >
          <path
            ref={inanPathRef}
            d={INAN_PATH}
            stroke="#080a09"
            strokeWidth="4.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            ref={labsPathRef}
            d={LABS_PATH}
            stroke="#080a09"
            strokeWidth="4.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            ref={swashPathRef}
            d="M 36 138 Q 290 124 544 134"
            stroke="#080a09"
            strokeWidth="3.2"
            strokeLinecap="round"
            opacity="0.82"
          />
        </svg>
      </div>
    </div>
  );
}
