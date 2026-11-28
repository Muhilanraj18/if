/**
 * HomePageClient — Interactive Showcase Wrapper for INAN LABS
 *
 * Preserves the exact visual design, preloader choreography, kinetic intro,
 * GSAP ScrollTrigger animations, and component composition while allowing
 * `app/page.tsx` to remain a Server Component for strict SEO metadata & JSON-LD.
 */

"use client";

import React, { useState, useCallback, useEffect } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Preloader from "@/components/Preloader";
import KineticLoader from "@/components/KineticLoader";
import Navbar from "@/components/Navbar";
import Hero from "@/components/sections/Hero";
import TextMarquee from "@/components/sections/TextMarquee";
import HorizontalScrollJourney from "@/components/sections/HorizontalScrollJourney";
import Manifesto from "@/components/sections/Manifesto";
import Services from "@/components/sections/Services";
import PopStatement from "@/components/sections/PopStatement";
import HowWeBuild from "@/components/sections/HowWeBuild";
import Impact from "@/components/sections/Impact";
import GSAPPlayground from "@/components/sections/GSAPPlayground";
import Contact from "@/components/sections/Contact";

export default function HomePageClient() {
  const [preloaderDone, setPreloaderDone] = useState(false);
  const [kineticDone, setKineticDone] = useState(false);

  const handlePreloaderComplete = useCallback(() => {
    setPreloaderDone(true);
  }, []);

  const handleKineticComplete = useCallback(() => {
    setKineticDone(true);
  }, []);

  useEffect(() => {
    if (!kineticDone) return;
    const refresh = () => ScrollTrigger.refresh();
    const t1 = setTimeout(refresh, 120);
    const t2 = setTimeout(refresh, 550);
    document.fonts?.ready?.then(refresh);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [kineticDone]);

  return (
    <>
      {!preloaderDone && <Preloader onComplete={handlePreloaderComplete} />}

      {!kineticDone && (
        <KineticLoader preloaderDone={preloaderDone} onComplete={handleKineticComplete} />
      )}

      <Navbar visible={kineticDone} />

      <main>
        <Hero preloaderDone={kineticDone} />
        <TextMarquee />
        <HorizontalScrollJourney />
        <Manifesto />
        <Services />
        <PopStatement />
        <HowWeBuild />
        <Impact />
        <GSAPPlayground />
        <Contact />
      </main>
    </>
  );
}
