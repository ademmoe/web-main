"use client";

import { useState, useEffect, useRef, KeyboardEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

interface TerminalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface CommandHistory {
  command: string;
  output: string | React.ReactNode;
  isSystem?: boolean;
}

const ASCII_ART = `
  _                    
 | |                   
 | | ____ _  __ _ ____ 
 | |/ / _\` |/ _\` |_  / 
 |   < (_| | (_| |/ /  
 |_|\\_\\__,_|\\__, /___| 
             __/ |     
            |___/      
`;

const INITIAL_MESSAGE = `
ADEM_OS (SYS_RECOVERY v1.0.4)
Establishing secure connection...
Connection established.

Type 'help' to see available commands.
`;

const Terminal = ({ isOpen, onClose }: TerminalProps) => {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<CommandHistory[]>([
    { command: '', output: <pre className="text-green-500 font-bold leading-tight">{ASCII_ART}</pre>, isSystem: true },
    { command: '', output: INITIAL_MESSAGE, isSystem: true }
  ]);
  const inputRef = useRef<HTMLInputElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  const processCommand = (cmd: string) => {
    const trimmedCmd = cmd.trim().toLowerCase();
    let output: string | React.ReactNode = '';

    switch (trimmedCmd) {
      case 'help':
        output = `
Available commands:
  help      - Show this help message
  about     - Display system author information
  projects  - List primary repositories
  contact   - Show communication protocols
  clear     - Clear terminal output
  date      - Display current stardate
  echo      - Print arguments
  exit      - Terminate secure connection
        `;
        break;
      case 'about':
        output = `
USER: Adem Karagöz
ROLE: IT Architect & Glider Pilot
LOC: 53.5833° N, 7.7833° E (Wittmund, DE)
STATUS: Exploring the space between code and clouds.
        `;
        break;
      case 'projects':
        output = `
INITIALIZING GITHUB PROTOCOL...
Retrieving deployed modules:
- JADS (Automated Deployment System)
- ABWChat (Secure Comm Relay)
- pgns (Network Gateway)

Navigate to the 'Projects' section in the main UI for deep scans.
        `;
        break;
      case 'contact':
        output = `
SECURE CHANNELS:
  Email:   contact@kagz.de
  GitHub:  github.com/ademmoe
  Phone:   02831 4897052
        `;
        break;
      case 'date':
        output = new Date().toUTCString();
        break;
      case 'clear':
        setHistory([]);
        return;
      case 'exit':
        onClose();
        return;
      case 'matrix':
        output = (
          <div className="text-green-500 min-h-[100px] overflow-hidden">
            {Array(5).fill(0).map((_, i) => (
              <motion.div
                key={i}
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: [0, 1, 0] }}
                transition={{ duration: 1.5, repeat: 3, delay: i * 0.2 }}
                className="font-mono text-[8px] tracking-widest break-all"
              >
                {Array(60).fill(0).map(() => String.fromCharCode(33 + Math.random() * 93)).join('')}
              </motion.div>
            ))}
            <div className="mt-2 text-white">Wake up, Neo...</div>
          </div>
        );
        break;
      case 'glider':
        output = (
          <motion.div 
            initial={{ x: '-100%' }}
            animate={{ x: '100%' }}
            transition={{ duration: 4, ease: "linear" }}
            className="whitespace-pre absolute left-0 text-white/50 pointer-events-none"
          >
{`
      .
      |\\
      | \\
 _____|__\\__   
/###########\\ 
\\___________/
`}
          </motion.div>
        );
        break;
      case 'ping':
        output = `
PING kagz.de (53.58.7.78): 56 data bytes
64 bytes from kagz.de: icmp_seq=0 ttl=64 time=12.234 ms
64 bytes from kagz.de: icmp_seq=1 ttl=64 time=11.121 ms
64 bytes from kagz.de: icmp_seq=2 ttl=64 time=12.001 ms
64 bytes from kagz.de: icmp_seq=3 ttl=64 time=11.432 ms

--- kagz.de ping statistics ---
4 packets transmitted, 4 packets received, 0.0% packet loss
round-trip min/avg/max/stddev = 11.121/11.697/12.234/0.452 ms
        `;
        break;
      case '':
        output = '';
        break;
      default:
        if (trimmedCmd.startsWith('echo ')) {
          output = cmd.substring(5);
        } else if (trimmedCmd === 'sudo') {
          output = 'Nice try. This incident will be reported.';
        } else {
          output = `Command not found: ${trimmedCmd}. Type 'help' for available commands.`;
        }
    }

    setHistory(prev => [...prev, { command: cmd, output }]);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      processCommand(input);
      setInput('');
    } else if (e.key === 'c' && e.ctrlKey) {
      setHistory(prev => [...prev, { command: input + '^C', output: '' }]);
      setInput('');
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 50 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 50 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[300] flex items-center justify-center p-4 md:p-8"
        >
          {/* Backdrop */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          />

          <div className="relative w-full max-w-4xl h-[80vh] bg-black/90 border border-[#333] rounded-lg shadow-2xl flex flex-col overflow-hidden font-mono text-[13px] text-green-500">
            
            {/* Window Chrome */}
            <div className="flex items-center justify-between px-4 py-2 bg-[#1a1a1a] border-b border-[#333] shrink-0">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500/80 cursor-pointer hover:bg-red-400" onClick={onClose} />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <div className="w-3 h-3 rounded-full bg-green-500/80" />
                </div>
                <div className="text-[#888] text-[10px] tracking-widest uppercase">sys_recovery — kagz_terminal</div>
              </div>
              <button onClick={onClose} className="text-[#888] hover:text-white transition-colors">
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Terminal Body */}
            <div 
              className="flex-1 overflow-y-auto p-4 custom-scrollbar"
              onClick={() => inputRef.current?.focus()}
            >
              <div className="space-y-4">
                {history.map((entry, index) => (
                  <div key={index} className="space-y-1">
                    {!entry.isSystem && (
                      <div className="flex items-start gap-2 text-white/70">
                        <span className="text-green-500/70">guest@kagz.de:~$</span>
                        <span>{entry.command}</span>
                      </div>
                    )}
                    {entry.output && (
                      <div className="whitespace-pre-wrap leading-relaxed opacity-90">
                        {entry.output}
                      </div>
                    )}
                  </div>
                ))}
                
                {/* Active Input Line */}
                <div className="flex items-center gap-2 text-white pt-2">
                  <span className="text-green-500 font-bold shrink-0">guest@kagz.de:~$</span>
                  <input
                    ref={inputRef}
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={handleKeyDown}
                    className="flex-1 bg-transparent border-none outline-none text-white font-mono placeholder:text-white/20 caret-green-500"
                    spellCheck={false}
                    autoComplete="off"
                    autoFocus
                  />
                </div>
                <div ref={bottomRef} />
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Terminal;
