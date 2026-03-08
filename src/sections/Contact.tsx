"use client";

import { motion } from 'framer-motion';
import { Mail, Github, ArrowRight } from 'lucide-react';
import { useState } from 'react';
import PrivacyModal from '@/components/PrivacyModal';

const Contact = () => {
  const [isPrivacyOpen, setIsPrivacyOpen] = useState(false);

  return (
    <section id="contact" className="min-h-screen flex items-center pt-24 md:pt-32 pb-20 bg-transparent px-6 relative overflow-hidden">
      <div className="max-w-7xl mx-auto w-full">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-24">
          <div>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-4 mb-6 md:mb-12"
            >
              <div className="w-12 h-px bg-white/20" />
              <span className="text-[10px] uppercase tracking-[0.5em] text-white/40 font-mono">
                SIGNAL / OUTBOUND
              </span>
            </motion.div>
            
            <h2 className="text-5xl md:text-8xl font-bold tracking-tighter text-white leading-none mb-10 md:mb-16 perspective-1000">
              Establish <motion.span whileHover={{ translateZ: 100, color: '#fff' }} className="text-white/20 transition-colors duration-1000 inline-block">Contact</motion.span>.
            </h2>

            {/* Interactive Node Map */}
            <div className="relative w-full aspect-[4/3] max-w-lg mt-12 bg-black/20 border border-white/5 rounded-2xl overflow-hidden group">
              {/* Map grid background */}
              <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:20px_20px] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_70%,transparent_100%)]" />
              
              {/* Scanning line */}
              <motion.div 
                animate={{ top: ['-10%', '110%'] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
                className="absolute left-0 right-0 h-32 bg-gradient-to-b from-transparent via-green-500/10 to-transparent border-b border-green-500/50"
              />

              {/* Data Nodes */}
              {[
                { id: 'EU-CEN', x: '55%', y: '35%', label: 'HQ_UPLINK', detail: 'contact@kagz.de', status: 'ACTIVE' },
                { id: 'US-EST', x: '25%', y: '45%', label: 'RELAY_01', detail: 'github.com/ademmoe', status: 'SYNCED' },
                { id: 'AP-SOU', x: '80%', y: '65%', label: 'NODE_NULL', detail: 'ENCRYPTED', status: 'STANDBY' }
              ].map((node, idx) => (
                <div 
                  key={idx}
                  className="absolute group/node cursor-crosshair z-10"
                  style={{ left: node.x, top: node.y }}
                >
                  {/* Node Point */}
                  <div className="relative -translate-x-1/2 -translate-y-1/2 w-4 h-4 flex items-center justify-center">
                    <div className={`absolute inset-0 rounded-full animate-ping ${node.status === 'ACTIVE' ? 'bg-green-500/40' : 'bg-white/20'}`} />
                    <div className={`w-1.5 h-1.5 rounded-full ${node.status === 'ACTIVE' ? 'bg-green-500 shadow-[0_0_10px_#22c55e]' : 'bg-white/50'}`} />
                  </div>

                  {/* Data Card (Hover) */}
                  <div className="absolute left-full top-1/2 -translate-y-1/2 ml-4 w-48 opacity-0 group-hover/node:opacity-100 transition-opacity pointer-events-none">
                    <div className="flex items-center gap-2 mb-1">
                      <div className="h-px w-4 bg-white/20" />
                      <div className="text-[10px] font-mono tracking-widest text-white">{node.id}</div>
                    </div>
                    <div className="bg-black/80 backdrop-blur-sm border border-white/10 p-3 rounded text-left">
                      <div className="text-[8px] font-mono tracking-widest text-white/40 mb-1">{node.status}</div>
                      <div className="text-xs font-mono text-green-400 mb-1">{node.label}</div>
                      <div className="text-[10px] font-mono text-white/60 truncate">{node.detail}</div>
                    </div>
                  </div>
                </div>
              ))}
              
              <div className="absolute bottom-4 left-4 text-[8px] font-mono tracking-[0.2em] text-white/20 uppercase">
                GLOBAL_NODE_TOPOLOGY // V.1.0.4
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between relative">
            {/* Background circle motif */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full aspect-square border border-white/5 rounded-full -z-10 animate-[pulse_20s_infinite_ease-in-out]" />
            
            <div className="space-y-8 md:space-y-12 relative z-10 bg-black/40 backdrop-blur-md p-6 md:p-12 border border-white/5 rounded-2xl">
              <div className="hud-ticker text-white/60">
                TRANSMISSION_PROTOCOL: ENCRYPTED<br />
                BUFFER_STATUS: CLEAR
              </div>
              
              <div className="flex flex-wrap gap-4">
                {[
                  { label: 'GITHUB', icon: Github, href: 'https://github.com/ademmoe' },
                ].map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 px-6 py-3 border border-white/10 hover:border-white/40 bg-white/5 text-[10px] font-mono tracking-widest text-white/60 hover:text-white transition-all rounded-lg"
                  >
                    <social.icon className="w-3.5 h-3.5" />
                    {social.label}
                  </a>
                ))}
              </div>

              {/* Legal Info */}
              <div className="pt-6 md:pt-8 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 border-t border-white/10">
                <div className="space-y-4">
                  <div className="text-[10px] text-white/40 font-mono tracking-widest uppercase">Imprint</div>
                  <div className="text-[11px] text-white/70 font-mono leading-relaxed">
                    Adem Karagöz<br />
                    Franz-Haniel-Str. 3<br />
                    47443 Moers<br /><br />
                    adem.karagoez@gmx.ch<br />
                    02831 4897052
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="text-[10px] text-white/40 font-mono tracking-widest uppercase">Privacy Policy</div>
                  <button 
                    onClick={() => setIsPrivacyOpen(true)}
                    className="text-[11px] text-white/70 font-mono leading-relaxed text-left hover:text-white transition-colors cursor-pointer border border-white/5 p-4 bg-white/[0.02] rounded-lg hover:bg-white/5"
                  >
                    View Protocol: [SYS_STATUS]: PRIVACY_PROTOCOL_ENFORCED
                  </button>
                </div>
              </div>
            </div>

            <div className="pt-8 flex justify-between items-end border-t border-white/5 mt-12 md:mt-24">
              <div className="font-mono text-[10px] text-white/10 space-y-1">
                <div>© {new Date().getFullYear()} ADEM_SYSTEMS</div>
                <div>LOCATION: WITTMUND_DE // 53.5833 N 7.7833 E</div>
              </div>
              <div className="text-[10px] font-mono text-white/20 tracking-widest animate-pulse">
                SYSTEM_STABLE
              </div>
            </div>
          </div>
        </div>
      </div>
      <PrivacyModal isOpen={isPrivacyOpen} onClose={() => setIsPrivacyOpen(false)} />
    </section>
  );
};

export default Contact;
