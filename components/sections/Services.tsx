/**
 * Services Section — Inan Labs ("// What we build" -> "WHAT WE DO")
 *
 * Smooth, high-FPS scroll-drawn sweeping Electric Lime path with zero per-frame
 * React re-renders or heavy SVG drop-shadow filters. Large display typography and
 * icon badges across mobile & desktop, popping in cleanly one-by-one as you scroll.
 */

"use client";

import React, { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import SectionDivider from "@/components/ui/SectionDivider";
import { trackMetaEvent } from "@/components/MetaPixel";

gsap.registerPlugin(ScrollTrigger, DrawSVGPlugin);

// Wide sweeping organic curve in 1000 x 2400 space — keeps nodes safely inside [430..605] so large labels never clip on mobile
const WINDING_PATH =
  "M 960 55 C 790 60, 560 155, 625 270 C 670 350, 775 280, 665 205 C 510 100, 310 260, 420 490 C 480 610, 485 560, 495 745 C 510 950, 885 835, 875 1045 C 865 1225, 635 1210, 565 1135 C 470 1030, 195 1140, 325 1350 C 415 1495, 685 1390, 625 1605 C 575 1785, 165 1825, 155 1655 C 145 1510, 325 1505, 345 1675 C 365 1845, 375 1895, 465 1965 C 565 2045, 630 2090, 515 2185 C 415 2270, 220 2310, 45 2330";

interface ServiceNode {
  id: string;
  leftWord: string;
  rightWord: string;
  xPct: number;
  yPct: number;
  tilt: number;
  whatItDoes: string;
  icon: React.ReactNode;
}

const SERVICE_NODES: ServiceNode[] = [
  {
    id: "seo-marketing",
    leftWord: "SEO &",
    rightWord: "MARKETING",
    xPct: 58.0,
    yPct: 11.2,
    tilt: -8,
    whatItDoes: "Technical SEO, Core Web Vitals optimization, and high-converting digital ad funnels.",
    icon: (
      <svg viewBox="0 0 40 40" className="w-8 h-8 sm:w-11 sm:h-11 md:w-13 md:h-13" fill="none">
        <rect x="3" y="3" width="34" height="34" rx="9" fill="#080a09" stroke="#9dff2f" strokeWidth="2" />
        <circle cx="18" cy="18" r="7" stroke="#9dff2f" strokeWidth="2.4" />
        <path d="M23.5 23.5 L30 30" stroke="#00e5c9" strokeWidth="2.8" strokeLinecap="round" />
        <path d="M14 19 L17 16 L19.5 18.5 L23 14" stroke="#f0f2ef" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    id: "web-dev",
    leftWord: "WEB",
    rightWord: "DEVELOPMENT",
    xPct: 45.0,
    yPct: 21.8,
    tilt: 6,
    whatItDoes: "Custom Next.js websites, motion interfaces, and edge-fast responsive web apps.",
    icon: (
      <svg viewBox="0 0 40 40" className="w-8 h-8 sm:w-11 sm:h-11 md:w-13 md:h-13" fill="none">
        <rect x="3" y="6" width="34" height="28" rx="7" fill="#080a09" stroke="#9dff2f" strokeWidth="2" />
        <line x1="3" y1="14" x2="37" y2="14" stroke="#9dff2f" strokeWidth="1.8" />
        <circle cx="9" cy="10" r="1.4" fill="#9dff2f" />
        <circle cx="14" cy="10" r="1.4" fill="#00e5c9" />
        <path d="M16 20 L12 24 L16 28 M24 20 L28 24 L24 28" stroke="#f0f2ef" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    id: "app-dev",
    leftWord: "APP",
    rightWord: "DEVELOPMENT",
    xPct: 49.5,
    yPct: 32.5,
    tilt: -5,
    whatItDoes: "Smooth native-grade iOS and Android apps built with real-time sync and offline care.",
    icon: (
      <svg viewBox="0 0 40 40" className="w-8 h-8 sm:w-11 sm:h-11 md:w-13 md:h-13" fill="none">
        <rect x="10" y="3" width="20" height="34" rx="5" fill="#080a09" stroke="#9dff2f" strokeWidth="2" />
        <rect x="14" y="8" width="12" height="19" rx="2" fill="#9dff2f" fillOpacity="0.22" stroke="#00e5c9" strokeWidth="1.5" />
        <circle cx="20" cy="31.5" r="1.6" fill="#9dff2f" />
      </svg>
    ),
  },
  {
    id: "billing",
    leftWord: "BILLING",
    rightWord: "SOFTWARE",
    xPct: 56.5,
    yPct: 47.2,
    tilt: 7,
    whatItDoes: "Fast GST invoicing, barcode POS billing, ledger tracking, and stock automation.",
    icon: (
      <svg viewBox="0 0 40 40" className="w-8 h-8 sm:w-11 sm:h-11 md:w-13 md:h-13" fill="none">
        <path d="M8 5 H32 V35 L27 32 L23 35 L20 32 L17 35 L13 32 L8 35 Z" fill="#080a09" stroke="#9dff2f" strokeWidth="2" strokeLinejoin="round" />
        <line x1="14" y1="13" x2="26" y2="13" stroke="#f0f2ef" strokeWidth="2" strokeLinecap="round" />
        <line x1="14" y1="19" x2="26" y2="19" stroke="#9dff2f" strokeWidth="2" strokeLinecap="round" />
        <line x1="14" y1="25" x2="21" y2="25" stroke="#00e5c9" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: "custom-software",
    leftWord: "CUSTOM",
    rightWord: "SOFTWARE",
    xPct: 44.5,
    yPct: 57.5,
    tilt: -7,
    whatItDoes: "Tailored internal tools, workflow ERPs, and API integrations engineered to fit your team.",
    icon: (
      <svg viewBox="0 0 40 40" className="w-8 h-8 sm:w-11 sm:h-11 md:w-13 md:h-13" fill="none">
        <polygon points="20,4 35,12 35,28 20,36 5,28 5,12" fill="#080a09" stroke="#9dff2f" strokeWidth="2" strokeLinejoin="round" />
        <path d="M5 12 L20 20 L35 12 M20 20 V36" stroke="#00e5c9" strokeWidth="1.8" />
        <circle cx="20" cy="20" r="3" fill="#9dff2f" />
      </svg>
    ),
  },
  {
    id: "saas",
    leftWord: "SAAS",
    rightWord: "PLATFORMS",
    xPct: 58.0,
    yPct: 68.0,
    tilt: 5,
    whatItDoes: "Multi-tenant cloud software with authentication, role permissions, billing, and analytics.",
    icon: (
      <svg viewBox="0 0 40 40" className="w-8 h-8 sm:w-11 sm:h-11 md:w-13 md:h-13" fill="none">
        <rect x="3" y="5" width="34" height="30" rx="8" fill="#080a09" stroke="#9dff2f" strokeWidth="2" />
        <path d="M14 25 H27 A4.5 4.5 0 0 0 27 16.5 A6 6 0 0 0 15.5 14.5 A4.5 4.5 0 0 0 14 25 Z" fill="#9dff2f" fillOpacity="0.22" stroke="#f0f2ef" strokeWidth="1.9" />
      </svg>
    ),
  },
  {
    id: "paas",
    leftWord: "PAAS",
    rightWord: "SOLUTIONS",
    xPct: 46.5,
    yPct: 81.8,
    tilt: -6,
    whatItDoes: "Cloud deployment pipelines, managed container hosting, and auto-scaling infrastructure.",
    icon: (
      <svg viewBox="0 0 40 40" className="w-8 h-8 sm:w-11 sm:h-11 md:w-13 md:h-13" fill="none">
        <rect x="5" y="6" width="30" height="11" rx="4" fill="#080a09" stroke="#9dff2f" strokeWidth="2" />
        <rect x="5" y="23" width="30" height="11" rx="4" fill="#080a09" stroke="#00e5c9" strokeWidth="2" />
        <circle cx="11" cy="11.5" r="2" fill="#9dff2f" />
        <circle cx="11" cy="28.5" r="2" fill="#00e5c9" />
        <line x1="17" y1="11.5" x2="29" y2="11.5" stroke="#f0f2ef" strokeWidth="1.8" strokeLinecap="round" />
        <line x1="17" y1="28.5" x2="29" y2="28.5" stroke="#f0f2ef" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: "all-software",
    leftWord: "ALL SOFTWARE",
    rightWord: "SERVICES",
    xPct: 50.0,
    yPct: 91.5,
    tilt: 6,
    whatItDoes: "Full-cycle software design, engineering, deployment, and long-term maintenance under one roof.",
    icon: (
      <svg viewBox="0 0 40 40" className="w-8 h-8 sm:w-11 sm:h-11 md:w-13 md:h-13" fill="none">
        <rect x="4" y="4" width="32" height="32" rx="10" fill="#080a09" stroke="#9dff2f" strokeWidth="2" />
        <path d="M20 9 L22.8 17.2 L31 20 L22.8 22.8 L20 31 L17.2 22.8 L9 20 L17.2 17.2 Z" fill="#9dff2f" />
      </svg>
    ),
  },
];

export default function Services() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackWrapRef = useRef<HTMLDivElement>(null);
  const glowPathRef = useRef<SVGPathElement>(null);
  const activePathRef = useRef<SVGPathElement>(null);
  const orbRef = useRef<HTMLDivElement>(null);

  const [openIdx, setOpenIdx] = useState<number | null>(null);

  useGSAP(
    () => {
      const path = activePathRef.current;
      const glowPath = glowPathRef.current;
      const track = trackWrapRef.current;
      if (!path || !track) return;

      const totalLen = path.getTotalLength();
      const mm = gsap.matchMedia();
      const drawTargets = [path, glowPath].filter(Boolean) as SVGPathElement[];
      gsap.set(drawTargets, { drawSVG: "0% 0%" });

      mm.add(
        {
          isMobile: "(max-width: 767px)",
          isDesktop: "(min-width: 768px)",
        },
        (ctx) => {
          const { isMobile } = ctx.conditions ?? { isMobile: false };

          // Pure GPU-light line draw + glowing tip tracker (zero React setState on scroll!)
          gsap.to(drawTargets, {
            drawSVG: "0% 100%",
            ease: "none",
            scrollTrigger: {
              trigger: track,
              start: isMobile ? "top 75%" : "top 68%",
              end: isMobile ? "bottom 65%" : "bottom 72%",
              scrub: isMobile ? 0.35 : 0.65,
              onUpdate: (self) => {
                if (!orbRef.current) return;
                const pt = path.getPointAtLength(self.progress * totalLen);
                orbRef.current.style.left = `${(pt.x / 1000) * 100}%`;
                orbRef.current.style.top = `${(pt.y / 2400) * 100}%`;
                orbRef.current.style.opacity = self.progress > 0.01 ? "1" : "0.4";
              },
            },
          });

          // Sequential one-by-one elastic pop-in for every service milestone as it scrolls into view
          const nodes = gsap.utils.toArray<HTMLElement>(".curve-service-node");
          nodes.forEach((node) => {
            const iconBox = node.querySelector<HTMLElement>(".curve-node-icon");
            const leftW = node.querySelector<HTMLElement>(".curve-word-left");
            const rightW = node.querySelector<HTMLElement>(".curve-word-right");

            const tl = gsap.timeline({
              scrollTrigger: {
                trigger: node,
                start: isMobile ? "top 86%" : "top 82%",
                once: true,
              },
            });

            tl.from(
              node,
              {
                scale: 0.45,
                opacity: 0,
                y: isMobile ? 22 : 34,
                duration: isMobile ? 0.5 : 0.62,
                ease: "back.out(1.65)",
              },
              0
            );

            if (iconBox) {
              tl.from(
                iconBox,
                {
                  scale: 0.3,
                  rotation: "+=28",
                  duration: isMobile ? 0.48 : 0.58,
                  ease: "back.out(1.9)",
                },
                0.04
              );
            }

            if (leftW) {
              tl.from(leftW, { x: isMobile ? -12 : -22, opacity: 0, duration: 0.42, ease: "power3.out" }, 0.06);
            }
            if (rightW) {
              tl.from(rightW, { x: isMobile ? 12 : 22, opacity: 0, duration: 0.42, ease: "power3.out" }, 0.06);
            }
          });
        }
      );

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="services"
      className="section-container bg-[var(--dark)] py-20 sm:py-32 px-3 sm:px-6 overflow-hidden relative"
      aria-label="What we build — Services"
    >
      <div className="max-w-5xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12 sm:mb-16">
          <SectionDivider variant="neon" showTagline={false} />
          <p className="font-mono text-[var(--gsap-green)] text-xs tracking-[0.3em] uppercase mb-3 font-bold">
            {"// What we build"}
          </p>
          <h2
            className="font-sans font-black text-[var(--light)] uppercase"
            style={{
              fontSize: "clamp(2.6rem, 6.5vw, 4.8rem)",
              letterSpacing: "-0.04em",
              lineHeight: 1.0,
            }}
          >
            WHAT WE <span className="text-transparent" style={{ WebkitTextStroke: "2px var(--gsap-green)" }}>DO</span>
          </h2>
        </div>

        {/* Undistorted Sweeping Curve (large readable typography + icons on both mobile & desktop) */}
        <div
          ref={trackWrapRef}
          className="relative w-full mx-auto aspect-[1000/2400]"
          style={{ maxWidth: "960px" }}
          onClick={(e) => {
            if (e.target === e.currentTarget) setOpenIdx(null);
          }}
        >
          <svg
            viewBox="0 0 1000 2400"
            preserveAspectRatio="xMidYMid meet"
            className="absolute inset-0 w-full h-full overflow-visible pointer-events-none"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            {/* Faded base guide curve */}
            <path
              d={WINDING_PATH}
              stroke="rgba(157, 255, 47, 0.16)"
              strokeWidth="8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Fast vector halo stroke (replaces expensive per-frame SVG filter drop-shadow on mobile) */}
            <path
              ref={glowPathRef}
              d={WINDING_PATH}
              stroke="rgba(157, 255, 47, 0.22)"
              strokeWidth="18"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Sharp active scroll-drawn Electric Lime curve */}
            <path
              ref={activePathRef}
              d={WINDING_PATH}
              stroke="var(--gsap-green)"
              strokeWidth="8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Top-right start & bottom-left end anchor dots */}
            <circle cx="960" cy="55" r="14" fill="var(--gsap-green)" stroke="#080a09" strokeWidth="4" />
            <circle cx="45" cy="2330" r="14" fill="var(--gsap-green)" stroke="#080a09" strokeWidth="4" />
          </svg>

          {/* Glowing orb tracking curve tip */}
          <div
            ref={orbRef}
            className="absolute -translate-x-1/2 -translate-y-1/2 pointer-events-none z-20 will-change-transform"
            style={{ left: "96%", top: "2.29%", opacity: 0.4 }}
            aria-hidden="true"
          >
            <div className="w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-[var(--gsap-green)] shadow-[0_0_18px_4px_rgba(157,255,47,0.75)]" />
          </div>

          {/* Large Responsive Service Nodes popping one by one */}
          {SERVICE_NODES.map((node, i) => {
            const isOpen = openIdx === i;

            return (
              <div
                key={node.id}
                id={node.id}
                className="curve-service-node absolute -translate-x-1/2 -translate-y-1/2 will-change-transform"
                style={{
                  left: `${node.xPct}%`,
                  top: `${node.yPct}%`,
                  zIndex: isOpen ? 40 : 20,
                }}
              >
                <button
                  type="button"
                  onClick={() => {
                    const next = isOpen ? null : i;
                    setOpenIdx(next);
                    if (next !== null) {
                      trackMetaEvent("ViewContent", {
                        content_name: `${node.leftWord} ${node.rightWord}`,
                        content_category: "Services",
                      });
                    }
                  }}
                  aria-expanded={isOpen}
                  className="group inline-flex items-center gap-2 sm:gap-3.5 whitespace-nowrap cursor-pointer focus:outline-none transition-transform duration-300 hover:scale-105 active:scale-95"
                >
                  <span
                    className="curve-word-left font-sans font-black uppercase text-[var(--gsap-green)] drop-shadow-[0_2px_10px_rgba(8,10,9,0.95)]"
                    style={{
                      fontSize: "clamp(1.18rem, 4.3vw, 2.95rem)",
                      letterSpacing: "-0.035em",
                      lineHeight: 1,
                    }}
                  >
                    {node.leftWord}
                  </span>

                  <div
                    className={`curve-node-icon inline-flex items-center justify-center p-1.5 sm:p-2 rounded-xl sm:rounded-2xl bg-[var(--dark)]/95 border transition-all duration-300 shadow-[0_8px_22px_rgba(0,0,0,0.68)] ${
                      isOpen
                        ? "border-[var(--gsap-green)] scale-110 shadow-[0_0_24px_rgba(157,255,47,0.45)]"
                        : "border-[var(--gsap-green)]/55 group-hover:border-[var(--gsap-green)] group-hover:scale-110"
                    }`}
                    style={{ transform: `rotate(${isOpen ? 0 : node.tilt}deg)` }}
                  >
                    {node.icon}
                  </div>

                  <span
                    className="curve-word-right font-sans font-black uppercase text-[var(--light)] drop-shadow-[0_2px_10px_rgba(8,10,9,0.95)]"
                    style={{
                      fontSize: "clamp(1.18rem, 4.3vw, 2.95rem)",
                      letterSpacing: "-0.035em",
                      lineHeight: 1,
                    }}
                  >
                    {node.rightWord}
                  </span>
                </button>

                {isOpen && (
                  <div
                    className={`absolute left-1/2 -translate-x-1/2 ${
                      i >= SERVICE_NODES.length - 1 ? "bottom-full mb-3" : "top-full mt-3"
                    } w-[min(290px,80vw)] rounded-xl px-4 py-3 bg-[#0e120d]/95 backdrop-blur-lg border border-[var(--gsap-green)]/55 shadow-[0_14px_32px_rgba(0,0,0,0.85)] text-center z-50`}
                  >
                    <p className="font-sans text-xs sm:text-sm text-[var(--light)]/90 leading-relaxed">
                      {node.whatItDoes}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
