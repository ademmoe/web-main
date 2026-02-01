"use client";

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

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

  return (
    <section className="relative h-full flex items-center justify-center overflow-hidden px-6 pt-16 md:pt-0">
      {/* Decorative Overlays */}
      <div className="absolute top-16 md:top-24 left-6 md:left-12 hud-ticker">
        <div>TEMP: {data.temp}</div>
        <div className="hidden md:block">DATA_LOAD: {data.load}</div>
        <div>STATUS: OPTIMAL</div>
      </div>
      
      <div className="absolute top-16 md:top-24 right-6 md:right-12 hud-ticker text-right">
        <div>UTC: {data.timestamp.split('T')[1].split('.')[0]}</div>
        <div className="hidden md:block">LOC: 53.5833° N, 7.7833° E</div>
        <div className="hidden md:block">ALT: 2500 FT MSL</div>
      </div>

      <div className="max-w-5xl w-full text-center z-10">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="mb-6"
        >
          <span className="terminal-text text-[10px] text-white/30">
            PROTOCOL: ADEM_INIT
          </span>
        </motion.div>
        
        <motion.h1 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
          className="text-5xl md:text-8xl lg:text-[12rem] font-bold tracking-tighter text-white leading-none mb-8 md:mb-12 mix-blend-difference uppercase relative perspective-2000"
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
          className="flex flex-col items-center gap-4"
        >
          <div className="w-px h-16 md:h-24 bg-gradient-to-b from-white to-transparent opacity-20" />
          <span className="terminal-text text-[10px] text-white/40">
            ESTABLISHING CONNECTION...
          </span>
        </motion.div>
      </div>

      <div className="scanline" />
    </section>
  );
};

export default Hero;
