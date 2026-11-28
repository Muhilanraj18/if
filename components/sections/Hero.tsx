/**
 * Hero Section — Inan Labs
 *
 * Restores the exact original Hero SplitText hover choreography & wave texture
 * crossfade (`web03.webp` + `BG_IMAGES` at `opacity: 1` with `mixBlendMode: "multiply"`),
 * with no radial color gradient on hover, no scattered small background text,
 * and bold skeleton outline letters in the website palette (`#9dff2f`, `#00e5c9`, `#c026ff`).
 */

"use client";

import React, { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { CustomEase } from "gsap/CustomEase";

gsap.registerPlugin(SplitText, CustomEase);

// ── Background images per state ──────────────────────────────────────────────
const BG_IMAGES: Record<string, string> = {
  default:  "https://assets.codepen.io/7558/wave-bg-001.webp",
  focus:    "https://assets.codepen.io/7558/wave-bg-002.webp",
  presence: "https://assets.codepen.io/7558/wave-bg-003.webp",
  feel:     "https://assets.codepen.io/7558/wave-bg-004.webp",
};

// ── Rows strictly in website palette ─────────────────────────────────────────
const ROWS = [
  { id: "focus",    label: "FOCUS",    color: "var(--gsap-green)" },
  { id: "presence", label: "PRESENCE", color: "var(--gsap-teal)" },
  { id: "feel",     label: "FEEL",     color: "var(--gsap-purple)" },
];

export default function Hero({ preloaderDone = true }: { preloaderDone?: boolean }) {
  const sectionRef   = useRef<HTMLElement>(null);
  const bgDefaultRef = useRef<HTMLDivElement>(null);
  const bgFocusRef   = useRef<HTMLDivElement>(null);
  const bgPresRef    = useRef<HTMLDivElement>(null);
  const bgFeelRef    = useRef<HTMLDivElement>(null);

  // State refs — avoid React re-renders inside GSAP callbacks
  const activeRowRef = useRef<string | null>(null);
  const inTransition = useRef(false);
  const splitTexts   = useRef<Record<string, SplitText>>({});
  const charWidths   = useRef<Record<string, { normal: number[]; wide: number[] }>>({});

  const setupChars = () => {
    ROWS.forEach((row, idx) => {
      const el = document.getElementById(`hero-text-${row.id}`) as HTMLElement | null;
      if (!el) return;

      if (splitTexts.current[row.id]) {
        splitTexts.current[row.id].revert();
      }

      const split = new SplitText(el, {
        type: "chars" as const,
        charsClass: `hero-char hero-char-${row.id}`,
        reduceWhiteSpace: false,
      });

      splitTexts.current[row.id] = split;

      // Measure natural + wide widths (exact original ratios)
      const natural: number[] = [];
      const wide: number[] = [];
      const fontSize = parseFloat(window.getComputedStyle(el).fontSize || "40");
      const ratio = fontSize / 160;
      const isMobile = window.innerWidth < 768;

      split.chars.forEach((char) => {
        const cEl = char as HTMLElement;
        const w = Math.ceil(cEl.offsetWidth);
        natural.push(w);
        const wideW = isMobile ? Math.ceil(w * 1.25) : Math.max(Math.ceil(w * 1.8), Math.ceil(85 * ratio));
        wide.push(wideW);
      });
      charWidths.current[row.id] = { normal: natural, wide };

      // Inner span for translateX glide effect
      split.chars.forEach((char, ci) => {
        const hEl = char as HTMLElement;
        const txt = hEl.textContent || "";
        hEl.textContent = "";
        const inner = document.createElement("span");
        inner.className = "hero-char-inner";
        inner.textContent = txt;
        inner.style.cssText = "display:inline-block;transform:translate3d(0,0,0);";
        hEl.appendChild(inner);
        hEl.style.width = `${natural[ci]}px`;
        hEl.style.maxWidth = `${natural[ci]}px`;
      });

      el.style.visibility = "visible";

      gsap.fromTo(
        split.chars,
        { opacity: 0, filter: "blur(15px)", willChange: "opacity, filter, transform" },
        {
          opacity: 1,
          filter: "blur(0px)",
          duration: 0.8,
          stagger: 0.08,
          ease: "customEase",
          delay: 0.2 + 0.12 * idx,
        }
      );
    });
  };

  useGSAP(
    () => {
      if (!preloaderDone) return;

      CustomEase.create("customEase", "0.86, 0, 0.07, 1");
      CustomEase.create("mouseEase", "0.25, 0.1, 0.25, 1");

      setupChars();

      const parallaxEls = sectionRef.current?.querySelectorAll<HTMLElement>("[data-parallax]");
      const onMove = (e: MouseEvent) => {
        if (window.innerWidth < 768) return;
        const cx = window.innerWidth / 2;
        const cy = window.innerHeight / 2;
        const ox = (e.clientX - cx) / cx;
        const oy = (e.clientY - cy) / cy;
        parallaxEls?.forEach((el) => {
          const s = parseFloat(el.dataset.parallax ?? "0.02");
          gsap.to(el, { x: ox * 100 * s, y: oy * 50 * s, duration: 1.0, ease: "mouseEase", overwrite: "auto" });
        });
      };
      const onLeave = () => {
        parallaxEls?.forEach((el) => gsap.to(el, { x: 0, y: 0, duration: 1.5, ease: "customEase" }));
      };
      sectionRef.current?.addEventListener("mousemove", onMove);
      sectionRef.current?.addEventListener("mouseleave", onLeave);

      let resizeTimeout: NodeJS.Timeout;
      const onResize = () => {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(() => {
          setupChars();
        }, 200);
      };
      window.addEventListener("resize", onResize);

      return () => {
        sectionRef.current?.removeEventListener("mousemove", onMove);
        sectionRef.current?.removeEventListener("mouseleave", onLeave);
        window.removeEventListener("resize", onResize);
        clearTimeout(resizeTimeout);
      };
    },
    { scope: sectionRef, dependencies: [preloaderDone] }
  );

  function switchBg(id: string) {
    const map: Record<string, React.RefObject<HTMLDivElement | null>> = {
      default:  bgDefaultRef,
      focus:    bgFocusRef,
      presence: bgPresRef,
      feel:     bgFeelRef,
    };
    Object.entries(map).forEach(([key, ref]) => {
      gsap.to(ref.current, { opacity: key === id ? 1 : 0, duration: 0.8, ease: "power2.inOut" });
    });
  }

  function activateRow(rowId: string) {
    if (activeRowRef.current === rowId || inTransition.current) return;
    inTransition.current = true;

    const prev = activeRowRef.current;
    activeRowRef.current = rowId;

    if (prev && splitTexts.current[prev]) {
      const prevEl = document.getElementById(`hero-text-${prev}`);
      prevEl?.removeAttribute("data-active");
      const prevChars  = splitTexts.current[prev].chars;
      const prevInners = prevChars.map((c: Element) => c.querySelector(".hero-char-inner")).filter(Boolean);
      const w = charWidths.current[prev];
      gsap.to(prevChars, { width: (i: number) => w?.normal[i] ?? 40, maxWidth: (i: number) => w?.normal[i] ?? 40, duration: 0.5, stagger: 0.02, ease: "customEase", overwrite: "auto" });
      gsap.to(prevInners, { x: 0, duration: 0.5, stagger: 0.02, ease: "customEase", overwrite: "auto" });
    }

    const rowEl = document.getElementById(`hero-text-${rowId}`);
    rowEl?.setAttribute("data-active", "true");

    const chars  = splitTexts.current[rowId]?.chars ?? [];
    const inners = chars.map((c: Element) => c.querySelector(".hero-char-inner")).filter(Boolean);
    const w2     = charWidths.current[rowId];
    const isMobile = typeof window !== "undefined" && window.innerWidth < 768;
    const fontSize = parseFloat(rowEl ? window.getComputedStyle(rowEl).fontSize : "160");
    const ratio  = fontSize / 160;
    const xShift = isMobile ? 0 : -35 * ratio;

    const tl = gsap.timeline({
      onComplete: () => { inTransition.current = false; },
    });
    tl.to(chars,  { width: (i: number) => w2?.wide[i] ?? 60, maxWidth: (i: number) => w2?.wide[i] ?? 60, duration: 0.6, stagger: 0.03, ease: "customEase", overwrite: "auto" }, 0);
    tl.to(inners, { x: xShift, duration: 0.6, stagger: 0.03, ease: "customEase", overwrite: "auto" }, 0.04);

    switchBg(rowId);
  }

  function deactivateRow(rowId: string) {
    if (activeRowRef.current !== rowId) return;
    inTransition.current = false;
    activeRowRef.current = null;

    const rowEl = document.getElementById(`hero-text-${rowId}`);
    rowEl?.removeAttribute("data-active");

    const chars  = splitTexts.current[rowId]?.chars ?? [];
    const inners = chars.map((c: Element) => c.querySelector(".hero-char-inner")).filter(Boolean);
    const w      = charWidths.current[rowId];
    gsap.to(inners, { x: 0, duration: 0.5, stagger: 0.02, ease: "customEase", overwrite: "auto" });
    gsap.to(chars,  { width: (i: number) => w?.normal[i] ?? 40, maxWidth: (i: number) => w?.normal[i] ?? 40, duration: 0.5, stagger: 0.02, ease: "customEase", overwrite: "auto" });

    switchBg("default");
  }

  const handleRowClick = (rowId: string) => {
    if (activeRowRef.current === rowId) {
      deactivateRow(rowId);
    } else {
      activateRow(rowId);
    }
  };

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="section-container relative"
      style={{ minHeight: "100vh", overflow: "hidden", background: "var(--dark)" }}
    >
      {/* ── Frame bg (exact old wave canvas) ── */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: "url(https://assets.codepen.io/7558/web03.webp)",
          backgroundSize: "cover",
          backgroundPosition: "center",
          zIndex: 0,
        }}
        data-parallax="0.015"
      />

      {/* ── Crossfading wave background images (exact old multiply layer, zero color gradient) ── */}
      {Object.entries(BG_IMAGES).map(([key, src]) => (
        <div
          key={key}
          ref={
            key === "default"  ? bgDefaultRef :
            key === "focus"    ? bgFocusRef   :
            key === "presence" ? bgPresRef    :
            bgFeelRef
          }
          data-parallax="0.025"
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: `url(${src})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            opacity: key === "default" ? 1 : 0,
            zIndex: 1,
            mixBlendMode: "multiply",
          }}
        />
      ))}

      {/* ── Bottom transition fade to dark ── */}
      <div
        className="absolute bottom-0 left-0 w-full pointer-events-none"
        style={{
          height: "36vh",
          background: "linear-gradient(to top, var(--dark) 0%, transparent 100%)",
          zIndex: 2,
        }}
      />

      {/* ── Main interactive rows (bold skeleton outline -> solid palette on hover) ── */}
      <h1 className="sr-only">
        INAN LABS — AI, Software &amp; Product Innovation
      </h1>
      <div
        className="relative flex flex-col items-center justify-center w-full min-h-screen px-4 sm:px-6"
        style={{ zIndex: 10 }}
      >
        <div className="relative w-full max-w-4xl mx-auto flex flex-col items-center justify-center">
          {ROWS.map((row) => (
            <div
              key={row.id}
              className="hero-row w-full flex items-center justify-center relative cursor-pointer select-none"
              data-row-id={row.id}
              style={{
                position: "relative",
                height: "clamp(64px, 13vw, 155px)",
                margin: "clamp(6px, 1.2vw, 14px) 0",
                overflow: "visible",
                zIndex: 100,
              }}
              onMouseEnter={() => activateRow(row.id)}
              onMouseLeave={() => deactivateRow(row.id)}
              onClick={() => handleRowClick(row.id)}
            >
              <div
                id={`hero-text-${row.id}`}
                className="hero-text-content font-black"
                data-text={row.label}
                style={
                  {
                    "--row-color": row.color,
                    fontWeight: 900,
                    fontFamily: "var(--font-sans)",
                    textTransform: "uppercase",
                    letterSpacing: 0,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    height: "100%",
                    visibility: "hidden",
                    WebkitFontSmoothing: "antialiased",
                    userSelect: "none",
                  } as React.CSSProperties
                }
              >
                {row.label}
              </div>

              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  zIndex: 10,
                  cursor: "pointer",
                }}
              />
            </div>
          ))}
        </div>
      </div>

      {/* ── Exact original CSS char transition paired with GSAP timeline ── */}
      <style>{`
        .hero-char {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          position: relative;
          overflow: hidden;
          transition: max-width 0.6s cubic-bezier(0.86, 0, 0.07, 1), width 0.6s cubic-bezier(0.86, 0, 0.07, 1);
          flex-shrink: 0;
        }
        .hero-char-inner {
          display: inline-block;
          will-change: transform;
          transform: translate3d(0,0,0);
          -webkit-font-smoothing: antialiased;
          backface-visibility: hidden;
        }
        .hero-text-content {
          font-size: clamp(3.6rem, 10vw, 9.5rem);
          line-height: 1;
          color: transparent;
          -webkit-text-stroke: 2px var(--row-color);
          transition: color 0.3s ease;
        }
        .hero-text-content[data-active="true"] {
          color: var(--row-color);
        }
        @media (max-width: 768px) {
          .hero-row { height: clamp(62px, 14vw, 92px) !important; margin: 6px 0 !important; }
          .hero-text-content {
            font-size: clamp(2.85rem, 11vw, 4.2rem);
            -webkit-text-stroke-width: 1.75px !important;
          }
        }
        @media (max-width: 420px) {
          .hero-row { height: clamp(54px, 13vw, 76px) !important; margin: 5px 0 !important; }
          .hero-text-content { font-size: clamp(2.45rem, 10.5vw, 3.2rem); }
        }
      `}</style>
    </section>
  );
}
