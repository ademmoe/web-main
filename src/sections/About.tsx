"use client";

import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id="about" className="h-full flex items-center pt-24 md:pt-32 pb-20 bg-transparent px-6 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/3 h-full bg-white/[0.01] -skew-x-12 translate-x-1/2 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-8 lg:gap-32 items-center">
        <div>
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-4 mb-6 md:mb-12"
          >
            <div className="w-8 md:w-12 h-px bg-white/20" />
            <span className="text-[8px] md:text-[10px] uppercase tracking-[0.5em] text-white/40 font-mono">
              BIOMETRY / ARCHIVE
            </span>
          </motion.div>
          
          <h2 className="text-4xl md:text-8xl font-bold tracking-tighter text-white leading-tight mb-8 md:text-16 relative group/title perspective-1000">
            Architectural <motion.span whileHover={{ translateZ: 100, color: '#fff' }} className="text-white/20 italic transition-colors duration-1000 inline-block">Precision</motion.span>.
            {/* Small mechanical circle decoration */}
            <div className="absolute -left-8 md:-left-12 top-0 w-6 md:w-8 h-6 md:h-8 border border-white/10 rounded-full flex items-center justify-center opacity-20 group-hover/title:opacity-100 transition-opacity duration-500">
              <div className="w-1 h-1 bg-white rounded-full animate-pulse" />
            </div>
            <div className="absolute -left-8 md:-left-12 top-0 w-6 md:w-8 h-6 md:h-8 border border-white/5 rounded-full animate-ping [animation-duration:3s]" />
          </h2>
          
          <div className="space-y-4 md:space-y-12 max-w-xl font-mono relative z-10">
            <p className="text-white/50 text-sm md:text-lg leading-relaxed border-l-2 border-white/10 pl-4 md:pl-8">
              "Every line of code is a structural element. Every thermal is a variable in the equation of flight. I specialize in the intersection of these two worlds."
            </p>
            
            <div className="grid grid-cols-2 md:grid-cols-2 gap-4 md:gap-12 pt-4 md:pt-12 border-t border-white/5">
              <div>
                <span className="text-[8px] md:text-[10px] uppercase tracking-[0.2em] text-white/20 block mb-1 md:mb-3">Domain_A</span>
                <span className="text-[10px] md:text-base text-white font-bold tracking-widest uppercase">IT ARCHITECTURE</span>
              </div>
              <div>
                <span className="text-[8px] md:text-[10px] uppercase tracking-[0.2em] text-white/20 block mb-1 md:mb-3">Domain_B</span>
                <span className="text-[10px] md:text-base text-white font-bold tracking-widest uppercase">SILENT FLIGHT</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="relative aspect-square border border-white/5 flex items-center justify-center group overflow-hidden bg-[#050505] rounded-full max-w-md mx-auto lg:max-w-none">
          {/* Circular Motif Integration */}
          <div className="absolute inset-0 z-0 pointer-events-none opacity-20">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] aspect-square border border-white/20 rounded-full group-hover:scale-110 transition-transform duration-[2000ms] animate-[spin_30s_linear_infinite]" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[70%] aspect-square border border-white/10 rounded-full group-hover:scale-125 transition-transform duration-[3000ms] animate-[spin_20s_linear_infinite_reverse]" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[50%] aspect-square border-t border-white/40 rounded-full animate-[spin_10s_linear_infinite]" />
          </div>

          <div className="absolute inset-0 opacity-20 pointer-events-none">
            <div className="absolute top-0 left-0 w-full h-full border-2 border-white/5 scale-90 group-hover:scale-100 transition-transform duration-1000" />
            <div className="absolute top-1/2 left-0 w-full h-px bg-white/10" />
            <div className="absolute top-0 left-1/2 w-px h-full bg-white/10" />
          </div>
          
          <div className="z-10 text-center space-y-6">
            <div className="text-[10px] uppercase tracking-[1em] text-white/40 group-hover:text-white transition-colors">
              ANALYZING_BIOMETRY
            </div>
            <div className="w-64 h-1 bg-white/5 relative overflow-hidden">
              <motion.div 
                animate={{ x: ['-100%', '100%'] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 bg-white/60"
              />
            </div>
            <div className="font-mono text-[9px] text-white/20 tracking-[0.5em] animate-pulse">
              LATENCY: 12ms // BUFFER: 100%
            </div>
          </div>
          
          <div className="absolute bottom-12 left-1/2 -translate-x-1/2 hud-ticker text-center">
            CORE_TEMP: OPTIMAL<br />
            STABILITY: 99.9%
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
