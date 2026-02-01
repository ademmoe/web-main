"use client";

import { motion } from 'framer-motion';
import { Mail, Github, ArrowRight } from 'lucide-react';
import { useState } from 'react';
import PrivacyModal from '@/components/PrivacyModal';

const Contact = () => {
  const [isPrivacyOpen, setIsPrivacyOpen] = useState(false);

  return (
    <section id="contact" className="h-full flex items-center pt-24 md:pt-32 pb-20 bg-transparent px-6 relative overflow-hidden">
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

            <div className="space-y-4">
              <a 
                href="mailto:contact@kagz.de"
                className="group flex items-center gap-4 md:gap-6 text-xl md:text-4xl font-mono text-white/60 hover:text-white transition-all"
              >
                <div className="w-10 h-10 md:w-12 md:h-12 border border-white/10 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all">
                  <Mail className="w-4 h-4 md:w-5 md:h-5" />
                </div>
                contact@kagz.de
              </a>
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
