/**
 * HorizontalScrollJourney — Inan Infinites
 *
 * Combines HorizontalTextReveal + HorizontalStatement into ONE pinned section
 * with a scrubbed GSAP timeline that runs two phases:
 *
 *  Phase 1  (t 0-1.5)  Intro overlay:
 *    - Label fades up
 *    - Headline chars fly in from random left/right + rotation (SplitText)
 *    - Clover bounces in elastically
 *    - Sub-text fades up
 *
 *  Transition (t 1.1-1.4)  Intro fades + scales out
 *
 *  Phase 2  (t 1.5-5)  Horizontal track scrolls left:
 *    - Each word  - slides from +-y + scale + back.out(1.7)
 *    - Each badge - scales from 0 + rotation + back.out(2)
 *    - Shapes     - rotate in + power3.out
 *    - Clovers    - elastic bounce + y offset
 *    Timing derived from offsetLeft so each element enters as it crosses right edge.
 *
 *  Clover fix: transform-box:fill-box + transform-origin:center
 */

"use client";

import React, { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(SplitText, ScrollTrigger);

const CLOVER_D =
  "M181 121h-.5v-1h.5a60 60 0 1 0-60-60v.5h-1V60a60 60 0 1 0-60 60h.5v1H60a60 60 0 1 0 60 60v-.5h1v.5a60 60 0 1 0 60-60Z";

function Clover({ gradId, className = "" }: { size?: number; gradId: string; className?: string }) {
  return (
    <svg
      viewBox="0 0 300 300"
      xmlns="http://www.w3.org/2000/svg"
      className={`w-14 h-14 sm:w-20 sm:h-20 md:w-24 md:h-24 shrink-0 ${className}`}
      style={{ overflow: "visible" }}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="300" y2="300" gradientUnits="userSpaceOnUse">
          <stop offset="0%"   stopColor="#00ff88" />
          <stop offset="45%"  stopColor="#00e5ff" />
          <stop offset="100%" stopColor="#cc00ff" />
        </linearGradient>
      </defs>
      <path
        className="hj-clover"
        d={CLOVER_D}
        fill={`url(#${gradId})`}
        style={{ transformBox: "fill-box", transformOrigin: "center center" }}
      />
    </svg>
  );
}

function Badge({ label, bg, color = "#080a09", rotate = 0, className = "" }: { label: string; bg: string; color?: string; rotate?: number; className?: string }) {
  return (
    <div
      className={`hj-item hj-badge shrink-0 font-sans font-black rounded-2xl px-4 py-1.5 sm:px-6 sm:py-2.5 whitespace-nowrap ${className}`}
      style={{ background: bg, color, fontSize: "clamp(1.05rem, 2.3vw, 2.0rem)", letterSpacing: "-0.02em", transform: `rotate(${rotate}deg)` }}
    >
      {label}
    </div>
  );
}

function Word({ text, outline = false }: { text: string; outline?: boolean }) {
  return (
    <span
      className="hj-item hj-word shrink-0 font-sans font-black uppercase leading-none whitespace-nowrap"
      style={{ fontSize: "clamp(2.4rem, 7.5vw, 7.2rem)", letterSpacing: "-0.04em", color: outline ? "transparent" : "var(--light)", WebkitTextStroke: outline ? "2px var(--light)" : undefined }}
    >
      {text}
    </span>
  );
}

export default function HorizontalScrollJourney() {
  const sectionRef = useRef<HTMLElement>(null);
  const introRef   = useRef<HTMLDivElement>(null);
  const trackRef   = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!sectionRef.current || !introRef.current || !trackRef.current) return;
      const section = sectionRef.current;
      const intro   = introRef.current;
      const track   = trackRef.current;

      // Fix clover spin: transform-box:fill-box makes transform-origin:center
      // resolve to the path's own bounding-box centre — no drift, no corner spinning.
      gsap.set(".hj-clover", { transformBox: "fill-box", transformOrigin: "center center" });
      gsap.to(".hj-clover", { rotation: 360, duration: 16, ease: "none", repeat: -1 });

      const mm = gsap.matchMedia();

      mm.add(
        {
          isMobile: "(max-width: 767px)",
          isDesktop: "(min-width: 768px)",
        },
        (ctx) => {
          const { isMobile } = ctx.conditions ?? { isMobile: false };

          const getPhase2Px = () => Math.max(200, track.scrollWidth - window.innerWidth);
          const getStartX = () => window.innerWidth * (isMobile ? 0.36 : 0.44);
          const getTotalPx = () => {
            const p2 = getPhase2Px();
            return isMobile
              ? Math.max(2400, Math.min(4400, p2 * 1.15 + 750))
              : Math.max(3400, Math.min(6200, p2 * 1.05 + 950));
          };

          // Smooth calm timeline proportions (~24% intro + hold, ~70% horizontal scroll, ~6% settle)
          const P2_START = isMobile ? 1.3 : 1.5;
          const P2_DUR = 3.8;
          const TL_TOTAL = P2_START + P2_DUR + 0.35;

          const splits: SplitText[] = [];
          const allChars: HTMLElement[] = [];
          intro.querySelectorAll<HTMLElement>(".hj-intro-line").forEach((line, lineIdx) => {
            const split = new SplitText(line, { type: "chars", charsClass: "hj-char" });
            splits.push(split);
            split.chars.forEach((char, i) => {
              const sign = i % 2 === 0 ? -1 : 1;
              const xDist = isMobile
                ? sign * gsap.utils.random(90, 210, 1)
                : sign * gsap.utils.random(240, 480, 1);
              const yDist = isMobile
                ? lineIdx % 2 === 0 ? gsap.utils.random(-32, -12, 1) : gsap.utils.random(12, 32, 1)
                : lineIdx % 2 === 0 ? gsap.utils.random(-60, -18, 1) : gsap.utils.random(18, 60, 1);
              const rot = isMobile ? sign * gsap.utils.random(6, 16, 1) : sign * gsap.utils.random(12, 30, 1);
              gsap.set(char, { x: xDist, y: yDist, opacity: 0, rotation: rot, scale: isMobile ? 0.82 : 0.72 });
              allChars.push(char as HTMLElement);
            });
          });

          const p1Badges = Array.from(intro.querySelectorAll<HTMLElement>(".hj-p1-badge"));
          gsap.set(track, { x: getStartX() });

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: section,
              start: "top top",
              end: () => `+=${getTotalPx()}`,
              pin: true,
              pinSpacing: true,
              scrub: isMobile ? 0.9 : 1.25,
              anticipatePin: 1,
              invalidateOnRefresh: true,
            },
          });

          // ── Phase 1: Smooth convergence -> readable hold -> clean exit ──
          tl.to(
            allChars,
            {
              x: 0,
              y: 0,
              opacity: 1,
              rotation: 0,
              scale: 1,
              stagger: { each: isMobile ? 0.015 : 0.02, from: "center" },
              ease: "power3.out",
              duration: isMobile ? 0.48 : 0.55,
            },
            0.05
          );

          tl.to(
            intro.querySelectorAll(".hj-intro-line"),
            {
              scale: 1.02,
              duration: 0.1,
              ease: "sine.inOut",
              yoyo: true,
              repeat: 1,
            },
            isMobile ? 0.55 : 0.65
          );

          const bScale = isMobile ? 0.6 : 1;
          if (p1Badges[0]) tl.from(p1Badges[0], { y: -80 * bScale, opacity: 0, rotation: -26, scale: 0.3, ease: "back.out(1.3)", duration: 0.34 }, 0.16);
          if (p1Badges[1]) tl.from(p1Badges[1], { x: 110 * bScale, opacity: 0, rotation:  20, scale: 0.3, ease: "back.out(1.3)", duration: 0.32 }, 0.22);
          if (p1Badges[2]) tl.from(p1Badges[2], { x: -110 * bScale, opacity: 0, rotation: -15, scale: 0.3, ease: "power3.out",   duration: 0.30 }, 0.28);
          if (p1Badges[3]) tl.from(p1Badges[3], { y:  90 * bScale, opacity: 0, rotation:  12, scale: 0.3, ease: "back.out(1.3)", duration: 0.36 }, 0.34);
          if (p1Badges[4]) tl.from(p1Badges[4], { y:  75 * bScale, opacity: 0, rotation: -10, scale: 0.3, ease: "back.out(1.3)", duration: 0.32 }, 0.40);

          tl.from(
            intro.querySelector(".hj-intro-clover"),
            {
              scale: 0,
              opacity: 0,
              y: isMobile ? -65 : -100,
              rotation: -360,
              ease: "power3.out",
              duration: isMobile ? 0.44 : 0.52,
            },
            0.2
          );

          tl.from(
            intro.querySelector(".hj-sub"),
            { opacity: 0, y: isMobile ? 20 : 28, ease: "power2.out", duration: 0.3 },
            isMobile ? 0.48 : 0.58
          );

          // Hold Phase 1 cleanly on screen so user can read it before it clears
          const fadeOutAt = isMobile ? 1.18 : 1.38;
          tl.to(intro, { opacity: 0, scale: 0.92, y: -40, ease: "power2.inOut", duration: 0.3 }, fadeOutAt);

          // ── Phase 2: Silky-smooth responsive horizontal scroll (all elements guaranteed visible) ──
          tl.fromTo(
            track,
            { x: () => getStartX() },
            { x: () => -getPhase2Px(), ease: "none", duration: P2_DUR },
            P2_START
          );
          tl.to({}, { duration: Math.max(0.2, TL_TOTAL - (P2_START + P2_DUR)) }, P2_START + P2_DUR);

          const vw = window.innerWidth;
          const x0 = getStartX();
          const trackW = Math.max(vw + 400, track.scrollWidth);
          const totalDist = Math.max(1, trackW - vw + x0);

          Array.from(track.querySelectorAll<HTMLElement>(".hj-item")).forEach((item, idx) => {
            // Compute exact normalized scroll fraction when item crosses ~88% of viewport right edge
            const rawEnter = (item.offsetLeft + x0 - vw * 0.88) / totalDist;
            // Clamp inside [0 .. 0.82] so even the final item finishes its entrance cleanly well before hold beat
            const frac = Math.min(0.82, Math.max(0, rawEnter));
            const tStart = P2_START + frac * P2_DUR;
            const yShift = isMobile ? 48 : 76;

            if (item.classList.contains("hj-word")) {
              tl.from(
                item,
                {
                  y: idx % 2 === 0 ? yShift : -yShift,
                  opacity: 0,
                  scale: isMobile ? 0.88 : 0.84,
                  ease: "power3.out",
                  duration: 0.34,
                },
                tStart
              );
            } else if (item.classList.contains("hj-badge")) {
              const dir = idx % 3 === 0 ? -1 : 1;
              tl.from(
                item,
                {
                  y: dir * (isMobile ? 60 : 90),
                  scale: 0.3,
                  rotation: dir * (isMobile ? 16 : 26),
                  opacity: 0,
                  ease: "back.out(1.25)",
                  duration: 0.32,
                },
                tStart
              );
            } else if (item.classList.contains("hj-shape")) {
              tl.from(
                item,
                {
                  scale: 0,
                  opacity: 0,
                  rotation: idx % 2 === 0 ? -75 : 75,
                  ease: "power3.out",
                  duration: 0.26,
                },
                tStart
              );
            } else if (item.classList.contains("hj-clover-wrap")) {
              tl.from(
                item,
                {
                  scale: 0.2,
                  opacity: 0,
                  y: idx % 2 === 0 ? (isMobile ? 60 : 90) : (isMobile ? -60 : -90),
                  ease: "elastic.out(0.95, 0.5)",
                  duration: 0.42,
                },
                tStart
              );
            }
          });

          const onFontsReady = () => ScrollTrigger.refresh();
          document.fonts?.ready?.then(onFontsReady);

          return () => {
            splits.forEach((s) => s.revert());
          };
        }
      );

      return () => mm.revert();
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      id="scroll-journey"
      className="relative bg-[var(--dark)] overflow-hidden"
      style={{ minHeight: "100vh" }}
      aria-label="Scroll journey"
    >
      <div className="absolute inset-0 gsap-grid-bg opacity-20 pointer-events-none" />
      <div className="absolute top-1/3 left-1/4 w-[700px] h-[700px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(0,255,136,0.05) 0%, transparent 70%)", filter: "blur(60px)" }} />
      <div className="absolute bottom-1/3 right-1/4 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(192,0,255,0.06) 0%, transparent 70%)", filter: "blur(60px)" }} />

      {/* ══ PHASE 1: Intro overlay (generous spacing + larger readable typography) ══ */}
      <div ref={introRef} className="absolute inset-0 flex flex-col items-center justify-center gap-7 sm:gap-10 px-5 z-10 pointer-events-none select-none">

        {/* ── Scattered badge pills — animate in around headline */}
        {/* Badge 0: Bold — top-left */}
        <div className="hj-p1-badge absolute top-[15%] sm:top-[16%] left-[5%] sm:left-[8%] font-sans font-black rounded-2xl px-4 py-1.5 sm:px-6 sm:py-2 text-sm sm:text-xl md:text-2xl"
          style={{ background: "#cc00ff", color: "#fff", letterSpacing: "-0.02em", transform: "rotate(-8deg)" }}>Bold</div>
        {/* Badge 1: Visionary — top-right */}
        <div className="hj-p1-badge absolute top-[13%] sm:top-[14%] right-[5%] sm:right-[8%] font-sans font-black rounded-2xl px-4 py-1.5 sm:px-6 sm:py-2 text-sm sm:text-xl md:text-2xl"
          style={{ background: "var(--gsap-teal)", color: "#080a09", letterSpacing: "-0.02em", transform: "rotate(5deg)" }}>Visionary</div>
        {/* Badge 2: Fast — mid-left */}
        <div className="hj-p1-badge absolute top-[46%] left-[3%] sm:left-[4%] -translate-y-1/2 font-sans font-black rounded-2xl px-4 py-1.5 sm:px-6 sm:py-2 text-sm sm:text-xl md:text-2xl"
          style={{ background: "var(--gsap-green)", color: "#080a09", letterSpacing: "-0.02em", transform: "rotate(-5deg)" }}>Fast</div>
        {/* Badge 3: Scalable — bottom-right */}
        <div className="hj-p1-badge absolute bottom-[12%] sm:bottom-[15%] right-[5%] sm:right-[8%] font-sans font-black rounded-2xl px-4 py-1.5 sm:px-6 sm:py-2 text-sm sm:text-xl md:text-2xl"
          style={{ background: "var(--gsap-amber)", color: "#080a09", letterSpacing: "-0.02em", transform: "rotate(7deg)" }}>Scalable</div>
        {/* Badge 4: Global — bottom-left */}
        <div className="hj-p1-badge absolute bottom-[14%] sm:bottom-[18%] left-[5%] sm:left-[10%] font-sans font-black rounded-2xl px-4 py-1.5 sm:px-6 sm:py-2 text-sm sm:text-xl md:text-2xl"
          style={{ background: "var(--gsap-blue)", color: "#080a09", letterSpacing: "-0.02em", transform: "rotate(-4deg)" }}>Global</div>

        <div className="text-center px-2 space-y-1 sm:space-y-2" style={{ overflow: "visible" }}>
          {(["WE BUILD", "THE FUTURE", "TOGETHER."] as const).map((line, i) => (
            <div key={i} className="hj-intro-line font-sans font-black uppercase block"
              style={{ fontSize: "clamp(2.85rem, 10vw, 8.5rem)", letterSpacing: "-0.04em", lineHeight: 0.94, color: i === 1 ? "transparent" : "var(--light)", WebkitTextStroke: i === 1 ? "2.5px var(--gsap-green)" : undefined }}>
              {line}
            </div>
          ))}
        </div>
        <div className="hj-intro-clover py-1"><Clover size={108} gradId="hj-intro-grad" /></div>
        <p className="hj-sub font-mono text-[var(--light)] opacity-70 text-sm sm:text-base md:text-lg max-w-lg text-center leading-relaxed px-4">
          From raw idea to global infrastructure —<br />every line of code is crafted with intention.
        </p>
      </div>

      {/* PHASE 2 — Horizontal track
           Sentence: We  [INAN INFINITES]  create  [emotions]  worth  [solutions.]
           Plain words slide in with blur-to-sharp focus pull.
           Colored boxes bounce/scale in with back eases.
           Clovers + shapes provide visual breathing room.
      */}
      <div ref={trackRef} className="absolute top-0 left-0 flex items-center gap-5 sm:gap-7 md:gap-10"
        style={{ height: "100vh", width: "max-content", paddingLeft: "6vw", paddingRight: "14vw", willChange: "transform" }}>

        {/* ── We ── plain */}
        <Word text="We" />

        {/* ── Inan Labs ── brand centrepiece badge */}
        <div
          className="hj-item hj-badge shrink-0 font-sans font-black rounded-2xl sm:rounded-3xl whitespace-nowrap self-center"
          style={{
            background:    "linear-gradient(130deg, var(--gsap-green) 0%, var(--gsap-teal) 55%, #cc00ff 100%)",
            color:         "#080a09",
            fontSize:      "clamp(1.65rem, 3.8vw, 3.3rem)",
            letterSpacing: "-0.03em",
            padding:       "clamp(0.65rem,1.4vw,1.1rem) clamp(1.4rem,3vw,2.6rem)",
            boxShadow:     "0 0 60px rgba(0,255,136,0.22), inset 0 1px 0 rgba(255,255,255,0.25)",
            transform:     "rotate(-2deg)",
          }}
        >
          Inan Labs
        </div>

        {/* ── Clover 1 ── breathing room after brand */}
        <div className="hj-item hj-clover-wrap shrink-0">
          <Clover size={100} gradId="hj-c1" />
        </div>

        {/* ── create ── plain */}
        <Word text="create" />

        {/* ── emotions ── purple badge */}
        <Badge label="emotions" bg="#cc00ff" color="#fff" rotate={-8} className="" />

        {/* ── Asterisk shape ── */}
        <span
          className="hj-item hj-shape shrink-0 text-[var(--gsap-amber)] select-none"
          style={{ fontSize: "3.5rem", lineHeight: 1 }}
          aria-hidden="true"
        >✳</span>

        {/* ── worth ── outline */}
        <Word text="worth" outline />

        {/* ── Diamond shape ── */}
        <div
          className="hj-item hj-shape shrink-0 self-center bg-[var(--gsap-amber)]"
          style={{ width: 56, height: 56, transform: "rotate(45deg)" }}
          aria-hidden="true"
        />

        {/* ── solutions. ── teal badge */}
        <Badge label="solutions." bg="var(--gsap-teal)" rotate={5} className="" />

        {/* ── Clover 2 ── bridge between sentences */}
        <div className="hj-item hj-clover-wrap shrink-0">
          <Clover size={88} gradId="hj-c2" />
        </div>

        {/* ════════════════════════════════════════════════════════════
            CONTINUES — "We craft technology that moves people."
            Old sentence kept in full; track scrolls on seamlessly.
        ════════════════════════════════════════════════════════════ */}

        {/* ── We ── */}
        <Word text="We" />

        {/* ── Clover 3 ── */}
        <div className="hj-item hj-clover-wrap shrink-0">
          <Clover size={110} gradId="hj-c3" />
        </div>

        {/* ── craft ── */}
        <Word text="craft" />

        {/* ── Fast badge ── green */}
        <Badge label="Fast" bg="var(--gsap-green)" rotate={-8} className="" />

        {/* ── technology ── */}
        <Word text="technology" />

        {/* ── Asterisk ── */}
        <span
          className="hj-item hj-shape shrink-0 text-[var(--gsap-amber)] select-none"
          style={{ fontSize: "3.5rem", lineHeight: 1 }}
          aria-hidden="true"
        >✳</span>

        {/* ── Precise badge ── purple */}
        <Badge label="Precise" bg="#cc00ff" color="#fff" rotate={6} className="" />

        {/* ── that ── outline */}
        <Word text="that" outline />

        {/* ── Diamond ── */}
        <div
          className="hj-item hj-shape shrink-0 self-center bg-[var(--gsap-amber)]"
          style={{ width: 60, height: 60, transform: "rotate(45deg)" }}
          aria-hidden="true"
        />

        {/* ── moves ── */}
        <Word text="moves" />

        {/* ── Alive badge ── teal */}
        <Badge label="Alive" bg="var(--gsap-teal)" rotate={3} className="" />

        {/* ── Clover 4 ── */}
        <div className="hj-item hj-clover-wrap shrink-0">
          <Clover size={96} gradId="hj-c4" />
        </div>

        {/* ── people. ── */}
        <Word text="people." />

        {/* ── Always. badge ── blue, final element */}
        <Badge label="Always." bg="var(--gsap-blue)" rotate={-4} className="" />

      </div>



    </section>
  );
}
