"use client";

import { motion, useScroll, useTransform } from 'framer-motion';
import { useEffect, useState } from 'react';
import { Terminal } from 'lucide-react';
import Image from 'next/image';

import GliderCanvas from '../components/GliderCanvas';

const GliderBlueprint = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const { scrollYProgress } = useScroll();
  const scrollParallaxY = useTransform(scrollYProgress, [0, 1], [0, -800]); // Moves way up as we scroll down to bottom of page

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: (e.clientY / window.innerHeight) * 2 - 1
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <motion.div 
      style={{ y: scrollParallaxY }}
      className="fixed top-[45%] md:top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[100%] md:w-[70%] max-w-[1000px] aspect-[16/9] pointer-events-none -z-[50] perspective-2000 overflow-visible flex items-center justify-center"
    >
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ 
          opacity: 0.7, 
          x: mousePos.x * 60, 
          y: mousePos.y * 60,
          rotateX: mousePos.y * -10,
          rotateY: mousePos.x * 10,
        }}
        transition={{ 
          opacity: { duration: 2 },
          x: { type: "spring", stiffness: 40, damping: 20 },
          y: { type: "spring", stiffness: 40, damping: 20 },
          rotateX: { type: "spring", stiffness: 40, damping: 20 },
          rotateY: { type: "spring", stiffness: 40, damping: 20 }
        }}
        className="w-full h-full mix-blend-screen flex items-center justify-center"
      >
        <GliderCanvas />
      </motion.div>
    </motion.div>
  );
};

const Hero = () => {
  const [data, setData] = useState({
    temp: '2.4°C',
    load: '0.00%',
    timestamp: new Date().toISOString()
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setData({
        temp: (Math.random() * 5 + 1).toFixed(1) + '°C',
        load: (Math.random() * 100).toFixed(2) + '%',
        timestamp: new Date().toISOString()
      });
    }, 1000);
    
    return () => clearInterval(timer);
  }, []);

  const openTerminal = () => {
    window.dispatchEvent(new CustomEvent('open-terminal'));
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-6 pt-16 md:pt-0">
      {/* Large Animated Glider Blueprint */}
      <GliderBlueprint />

      {/* Decorative Overlays */}
      <div className="absolute top-24 md:top-32 left-6 md:left-12 hud-ticker group cursor-default">
        <div className="text-white/40 group-hover:text-white transition-colors">TEMP: {data.temp}</div>
        <div className="hidden md:block text-white/40 group-hover:text-white transition-colors">DATA_LOAD: {data.load}</div>
        <div className="text-green-500/70 group-hover:text-green-400 transition-colors">STATUS: OPTIMAL</div>
      </div>
      
      <div className="absolute top-24 md:top-32 right-6 md:right-12 hud-ticker text-right group cursor-default">
        <div className="text-white/40 group-hover:text-white transition-colors">UTC: {data.timestamp.split('T')[1].split('.')[0]}</div>
        <div className="hidden md:block text-white/40 group-hover:text-white transition-colors">LOC: 53.5833° N, 7.7833° E</div>
        <div className="hidden md:block text-white/40 group-hover:text-white transition-colors">ALT: 2500 FT MSL</div>
      </div>

      <div className="max-w-5xl w-full text-center z-10 pointer-events-none">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="mb-6 flex flex-col items-center gap-2 pointer-events-auto"
        >
          <span className="terminal-text text-[10px] text-white/30">
            PROTOCOL: ADEM_INIT
          </span>
          <button 
            onClick={openTerminal}
            className="flex items-center gap-2 px-4 py-1.5 border border-white/10 rounded-full hover:bg-white/5 hover:border-white/30 transition-all font-mono text-[10px] text-white/60 hover:text-white group"
          >
            <Terminal className="w-3 h-3 group-hover:text-green-400 transition-colors" />
            <span className="tracking-widest">INIT_SYS_RECOVERY</span>
          </button>
        </motion.div>
        
        <motion.h1 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
          className="text-5xl md:text-8xl lg:text-[12rem] font-bold tracking-tighter text-white leading-none mb-8 md:mb-12 mix-blend-difference uppercase relative perspective-2000 pointer-events-auto"
        >
          {/* Background circle motif */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] md:w-[120%] aspect-square border border-white/5 rounded-full -z-10 animate-[pulse_10s_infinite_ease-in-out]" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] md:w-[150%] aspect-square border border-white/5 rounded-full -z-10 animate-[pulse_15s_infinite_ease-in-out]" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[180%] md:w-[180%] aspect-square border border-white/[0.02] rounded-full -z-10 animate-[pulse_20s_infinite_ease-in-out]" />
          
          <motion.div 
            className="glitch-text inline-block" 
            data-text="BEYOND"
            whileHover={{ translateZ: 200, rotateX: 20 }}
            transition={{ type: "spring", stiffness: 100 }}
          >
            BEYOND
          </motion.div>
          <motion.div 
            className="text-white/20 italic hover:text-white transition-colors duration-1000 mt-[-1rem] md:mt-[-2rem] inline-block"
            whileHover={{ translateZ: 100, rotateX: -20 }}
            transition={{ type: "spring", stiffness: 100 }}
          >
            THE HORIZON
          </motion.div>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="flex flex-col items-center gap-4 pointer-events-auto"
        >
          <div className="w-px h-16 md:h-24 bg-gradient-to-b from-white to-transparent opacity-20" />
          <span className="terminal-text text-[10px] text-white/40 mix-blend-difference flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
            SECURE CONNECTION ESTABLISHED
          </span>
        </motion.div>
      </div>

      <div className="scanline pointer-events-none" />
    </section>
  );
};

export default Hero;
