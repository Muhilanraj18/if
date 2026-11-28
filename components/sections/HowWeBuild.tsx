/**
 * How We Build Section — Chapter 2: GSAP Aesthetic
 * 
 * Animated SVG line drawing itself on scroll, connecting process nodes.
 */

"use client";

import React, { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SectionDivider from "@/components/ui/SectionDivider";

gsap.registerPlugin(ScrollTrigger);

const PROCESS_STEPS = [
  { num: "01", title: "DISCOVERY",    eta: "2–3 Days",  output: "System Blueprint & Scope",  desc: "We map the territory. Deep dives into architecture, goals, and constraints.",       side: "left"  },
  { num: "02", title: "PROTOTYPING",  eta: "4–5 Days",  output: "Interactive Clickable Flow", desc: "Rapid iteration. We build disposable prototypes to validate assumptions fast.",      side: "right" },
  { num: "03", title: "ENGINEERING",  eta: "1–3 Weeks", output: "Tested Scalable Codebase",   desc: "Writing code that scales. Clean, modular, and production-ready.",                   side: "left"  },
  { num: "04", title: "DEPLOYMENT",   eta: "Same Day",  output: "Zero-Downtime CI/CD Live",   desc: "Zero-downtime shipping. CI/CD pipelines that let you deploy on Fridays.",           side: "right" },
];

export default function HowWeBuild() {
  const sectionRef = useRef<HTMLElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const [selectedStep, setSelectedStep] = useState<number>(0);

  useGSAP(
    () => {
      // 1. Draw the squiggly line on scroll
      if (pathRef.current) {
        const length = pathRef.current.getTotalLength();
        gsap.set(pathRef.current, { strokeDasharray: length, strokeDashoffset: length });
        
        gsap.to(pathRef.current, {
          strokeDashoffset: 0,
          ease: "none",
          scrollTrigger: {
            trigger: ".process-container",
            start: "top 60%",
            end: "bottom 80%",
            scrub: true,
          }
        });
      }

      // 2. Same left/right alternating x slide-in across desktop and mobile
      const isDesktop = typeof window !== "undefined" && window.innerWidth >= 768;
      const nodes = gsap.utils.toArray(".process-node") as HTMLElement[];
      nodes.forEach((node, i) => {
        const step = PROCESS_STEPS[i];
        const offset = isDesktop ? 50 : 28;
        gsap.from(node, {
          x: step.side === "left" ? -offset : offset,
          opacity: 0,
          duration: 0.75,
          ease: "back.out(1.5)",
          scrollTrigger: {
            trigger: node,
            start: "top 92%",
            once: true,
          },
        });
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="process"
      className="section-container bg-[var(--dark-surface)] py-32 px-6 relative overflow-hidden"
    >
      <div className="max-w-4xl mx-auto relative z-10">
        
        {/* Header */}
        <div className="text-center mb-20">
          <SectionDivider variant="cream" showTagline={false} />
          <p className="font-mono text-[var(--gsap-green)] text-xs tracking-[0.3em] uppercase mb-4 font-bold">
            {"// The Pipeline"}
          </p>
          <h2 className="font-sans font-black text-[var(--light)] text-4xl md:text-6xl uppercase tracking-tighter">
            How We Build
          </h2>
        </div>

        {/* Process Flow */}
        <div className="process-container relative mt-16 pb-16">
          
          {/* Background Curved SVG Line (more expressive bend & sweep, shared across desktop & mobile) */}
          <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-[140px] sm:w-[190px] md:w-[240px] -z-10">
            <svg width="100%" height="100%" viewBox="0 0 240 800" preserveAspectRatio="none">
              <path
                d="M120,0 C120,85 22,135 22,235 C22,345 218,385 218,495 C218,605 28,645 64,735 C86,782 120,790 120,800"
                fill="none"
                stroke="var(--dark-border)"
                strokeWidth="4.5"
                strokeLinecap="round"
              />
              <path
                ref={pathRef}
                d="M120,0 C120,85 22,135 22,235 C22,345 218,385 218,495 C218,605 28,645 64,735 C86,782 120,790 120,800"
                fill="none"
                stroke="var(--gsap-green)"
                strokeWidth="4.5"
                strokeLinecap="round"
                style={{ filter: "drop-shadow(0 0 10px rgba(157,255,47,0.55))" }}
              />
            </svg>
          </div>

          <div className="flex flex-col gap-14 md:gap-28">
            {PROCESS_STEPS.map((step, idx) => {
              const isSelected = selectedStep === idx;
              return (
                <div
                  key={step.num}
                  onClick={() => setSelectedStep(idx)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setSelectedStep(idx);
                    }
                  }}
                  aria-pressed={isSelected}
                  className={`process-node flex flex-row items-center gap-0 cursor-pointer focus:outline-none ${
                    step.side === "left"
                      ? "pr-[10%] sm:pr-[32%] md:pr-[52%]"
                      : "pl-[10%] sm:pl-[32%] md:pl-[52%] flex-row-reverse"
                  }`}
                >
                  {/* Node Dot / Number */}
                  <div className={`relative ${step.side === "left" ? "-mr-3.5 md:-mr-5" : "-ml-3.5 md:-ml-5"} z-10 shrink-0`}>
                    <div
                      className={`w-11 h-11 md:w-14 md:h-14 rounded-full flex items-center justify-center font-mono font-black text-sm md:text-base transition-all duration-300 ${
                        isSelected ? "scale-110" : ""
                      }`}
                      style={{
                        background: isSelected
                          ? "var(--gsap-green)"
                          : "linear-gradient(145deg, rgba(157,255,47,0.16) 0%, rgba(157,255,47,0.05) 100%)",
                        color: isSelected ? "#080a09" : "var(--gsap-green)",
                        border: "1.5px solid rgba(157,255,47,0.55)",
                        boxShadow: isSelected
                          ? "0 0 22px rgba(157,255,47,0.65)"
                          : "inset 0 2px 0 rgba(255,255,255,0.45), inset 0 -1px 0 rgba(0,0,0,0.25), 0 4px 16px rgba(157,255,47,0.18), 0 10px 28px rgba(0,0,0,0.35)",
                      }}
                    >
                      {step.num}
                    </div>
                  </div>

                  {/* Clay Content Panel */}
                  <div
                    className={`clay-card process-card w-full group transition-all duration-300 ${
                      isSelected ? "!border-[var(--gsap-green)]/70 shadow-[0_0_28px_rgba(157,255,47,0.16)]" : ""
                    }`}
                    style={{ borderRadius: 20 }}
                  >
                    {/* Header strip */}
                    <div
                      className="px-5 py-3.5 md:px-6 md:py-4 flex items-center justify-between"
                      style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}
                    >
                      <h3
                        className={`font-sans font-black text-lg md:text-xl uppercase tracking-tight transition-colors duration-300 ${
                          isSelected ? "text-[var(--gsap-green)]" : "text-[var(--light)] group-hover:text-[var(--gsap-green)]"
                        }`}
                      >
                        {step.title}
                      </h3>
                      <span
                        className={`font-mono text-[10px] tracking-widest uppercase transition-opacity duration-300 ${
                          isSelected ? "opacity-100" : "opacity-55 group-hover:opacity-100"
                        }`}
                        style={{ color: "var(--gsap-green)" }}
                      >
                        {step.eta}
                      </span>
                    </div>
                    {/* Body */}
                    <div className="px-5 py-3.5 md:px-6 md:py-4 space-y-2.5">
                      <p className="font-mono text-sm text-[var(--light)] opacity-70 leading-relaxed">
                        {step.desc}
                      </p>
                      <div
                        className={`flex items-center justify-between pt-2 border-t border-white/10 font-mono text-[11px] transition-colors ${
                          isSelected ? "text-[var(--gsap-green)]" : "text-[var(--light)]/45"
                        }`}
                      >
                        <span>{step.output}</span>
                        <span>{isSelected ? "ACTIVE ●" : "TAP"}</span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}

