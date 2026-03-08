"use client";

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Terminal from './Terminal';

const navItems = [
  { label: 'TERMINAL', index: 0 },
  { label: 'PROJECTS', index: 1 },
  { label: 'BIOMETRY', index: 2 },
  { label: 'OUTBOUND', index: 3 },
];

const Navigation = () => {
  const [activeSection, setActiveSection] = useState(0);
  const [time, setTime] = useState(new Date().toLocaleTimeString());
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isTerminalOpen, setIsTerminalOpen] = useState(false);

  useEffect(() => {
    const handleOpenTerminal = () => setIsTerminalOpen(true);
    window.addEventListener('open-terminal', handleOpenTerminal);
    return () => window.removeEventListener('open-terminal', handleOpenTerminal);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date().toLocaleTimeString());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + window.innerHeight / 3;
      navItems.forEach((item) => {
        const section = document.getElementById(`scene-${item.index}`);
        if (section) {
          const sectionTop = section.offsetTop;
          const sectionBottom = sectionTop + section.offsetHeight;
          if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
            setActiveSection(item.index);
          }
        }
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, index: number) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    
    // Override the "TERMINAL" button link (index 0) to open the interactive terminal instead 
    // of just scrolling to the top hero section.
    if (index === 0) {
      setIsTerminalOpen(true);
      return;
    }

    const target = document.getElementById(`scene-${index}`);
    if (target) {
      window.scrollTo({
        top: target.offsetTop,
        behavior: 'smooth'
      });
    }
  };

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-[150] transition-all duration-500 px-6 md:px-12 py-4 bg-black/40 backdrop-blur-md border-b border-white/5 pointer-events-auto">
        <div className="max-w-[1800px] mx-auto flex items-center justify-between">
          <div className="flex items-center gap-12">
            <a
              href="#"
              className="text-white text-sm font-bold tracking-[0.3em] font-mono group"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            >
              ADEM <span className="opacity-0 group-hover:opacity-100 transition-opacity">_</span>
            </a>

            <div className="hidden lg:flex items-center gap-10">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href="#"
                  onClick={(e) => handleNavClick(e, item.index)}
                  className={`text-[10px] tracking-[0.4em] transition-colors font-mono ${
                    activeSection === item.index ? 'text-white' : 'text-white/40 hover:text-white'
                  }`}
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>

          <div className="hidden md:flex items-center gap-8 font-mono text-[10px] text-white/20">
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-green-500/50 animate-pulse" />
              UPLINK_ACTIVE
            </div>
            <div>{time}</div>
            <div 
              onClick={() => setIsTerminalOpen(true)}
              className="px-3 py-1 border border-white/10 hover:border-white/40 transition-colors cursor-pointer text-white/40 hover:text-white"
            >
              SYS_RECOVERY
            </div>
          </div>

          {/* Mobile Menu Icon */}
          <div 
            className="md:hidden w-8 h-8 flex flex-col justify-center items-end gap-1.5 cursor-pointer group z-[160]"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <motion.div 
              animate={{ rotate: isMobileMenuOpen ? 45 : 0, y: isMobileMenuOpen ? 4 : 0, width: isMobileMenuOpen ? '100%' : '100%' }}
              className="w-full h-px bg-white origin-center" 
            />
            <motion.div 
              animate={{ opacity: isMobileMenuOpen ? 0 : 1, width: isMobileMenuOpen ? '0%' : '66%' }}
              className="w-2/3 h-px bg-white" 
            />
            <motion.div 
              animate={{ rotate: isMobileMenuOpen ? -45 : 0, y: isMobileMenuOpen ? -4 : 0, width: isMobileMenuOpen ? '100%' : '100%' }}
              className="w-full h-px bg-white origin-center" 
            />
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-[140] bg-black/95 backdrop-blur-2xl md:hidden flex flex-col items-center justify-center p-12"
          >
            <div className="flex flex-col items-center gap-8">
              {navItems.map((item, i) => (
                <motion.a
                  key={item.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  href="#"
                  onClick={(e) => handleNavClick(e, item.index)}
                  className={`text-2xl tracking-[0.5em] font-mono ${
                    activeSection === item.index ? 'text-white' : 'text-white/40'
                  }`}
                >
                  {item.label}
                </motion.a>
              ))}
            </div>
            
            <div className="absolute bottom-12 left-0 right-0 flex flex-col items-center gap-4 font-mono text-[10px] text-white/20">
              <div 
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  setIsTerminalOpen(true);
                }}
                className="px-4 py-2 border border-white/20 text-white/60 hover:text-white uppercase tracking-widest cursor-pointer mb-4"
              >
                SYS_RECOVERY
              </div>
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-green-500/50 animate-pulse" />
                UPLINK_STATUS: ACTIVE
              </div>
              <div>{time}</div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <Terminal isOpen={isTerminalOpen} onClose={() => setIsTerminalOpen(false)} />
    </>
  );
};

export default Navigation;
