"use client";

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useScrollStore } from '@/lib/store';

gsap.registerPlugin(ScrollTrigger);

export default function ScrollManager() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { setScrollProgress, setScene, isLocked } = useScrollStore();

  useEffect(() => {
    if (isLocked) {
      ScrollTrigger.getAll().forEach(t => t.disable());
      return;
    } else {
      ScrollTrigger.getAll().forEach(t => t.enable());
    }

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: "body",
        start: "top top",
        end: "bottom bottom",
        scrub: 2,
        onUpdate: (self) => {
          setScrollProgress(self.progress);
          // Scene calculation: 
          // 0: Hero (0 to 0.1)
          // 1: Projects (0.1 to 0.8) -> Extended even more for projects to allow more time
          // 2: About (0.8 to 0.92)
          // 3: Contact (0.92 to 1.0)
          let scene = 0;
          if (self.progress < 0.1) scene = 0;
          else if (self.progress < 0.8) scene = 1;
          else if (self.progress < 0.92) scene = 2;
          else scene = 3;
          
          setScene(scene);
        }
      });
    });

    return () => ctx.revert();
  }, [setScrollProgress, setScene, isLocked]);

  return (
    <div ref={containerRef} className="fixed inset-0 pointer-events-none invisible">
      <div className="h-[600vh]" />
    </div>
  );
}