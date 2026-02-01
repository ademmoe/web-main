"use client";

import { motion, AnimatePresence } from 'framer-motion';
import { X, ShieldCheck } from 'lucide-react';
import { useEffect } from 'react';
import { useScrollStore } from '@/lib/store';

interface PrivacyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const PrivacyModal = ({ isOpen, onClose }: PrivacyModalProps) => {
  const { setLocked } = useScrollStore();

  useEffect(() => {
    if (isOpen) {
      setLocked(true);
    }
  }, [isOpen, setLocked]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-6 md:p-20">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => {
              onClose();
              setLocked(false);
            }}
            className="absolute inset-0 bg-black/90 backdrop-blur-xl"
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="relative w-full max-w-2xl bg-black border border-white/10 overflow-hidden flex flex-col shadow-[0_0_50px_-12px_rgba(255,255,255,0.1)]"
          >
            {/* HUD Corner Decorations */}
            <div className="absolute top-0 left-0 w-8 h-8 border-t border-l border-white/40" />
            <div className="absolute top-0 right-0 w-8 h-8 border-t border-r border-white/40" />
            <div className="absolute bottom-0 left-0 w-8 h-8 border-b border-l border-white/40" />
            <div className="absolute bottom-0 right-0 w-8 h-8 border-b border-r border-white/40" />

            <div className="p-8 md:p-12 space-y-8">
              <div className="flex justify-between items-start">
                <div className="space-y-2">
                  <div className="flex items-center gap-3 text-white/40 font-mono text-[10px] tracking-[0.5em] uppercase">
                    <ShieldCheck className="w-4 h-4" /> Security_Manifest
                  </div>
                  <h3 className="text-2xl md:text-3xl font-bold tracking-tighter text-white uppercase">
                    Privacy Protocol
                  </h3>
                </div>
                <button
                  onClick={() => {
                    onClose();
                    setLocked(false);
                  }}
                  className="text-white/40 hover:text-white transition-colors p-2 border border-white/5 hover:border-white/20 bg-white/[0.02]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-6 font-mono text-[11px] leading-relaxed tracking-wider text-white/60">
                <div className="p-4 border border-white/5 bg-white/[0.01] space-y-4">
                  <div className="text-white/80 border-b border-white/10 pb-2 mb-4">
                    [SYS_STATUS]: PRIVACY_PROTOCOL_ENFORCED
                  </div>
                  
                  <div className="space-y-4">
                    <div>
                      <span className="text-white/40 block mb-1">TRACKING:</span>
                      DISABLED. No third-party cookies or telemetry.
                    </div>
                    
                    <div>
                      <span className="text-white/40 block mb-1">DATA_FETCH:</span>
                      SECURE. Projects are pulled via GitHub API; no user credentials are exchanged.
                    </div>
                    
                    <div>
                      <span className="text-white/40 block mb-1">COMMUNICATION:</span>
                      OPT-IN. Data provided via contact fields is used solely for the intended response.
                    </div>
                    
                    <div>
                      <span className="text-white/40 block mb-1">ENCRYPTION:</span>
                      ACTIVE. All transmissions are served via HTTPS.
                    </div>
                  </div>
                </div>

                <div className="text-[9px] text-white/20 pt-4 flex items-center gap-4">
                  <div className="w-2 h-2 rounded-full bg-green-500/20 animate-pulse" />
                  COMPLIANCE_STATUS: VERIFIED // END_OF_TRANSMISSION
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default PrivacyModal;
