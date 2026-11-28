/**
 * Contact Section — Inan Labs
 *
 * Super 3D claymorphism form + contact cards + full edge-to-edge "INAN LABS"
 * wordmark at the bottom with physical pull-and-release elastic rubber bounce.
 */

"use client";

import React, { useEffect, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import SectionDivider from "@/components/ui/SectionDivider";
import Link from "next/link";
import { createLineReveal } from "@/lib/animations/textReveal";
import { trackMetaEvent } from "@/components/MetaPixel";

gsap.registerPlugin(ScrollTrigger, SplitText);

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const brandWrapRef = useRef<HTMLDivElement>(null);
  const giantBrandRef = useRef<HTMLDivElement>(null);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<{ name?: string; email?: string; message?: string }>({});
  const [touched, setTouched] = useState<{ name?: boolean; email?: boolean; message?: boolean }>({});

  // Auto-fit INAN LABS edge-to-edge across full viewport width on every breakpoint
  useEffect(() => {
    const fitWordmark = () => {
      const wrap = brandWrapRef.current;
      const el = giantBrandRef.current;
      if (!wrap || !el) return;
      const targetWidth = Math.max(200, wrap.clientWidth - 8);

      el.style.fontSize = "100px";
      const measured = el.scrollWidth;
      if (measured > 0) {
        const fitted = (100 * targetWidth) / measured;
        el.style.fontSize = `${fitted}px`;
      }
    };

    fitWordmark();
    document.fonts?.ready?.then(fitWordmark);

    let ro: ResizeObserver | null = null;
    if (typeof ResizeObserver !== "undefined" && brandWrapRef.current) {
      ro = new ResizeObserver(fitWordmark);
      ro.observe(brandWrapRef.current);
    }
    window.addEventListener("resize", fitWordmark);
    return () => {
      ro?.disconnect();
      window.removeEventListener("resize", fitWordmark);
    };
  }, []);

  useGSAP(
    () => {
      if (!headingRef.current) return;

      const mm = gsap.matchMedia();

      createLineReveal(headingRef.current, { start: "top 90%" });

      mm.add(
        {
          isMobile: "(max-width: 767px)",
          isDesktop: "(min-width: 768px)",
        },
        (ctx) => {
          const { isMobile } = ctx.conditions ?? { isMobile: false };
          gsap.from(".gsap-contact-element", {
            y: isMobile ? 26 : 40,
            opacity: 0,
            scale: 0.97,
            duration: isMobile ? 0.6 : 0.85,
            stagger: isMobile ? 0.06 : 0.1,
            ease: "back.out(1.5)",
            scrollTrigger: {
              trigger: ".gsap-contact-grid",
              start: "top 94%",
              once: true,
            },
          });
        }
      );

      // Edge-to-edge INAN LABS: ALL letters bounce strictly UPWARD in unison like stretched rubber
      if (giantBrandRef.current) {
        const brandSplit = new SplitText(giantBrandRef.current, {
          type: "chars",
          reduceWhiteSpace: false,
        });
        const chars = brandSplit.chars as HTMLElement[];
        chars.forEach((ch) => {
          if (ch.textContent === " " || ch.textContent === "\u00a0") {
            ch.style.width = "0.28em";
          }
        });
        gsap.set(chars, {
          display: "inline-block",
          transformOrigin: "50% 100%",
          willChange: "transform",
        });

        let isAnimating = false;
        let cooldownUntil = 0;

        const triggerElasticUpwardBounce = (power = 1, forceTap = false) => {
          const now = Date.now();
          if (isAnimating) return;
          if (!forceTap && now < cooldownUntil) return;

          isAnimating = true;
          const isMobile = window.innerWidth < 768;
          const upLift = (isMobile ? -26 : -36) * Math.min(1.15, power);
          const stretchY = 1 + (isMobile ? 0.16 : 0.18) * Math.min(1.15, power);

          const tl = gsap.timeline({
            onComplete: () => {
              isAnimating = false;
              cooldownUntil = Date.now() + 650;
            },
          });

          // 1. Silky upward rubber launch (all letters move upward together)
          tl.to(chars, {
            scaleY: stretchY,
            scaleX: 0.96,
            y: upLift,
            rotation: 0,
            duration: 0.28,
            ease: "sine.out",
            overwrite: "auto",
          })
            // 2. Smooth elastic settle back into place
            .to(chars, {
              scaleY: 1,
              scaleX: 1,
              y: 0,
              rotation: 0,
              duration: 1.15,
              ease: "elastic.out(1.0, 0.42)",
            });
        };

        ScrollTrigger.create({
          trigger: giantBrandRef.current,
          start: "top 95%",
          onEnter: () => triggerElasticUpwardBounce(1),
        });

        const onDeepWheel = (e: WheelEvent) => {
          if (e.deltaY <= 18) return;
          const atBottom =
            window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4;
          if (atBottom) {
            triggerElasticUpwardBounce(Math.min(1.15, 0.9 + Math.abs(e.deltaY) / 300));
          }
        };

        let touchStartY = 0;
        const onTouchStart = (e: TouchEvent) => {
          touchStartY = e.touches[0]?.clientY ?? 0;
        };
        const onTouchEnd = (e: TouchEvent) => {
          const endY = e.changedTouches[0]?.clientY ?? touchStartY;
          const pullDelta = touchStartY - endY;
          const atBottom =
            window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4;
          if (pullDelta > 28 && atBottom) {
            triggerElasticUpwardBounce(1.08);
          }
        };

        window.addEventListener("wheel", onDeepWheel, { passive: true });
        window.addEventListener("touchstart", onTouchStart, { passive: true });
        window.addEventListener("touchend", onTouchEnd, { passive: true });

        const el = giantBrandRef.current;
        const onTapBounce = () => triggerElasticUpwardBounce(1.1, true);
        el.addEventListener("click", onTapBounce);

        return () => {
          window.removeEventListener("wheel", onDeepWheel);
          window.removeEventListener("touchstart", onTouchStart);
          window.removeEventListener("touchend", onTouchEnd);
          el.removeEventListener("click", onTapBounce);
          brandSplit.revert();
          mm.revert();
        };
      }

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  const validate = (data: typeof formData) => {
    const errs: typeof errors = {};
    if (!data.name.trim()) errs.name = "Name is required.";
    if (!data.email.trim()) {
      errs.email = "Email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
      errs.email = "Please enter a valid email address.";
    }
    if (!data.message.trim()) errs.message = "Message is required.";
    return errs;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTouched({ name: true, email: true, message: true });
    const errs = validate(formData);
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;
    trackMetaEvent("Lead", { content_name: "Inan Labs Inquiry" });
    setSubmitted(true);
  };

  const handleBlur = (field: keyof typeof formData) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    setErrors(validate({ ...formData }));
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="section-container min-h-screen flex flex-col items-center justify-between pt-24 pb-0 px-4 sm:px-6 relative overflow-x-clip overflow-y-hidden bg-[var(--dark)]"
      aria-label="Contact Inan Labs"
    >
      {/* Premium ambient glows */}
      <div className="absolute top-[10%] left-[5%] w-[600px] h-[600px] bg-[var(--gsap-purple)] rounded-full opacity-8 blur-[140px] pointer-events-none mix-blend-screen" />
      <div className="absolute bottom-[5%] right-[5%] w-[700px] h-[700px] bg-[var(--gsap-teal)] rounded-full opacity-8 blur-[160px] pointer-events-none mix-blend-screen" />
      <div className="absolute top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[900px] h-[400px] bg-[var(--gsap-green)] rounded-full opacity-[0.03] blur-[120px] pointer-events-none" />
      <div className="absolute inset-0 gsap-grid-bg opacity-15 pointer-events-none" />

      <div className="max-w-5xl w-full mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-12 md:mb-16">
          <SectionDivider variant="cream" showTagline={false} />
          <h2
            ref={headingRef}
            className="font-sans font-black text-[var(--light)] uppercase mt-8"
            style={{
              fontSize: "clamp(2.5rem, 6vw, 4.5rem)",
              letterSpacing: "-0.04em",
              lineHeight: 1.0,
            }}
          >
            Start a{" "}
            <span
              style={{
                background: "linear-gradient(110deg, var(--gsap-green) 0%, var(--gsap-teal) 50%, var(--gsap-purple) 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Conversation.
            </span>
          </h2>
        </div>

        {/* Super 3D Clay Form Container */}
        <div
          className="gsap-contact-element gsap-contact-grid clay-form-3d grid grid-cols-1 lg:grid-cols-5 gap-8 md:gap-12 p-6 sm:p-8 md:p-14 relative"
          style={{ borderRadius: 36 }}
        >
          <div className="absolute inset-0 pointer-events-none z-0" style={{
            background: "radial-gradient(ellipse at 30% 0%, rgba(157,255,47,0.055) 0%, transparent 55%), radial-gradient(ellipse at 80% 100%, rgba(192,38,255,0.04) 0%, transparent 55%)",
            borderRadius: 36,
          }} />
          <div className="absolute bottom-[-6px] left-[2%] w-[96%] h-[6px] pointer-events-none z-[-1]" style={{
            background: "rgba(0,0,0,0.5)",
            borderRadius: "0 0 36px 36px",
            filter: "blur(2px)",
          }} />

          {/* Form Section */}
          <div className="gsap-contact-element lg:col-span-3 relative z-10">
            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-16">
                <div
                  className="w-24 h-24 mb-8 rounded-full flex items-center justify-center text-[var(--gsap-green)] clay-card"
                  style={{ borderRadius: "50%", padding: 0 }}
                >
                  <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="font-sans font-black text-[var(--light)] text-3xl mb-3 uppercase tracking-tight">
                  Message Received
                </h3>
                <p className="font-mono text-[var(--light)] opacity-55 text-sm max-w-xs mx-auto">
                  We&apos;ll be in touch shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="flex flex-col h-full gap-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="contact-name"
                      className="font-sans text-xs font-black tracking-[0.22em] uppercase ml-1"
                      style={{ color: "var(--gsap-green)", opacity: 0.9 }}
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={formData.name}
                      onChange={(e) => {
                        const updated = { ...formData, name: e.target.value };
                        setFormData(updated);
                        if (touched.name) setErrors(validate(updated));
                      }}
                      onBlur={() => handleBlur("name")}
                      className={`clay-input w-full px-5 py-4 font-mono text-base sm:text-sm${
                        touched.name && errors.name ? " clay-input-error" : ""
                      }`}
                      aria-describedby={errors.name ? "contact-name-error" : undefined}
                      aria-invalid={touched.name && !!errors.name}
                    />
                    {touched.name && errors.name && (
                      <p id="contact-name-error" className="font-mono text-xs tracking-wider ml-1 mt-0.5" style={{ color: "#ff5a5a" }}>
                        ⚠ {errors.name}
                      </p>
                    )}
                  </div>
                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="contact-email"
                      className="font-sans text-xs font-black tracking-[0.22em] uppercase ml-1"
                      style={{ color: "var(--gsap-teal)", opacity: 0.9 }}
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => {
                        const updated = { ...formData, email: e.target.value };
                        setFormData(updated);
                        if (touched.email) setErrors(validate(updated));
                      }}
                      onBlur={() => handleBlur("email")}
                      className={`clay-input w-full px-5 py-4 font-mono text-base sm:text-sm${
                        touched.email && errors.email ? " clay-input-error" : ""
                      }`}
                      aria-describedby={errors.email ? "contact-email-error" : undefined}
                      aria-invalid={touched.email && !!errors.email}
                    />
                    {touched.email && errors.email && (
                      <p id="contact-email-error" className="font-mono text-xs tracking-wider ml-1 mt-0.5" style={{ color: "#ff5a5a" }}>
                        ⚠ {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex flex-col gap-2 flex-grow">
                  <label
                    htmlFor="contact-message"
                    className="font-sans text-xs font-black tracking-[0.22em] uppercase ml-1"
                    style={{ color: "var(--gsap-purple)", opacity: 0.9 }}
                  >
                    Your Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    value={formData.message}
                    onChange={(e) => {
                      const updated = { ...formData, message: e.target.value };
                      setFormData(updated);
                      if (touched.message) setErrors(validate(updated));
                    }}
                    onBlur={() => handleBlur("message")}
                    className={`clay-input w-full px-5 py-4 font-mono text-base sm:text-sm resize-none flex-grow min-h-[140px]${
                      touched.message && errors.message ? " clay-input-error" : ""
                    }`}
                    aria-describedby={errors.message ? "contact-message-error" : undefined}
                    aria-invalid={touched.message && !!errors.message}
                  />
                  {touched.message && errors.message && (
                    <p id="contact-message-error" className="font-mono text-xs tracking-wider ml-1 mt-0.5" style={{ color: "#ff5a5a" }}>
                      ⚠ {errors.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="clay-btn w-full py-4 text-sm mt-2"
                >
                  <span>Send Message →</span>
                </button>
              </form>
            )}
          </div>

          {/* Details Section */}
          <div
            className="gsap-contact-element lg:col-span-2 flex flex-col justify-center gap-6 sm:gap-8 lg:pl-10 border-t lg:border-t-0 lg:border-l pt-8 lg:pt-0 relative z-10"
            style={{ borderColor: "rgba(255,255,255,0.08)" }}
          >
            <div className="group clay-card p-6" style={{ borderRadius: 20 }}>
              <p className="font-mono text-xs tracking-[0.24em] uppercase mb-2.5 font-black" style={{ color: "var(--gsap-green)" }}>
                Email Us
              </p>
              <a
                href="mailto:inaninfinites@gmail.com"
                className="font-sans font-bold text-[var(--light)] text-base sm:text-lg hover:text-[var(--gsap-green)] transition-colors break-all"
              >
                inaninfinites@gmail.com
              </a>
            </div>

            <div className="group clay-card p-6" style={{ borderRadius: 20 }}>
              <p className="font-mono text-xs tracking-[0.24em] uppercase mb-2.5 font-black" style={{ color: "var(--gsap-purple)" }}>
                Call Us
              </p>
              <a
                href="tel:+919363621922"
                className="font-sans font-bold text-[var(--light)] text-base sm:text-lg hover:text-[var(--gsap-purple)] transition-colors"
              >
                +91 93636 21922
              </a>
            </div>

            <div className="group clay-card p-6" style={{ borderRadius: 20 }}>
              <p className="font-mono text-xs tracking-[0.24em] uppercase mb-2.5 font-black" style={{ color: "var(--gsap-teal)" }}>
                Headquarters
              </p>
              <p className="font-sans font-bold text-[var(--light)] text-base sm:text-lg leading-snug">
                Nagercoil, Tamil Nadu
                <br />
                India
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ── Subtle Leadership / Founder Internal Link for Crawl Discovery ── */}
      <div className="mt-14 sm:mt-20 relative z-10 text-center">
        <Link
          href="/founder/muhilan-raj"
          className="font-mono text-xs uppercase tracking-[0.22em] text-[var(--light)]/45 hover:text-[var(--gsap-green)] transition-colors"
        >
          Founder — Muhilan Raj →
        </Link>
      </div>

      {/* ── Edge-to-Edge Full-Width Smooth Upward Elastic Bouncing "INAN LABS" (tucked below floor) ── */}
      <div
        ref={brandWrapRef}
        className="w-screen -mx-4 sm:-mx-6 mt-4 sm:mt-6 pt-14 sm:pt-20 pb-0 text-center overflow-hidden relative z-10 select-none flex justify-center items-end"
      >
        <div
          className="w-full flex justify-center origin-bottom translate-y-[18%] sm:translate-y-[20%] scale-y-[1.28] sm:scale-y-[1.18] md:scale-y-[1.1]"
        >
          <div
            ref={giantBrandRef}
            className="font-sans font-black uppercase text-[var(--gsap-green)] cursor-pointer leading-[0.82] whitespace-nowrap"
            style={{
              letterSpacing: "-0.065em",
              textShadow: "0 0 60px rgba(157, 255, 47, 0.22)",
            }}
          >
            INAN LABS
          </div>
        </div>
      </div>
    </section>
  );
}
