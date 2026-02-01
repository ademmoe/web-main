"use client";

import Hero from "@/sections/Hero";
import About from "@/sections/About";
import Projects from "@/sections/Projects";
import Contact from "@/sections/Contact";
import Scene3D from "@/components/Scene3D";
import ScrollManager from "@/components/ScrollManager";
import Navigation from "@/components/Navigation";
import { useScrollStore } from "@/lib/store";
import { AnimatePresence, motion } from "framer-motion";

export default function Home() {
  const currentScene = useScrollStore((state) => state.currentScene);

  const scrollProgress = useScrollStore((state) => state.scrollProgress);

  const scenes = [
    <Hero key="hero" />,
    <div key="projects-container" className="h-full w-full perspective-2000 pt-24 md:pt-24">
      <Projects />
    </div>,
    <About key="about" />,
    <Contact key="contact" />,
  ];

  const isLocked = useScrollStore((state) => state.isLocked);

  return (
    <main className="relative bg-black min-h-screen">
      <Navigation />
      <div className="h-[600vh] w-full pointer-events-none" />
      
      <ScrollManager />
      <Scene3D />

      {/* Transition Shutter Overlay */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentScene}
          initial={{ opacity: 1, scale: 1.5 }}
          animate={{ opacity: 0, scale: 1 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[100] bg-white pointer-events-none mix-blend-difference"
        />
      </AnimatePresence>

      <AnimatePresence>
        <motion.div
          key={`glitch-${currentScene}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 0.5, 0] }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[101] pointer-events-none bg-[repeating-linear-gradient(0deg,rgba(255,255,255,0.1)_0px,rgba(255,255,255,0.1)_1px,transparent_1px,transparent_2px)] bg-[size:100%_2px]"
        />
      </AnimatePresence>
      
      <div className="fixed inset-0 z-10 h-full w-full pointer-events-none">
        {scenes.map((scene, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 1.2, filter: 'blur(20px)', rotateX: 10, z: -500 }}
            animate={{ 
              opacity: currentScene === i ? 1 : 0,
              scale: currentScene === i ? 1 : 1.5,
              filter: currentScene === i ? 'blur(0px)' : 'blur(40px)',
              rotateX: currentScene === i ? 0 : (currentScene > i ? -20 : 20),
              z: currentScene === i ? 0 : -1000,
              pointerEvents: currentScene === i ? 'auto' : 'none',
              y: currentScene === i ? 0 : (currentScene > i ? -200 : 200)
            }}
            transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0 h-full w-full preserve-3d"
          >
            {scene}
          </motion.div>
        ))}
      </div>

      <div className="fixed right-6 md:right-12 top-1/2 -translate-y-1/2 z-50 flex flex-col gap-4">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="relative flex items-center justify-center">
            {currentScene === i && (
              <motion.div 
                layoutId="indicator-glow"
                className="absolute w-4 h-4 md:w-6 md:h-6 border border-white/20 rounded-full"
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              />
            )}
            <div
              className={`w-0.5 md:w-1 h-6 md:h-8 transition-all duration-500 relative z-10 ${
                currentScene === i ? 'bg-white h-10 md:h-12' : 'bg-white/20'
              }`}
            />
          </div>
        ))}
      </div>
    </main>
  );
}
