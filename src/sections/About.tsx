"use client";

import { motion } from 'framer-motion';
import { Activity, ShieldCheck, Terminal, Plane, Server } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="min-h-screen flex items-center pt-24 md:pt-32 pb-20 bg-transparent px-6 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/3 h-full bg-white/[0.01] -skew-x-12 translate-x-1/2 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">
        <div className="sticky top-32">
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
          
          <h2 className="text-4xl md:text-8xl font-bold tracking-tighter text-white leading-tight mb-8 relative group/title perspective-1000">
            Architectural <motion.span whileHover={{ translateZ: 100, color: '#fff' }} className="text-white/20 italic transition-colors duration-1000 inline-block">Precision</motion.span>.
            <div className="absolute -left-8 md:-left-12 top-0 w-6 md:w-8 h-6 md:h-8 border border-white/10 rounded-full flex items-center justify-center opacity-20 group-hover/title:opacity-100 transition-opacity duration-500">
              <div className="w-1 h-1 bg-white rounded-full animate-pulse" />
            </div>
            <div className="absolute -left-8 md:-left-12 top-0 w-6 md:w-8 h-6 md:h-8 border border-white/5 rounded-full animate-ping [animation-duration:3s]" />
          </h2>
          
          <div className="space-y-8 md:space-y-12 max-w-xl font-mono relative z-10">
            <p className="text-white/50 text-sm md:text-lg leading-relaxed border-l-2 border-white/10 pl-4 md:pl-8">
              "Every line of code is a structural element. Every thermal is a variable in the equation of flight. I specialize in the intersection of these two worlds."
            </p>
            
            <div className="grid grid-cols-2 gap-8 md:gap-12 pt-8 md:pt-12 border-t border-white/5">
              <div className="space-y-4">
                <span className="text-[10px] uppercase tracking-[0.2em] text-white/20 flex items-center gap-2">
                  <Server className="w-3 h-3" /> Domain_A
                </span>
                <span className="text-sm md:text-base text-white font-bold tracking-widest uppercase block">IT ARCHITECTURE</span>
                <p className="text-xs text-white/40 leading-relaxed">Designing scalable backend systems, secure networks, and automated deployment pipelines.</p>
              </div>
              <div className="space-y-4">
                <span className="text-[10px] uppercase tracking-[0.2em] text-white/20 flex items-center gap-2">
                  <Plane className="w-3 h-3" /> Domain_B
                </span>
                <span className="text-sm md:text-base text-white font-bold tracking-widest uppercase block">SILENT FLIGHT</span>
                <p className="text-xs text-white/40 leading-relaxed">Executing precision maneuvers through atmospheric thermals without a powered engine.</p>
              </div>
            </div>
          </div>
        </div>
        
        <div className="relative w-full space-y-16 lg:mt-32">
          
          {/* System Diagnostics */}
          <div className="bg-white/[0.02] border border-white/5 p-8 rounded-2xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 blur-3xl rounded-full group-hover:bg-white/10 transition-colors" />
            <h3 className="text-[10px] font-mono tracking-[0.4em] text-white/30 uppercase mb-8 flex items-center gap-3">
              <Activity className="w-4 h-4" /> System_Diagnostics
            </h3>
            
            <div className="space-y-6 font-mono text-xs">
              {[
                { name: 'CORE_PROCESSING', level: 95 },
                { name: 'NETWORK_THROUGHPUT', level: 85 },
                { name: 'ENCRYPTION_OVERHEAD', level: 42 },
                { name: 'THERMAL_EFFICIENCY', level: 88 }
              ].map((metric, idx) => (
                <div key={idx} className="space-y-2">
                  <div className="flex justify-between font-mono tracking-widest text-[10px] uppercase">
                    <span className="text-white/70">{metric.name}</span>
                    <span className="text-white/40">{metric.level}%</span>
                  </div>
                  <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: `${metric.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.5, delay: idx * 0.1, ease: 'easeOut' }}
                      className="h-full bg-white/40 relative"
                    >
                      <div className="absolute right-0 top-0 bottom-0 w-4 bg-white shadow-[0_0_10px_white]" />
                    </motion.div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Active Modules */}
          <div className="space-y-4">
            <h3 className="text-[10px] font-mono tracking-[0.4em] text-white/30 uppercase mb-6 flex items-center gap-3 px-2">
              <Server className="w-4 h-4" /> Active_Modules
            </h3>
            {[
              { id: 'SYS.CORE.01', status: 'ACTIVE', desc: 'Mainframe logic initialized. Routing protocols optimal.', icon: Terminal },
              { id: 'NET.UPLINK.04', status: 'STABLE', desc: 'Secure connection maintained. Packet loss < 0.01%.', icon: Activity },
              { id: 'AERO.TELEMETRY', status: 'SYNCED', desc: 'Atmospheric sensors calibrated. Receiving flight data.', icon: Plane },
            ].map((mod, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-white/[0.02] border border-white/5 p-4 md:p-6 rounded-xl relative overflow-hidden group hover:bg-white/[0.04] transition-colors"
              >
                <div className="flex items-start gap-4">
                  <div className="mt-1 w-6 h-6 rounded flex items-center justify-center bg-white/5 text-white/40 group-hover:text-white transition-colors">
                    <mod.icon className="w-3 h-3" />
                  </div>
                  <div>
                    <div className="flex items-center gap-3 mb-1.5">
                      <span className="text-[10px] font-mono tracking-widest text-white/80">{mod.id}</span>
                      <span className="text-[8px] font-mono tracking-[0.2em] border border-green-500/20 bg-green-500/10 px-1.5 py-0.5 rounded text-green-400 uppercase">{mod.status}</span>
                    </div>
                    <p className="text-xs font-mono text-white/40 leading-relaxed">{mod.desc}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;
