"use client";

import Hero from "@/sections/Hero";
import About from "@/sections/About";
import Projects from "@/sections/Projects";
import Contact from "@/sections/Contact";
import Navigation from "@/components/Navigation";
import { useEffect } from "react";
import Lenis from "lenis";

export default function Home() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      touchMultiplier: 2,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);
    return () => lenis.destroy();
  }, []);

  return (
    <main className="relative bg-black min-h-screen selection:bg-white/20">
      <Navigation />
      
      <div className="flex flex-col relative w-full z-10">
        <div id="scene-0"><Hero /></div>
        <div id="scene-1"><Projects /></div>
        <div id="scene-2"><About /></div>
        <div id="scene-3"><Contact /></div>
      </div>
      
      <div className="noise" />
    </main>
  );
}
