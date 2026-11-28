/**
 * Services Section — Inan Labs ("// What we build" -> "WHAT WE DO")
 *
 * Natural sweeping curved SVG scroll-drawn path modeled on the organic flowing
 * reference layout, strictly rendered in the Inan Labs dark + Electric Lime palette.
 * Maintains true 1:1 curve aspect ratio (no vertical stretching or pinched spirals),
 * with exact centered icon nodes along the line and clean tap/hover tooltips.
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

// Continuous C1-smooth wide sweeping curve in undistorted 1000 x 2150 space
const WINDING_PATH =
  "M 960 55 C 810 65, 635 160, 685 265 C 725 345, 815 280, 725 215 C 610 135, 315 245, 355 445 C 390 615, 505 565, 505 690 C 475 830, 860 760, 865 935 C 870 1095, 675 1075, 615 1015 C 520 920, 325 1030, 390 1200 C 440 1330, 670 1255, 645 1445 C 625 1600, 230 1630, 210 1475 C 192 1345, 345 1350, 355 1495 C 365 1645, 360 1680, 420 1735 C 495 1805, 585 1845, 520 1945 C 440 2065, 220 2075, 45 2085";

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
    xPct: 64.5,
    yPct: 11.2,
    tilt: -8,
    whatItDoes: "Technical SEO, Core Web Vitals optimization, and high-converting digital ad funnels.",
    icon: (
      <svg viewBox="0 0 40 40" className="w-6 h-6 sm:w-9 sm:h-9" fill="none">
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
    xPct: 37.5,
    yPct: 21.2,
    tilt: 6,
    whatItDoes: "Custom Next.js websites, motion interfaces, and edge-fast responsive web apps.",
    icon: (
      <svg viewBox="0 0 40 40" className="w-6 h-6 sm:w-9 sm:h-9" fill="none">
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
    xPct: 50.5,
    yPct: 32.0,
    tilt: -5,
    whatItDoes: "Smooth native-grade iOS and Android apps built with real-time sync and offline care.",
    icon: (
      <svg viewBox="0 0 40 40" className="w-6 h-6 sm:w-9 sm:h-9" fill="none">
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
    xPct: 63.0,
    yPct: 47.0,
    tilt: 7,
    whatItDoes: "Fast GST invoicing, barcode POS billing, ledger tracking, and stock automation.",
    icon: (
      <svg viewBox="0 0 40 40" className="w-6 h-6 sm:w-9 sm:h-9" fill="none">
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
    xPct: 39.5,
    yPct: 56.0,
    tilt: -7,
    whatItDoes: "Tailored internal tools, workflow ERPs, and API integrations engineered to fit your team.",
    icon: (
      <svg viewBox="0 0 40 40" className="w-6 h-6 sm:w-9 sm:h-9" fill="none">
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
    xPct: 62.0,
    yPct: 68.0,
    tilt: 5,
    whatItDoes: "Multi-tenant cloud software with authentication, role permissions, billing, and analytics.",
    icon: (
      <svg viewBox="0 0 40 40" className="w-6 h-6 sm:w-9 sm:h-9" fill="none">
        <rect x="3" y="5" width="34" height="30" rx="8" fill="#080a09" stroke="#9dff2f" strokeWidth="2" />
        <path d="M14 25 H27 A4.5 4.5 0 0 0 27 16.5 A6 6 0 0 0 15.5 14.5 A4.5 4.5 0 0 0 14 25 Z" fill="#9dff2f" fillOpacity="0.22" stroke="#f0f2ef" strokeWidth="1.9" />
      </svg>
    ),
  },
  {
    id: "paas",
    leftWord: "PAAS",
    rightWord: "SOLUTIONS",
    xPct: 42.5,
    yPct: 80.5,
    tilt: -6,
    whatItDoes: "Cloud deployment pipelines, managed container hosting, and auto-scaling infrastructure.",
    icon: (
      <svg viewBox="0 0 40 40" className="w-6 h-6 sm:w-9 sm:h-9" fill="none">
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
    yPct: 91.0,
    tilt: 6,
    whatItDoes: "Full-cycle software design, engineering, deployment, and long-term maintenance under one roof.",
    icon: (
      <svg viewBox="0 0 40 40" className="w-6 h-6 sm:w-9 sm:h-9" fill="none">
        <rect x="4" y="4" width="32" height="32" rx="10" fill="#080a09" stroke="#9dff2f" strokeWidth="2" />
        <path d="M20 9 L22.8 17.2 L31 20 L22.8 22.8 L20 31 L17.2 22.8 L9 20 L17.2 17.2 Z" fill="#9dff2f" />
      </svg>
    ),
  },
];

export default function Services() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackWrapRef = useRef<HTMLDivElement>(null);
  const activePathRef = useRef<SVGPathElement>(null);
  const orbRef = useRef<HTMLDivElement>(null);
  const lastScrollIdxRef = useRef<number>(-1);

  const [reachedIdx, setReachedIdx] = useState<number>(-1);
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  useGSAP(
    () => {
      const path = activePathRef.current;
      const track = trackWrapRef.current;
      if (!path || !track) return;

      const totalLen = path.getTotalLength();
      const mm = gsap.matchMedia();
      gsap.set(path, { drawSVG: "0% 0%" });

      mm.add(
        {
          isMobile: "(max-width: 767px)",
          isDesktop: "(min-width: 768px)",
        },
        (ctx) => {
          const { isMobile } = ctx.conditions ?? { isMobile: false };

          gsap.to(path, {
            drawSVG: "0% 100%",
            ease: "none",
            scrollTrigger: {
              trigger: track,
              start: isMobile ? "top 75%" : "top 68%",
              end: isMobile ? "bottom 68%" : "bottom 72%",
              scrub: isMobile ? 0.5 : 0.75,
              onUpdate: (self) => {
                const p = self.progress;
                const pt = path.getPointAtLength(p * totalLen);

                if (orbRef.current) {
                  orbRef.current.style.left = `${(pt.x / 1000) * 100}%`;
                  orbRef.current.style.top = `${(pt.y / 2150) * 100}%`;
                  orbRef.current.style.opacity = p > 0.01 ? "1" : "0.4";
                }

                const curYPct = (pt.y / 2150) * 100;
                let reached = -1;
                for (let i = 0; i < SERVICE_NODES.length; i++) {
                  if (curYPct >= SERVICE_NODES[i].yPct - 3.5) {
                    reached = i;
                  }
                }
                if (reached !== lastScrollIdxRef.current) {
                  lastScrollIdxRef.current = reached;
                  setReachedIdx(reached);
                }
              },
            },
          });

          const nodes = gsap.utils.toArray<HTMLElement>(".curve-service-node");
          nodes.forEach((node) => {
            gsap.from(node, {
              scale: isMobile ? 0.85 : 0.78,
              opacity: 0,
              y: isMobile ? 14 : 22,
              duration: isMobile ? 0.48 : 0.6,
              ease: "back.out(1.35)",
              scrollTrigger: {
                trigger: node,
                start: "top 92%",
                once: true,
              },
            });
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
      aria-label="What we do — Services"
    >
      <div className="max-w-5xl mx-auto">
        {/* Clean Section Header */}
        <div className="text-center mb-10 sm:mb-16">
          <SectionDivider variant="neon" showTagline={false} />
          <p className="font-mono text-[var(--gsap-green)] text-xs tracking-[0.3em] uppercase mb-3 font-bold">
            {"// What we build"}
          </p>
          <h2
            className="font-sans font-black text-[var(--light)] uppercase"
            style={{
              fontSize: "clamp(2.35rem, 6vw, 4.5rem)",
              letterSpacing: "-0.04em",
              lineHeight: 1.0,
            }}
          >
            WHAT WE <span className="text-transparent" style={{ WebkitTextStroke: "2px var(--gsap-green)" }}>DO</span>
          </h2>
        </div>

        {/* Undistorted Sweeping Winding Path (maintains 1:1 curve aspect ratio on desktop & mobile) */}
        <div
          ref={trackWrapRef}
          className="relative w-full mx-auto aspect-[1000/2150]"
          style={{ maxWidth: "960px" }}
          onClick={(e) => {
            if (e.target === e.currentTarget) setOpenIdx(null);
          }}
        >
          <svg
            viewBox="0 0 1000 2150"
            preserveAspectRatio="xMidYMid meet"
            className="absolute inset-0 w-full h-full overflow-visible pointer-events-none"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            {/* Faded base curve */}
            <path
              d={WINDING_PATH}
              stroke="rgba(157, 255, 47, 0.2)"
              strokeWidth="7.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Scroll-drawn Electric Lime curve */}
            <path
              ref={activePathRef}
              d={WINDING_PATH}
              stroke="var(--gsap-green)"
              strokeWidth="7.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{ filter: "drop-shadow(0 0 10px rgba(157, 255, 47, 0.5))" }}
            />
            {/* Top-right start anchor dot */}
            <circle cx="960" cy="55" r="13" fill="var(--gsap-green)" stroke="#080a09" strokeWidth="4" />
            {/* Bottom-left end anchor dot */}
            <circle cx="45" cy="2085" r="13" fill="var(--gsap-green)" stroke="#080a09" strokeWidth="4" />
          </svg>

          {/* Subtle glowing orb tracing the active curve tip */}
          <div
            ref={orbRef}
            className="absolute -translate-x-1/2 -translate-y-1/2 pointer-events-none z-20 transition-opacity duration-200"
            style={{ left: "96%", top: "2.56%", opacity: 0.4 }}
            aria-hidden="true"
          >
            <div className="w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-[var(--gsap-green)] shadow-[0_0_20px_5px_rgba(157,255,47,0.75)]" />
          </div>

          {/* Interactive Service Nodes centered cleanly by their icon on the curve */}
          {SERVICE_NODES.map((node, i) => {
            const isOpen = openIdx === i;
            const isLit = i <= reachedIdx || isOpen;

            return (
              <div
                key={node.id}
                id={node.id}
                className="curve-service-node absolute -translate-x-1/2 -translate-y-1/2"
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
                  className="group grid grid-cols-[1fr_auto_1fr] items-center gap-1.5 sm:gap-3 whitespace-nowrap cursor-pointer focus:outline-none transition-transform duration-300 hover:scale-105 active:scale-95"
                >
                  <span
                    className={`justify-self-end text-right font-sans font-black uppercase transition-colors duration-300 drop-shadow-[0_2px_10px_rgba(8,10,9,0.95)] ${
                      isLit ? "text-[var(--gsap-green)]" : "text-[var(--gsap-green)]/85"
                    }`}
                    style={{
                      fontSize: "clamp(0.82rem, 2.75vw, 2.05rem)",
                      letterSpacing: "-0.03em",
                      lineHeight: 1,
                    }}
                  >
                    {node.leftWord}
                  </span>

                  <div
                    className={`inline-flex items-center justify-center p-1 sm:p-1.5 rounded-xl bg-[var(--dark)]/95 border transition-all duration-300 shadow-[0_6px_20px_rgba(0,0,0,0.65)] ${
                      isOpen || reachedIdx === i
                        ? "border-[var(--gsap-green)] scale-110 shadow-[0_0_20px_rgba(157,255,47,0.4)]"
                        : "border-[var(--gsap-green)]/45 group-hover:border-[var(--gsap-green)] group-hover:scale-110"
                    }`}
                    style={{ transform: `rotate(${isOpen ? 0 : node.tilt}deg)` }}
                  >
                    {node.icon}
                  </div>

                  <span
                    className="justify-self-start text-left font-sans font-black uppercase text-[var(--light)] drop-shadow-[0_2px_10px_rgba(8,10,9,0.95)]"
                    style={{
                      fontSize: "clamp(0.82rem, 2.75vw, 2.05rem)",
                      letterSpacing: "-0.03em",
                      lineHeight: 1,
                    }}
                  >
                    {node.rightWord}
                  </span>
                </button>

                {/* Minimal inline tooltip on tap/click */}
                {isOpen && (
                  <div
                    className={`absolute left-1/2 -translate-x-1/2 ${
                      i >= SERVICE_NODES.length - 1 ? "bottom-full mb-2.5" : "top-full mt-2.5"
                    } w-[min(270px,78vw)] rounded-xl px-3.5 py-2.5 bg-[#0e120d]/95 backdrop-blur-lg border border-[var(--gsap-green)]/50 shadow-[0_14px_32px_rgba(0,0,0,0.8)] text-center z-50`}
                  >
                    <p className="font-sans text-xs text-[var(--light)]/90 leading-relaxed">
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
