"use client";

import { useEffect } from 'react';
import Lenis from 'lenis';
import { useScrollStore } from '@/lib/store';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  const isLocked = useScrollStore(state => state.isLocked);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 0.8,
      touchMultiplier: 1.5,
      infinite: false,
    });

    if (isLocked) {
      lenis.stop();
    } else {
      lenis.start();
      // Ensure lenis updates its scroll position based on current window scroll when starting
      setTimeout(() => {
        window.scrollTo(0, window.scrollY); // Force browser layout sync
        lenis.scrollTo(window.scrollY, { immediate: true });
        ScrollTrigger.refresh();
      }, 100);
    }

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, [isLocked]);

  return <>{children}</>;
}
