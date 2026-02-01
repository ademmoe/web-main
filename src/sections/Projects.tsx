"use client";

import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowUpRight, Github, Star, GitBranch, Clock, Shield } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';
import { getGithubProjects, getProjectReadme, Project } from '@/lib/github';
import { useScrollStore } from '@/lib/store';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

const ProjectShard = ({ item, onClick, active }: { item: Project, onClick: () => void, active: boolean }) => {
  const [hovered, setHovered] = useState(false);
  const shardRef = useRef<HTMLDivElement>(null);
  const mouseX = useRef(0);
  const mouseY = useRef(0);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!shardRef.current) return;
    const rect = shardRef.current.getBoundingClientRect();
    mouseX.current = (e.clientX - rect.left) / rect.width - 0.5;
    mouseY.current = (e.clientY - rect.top) / rect.height - 0.5;
    
    shardRef.current.style.setProperty('--mx', `${mouseX.current * 20}deg`);
    shardRef.current.style.setProperty('--my', `${-mouseY.current * 20}deg`);
  };
  
  return (
    <motion.div
      ref={shardRef}
      layoutId={`shard-${item.id}`}
      onClick={(e) => {
        if (!active) return;
        onClick();
      }}
      onMouseEnter={() => active && setHovered(true)}
      onMouseLeave={() => {
        setHovered(false);
        if (shardRef.current) {
          shardRef.current.style.setProperty('--mx', '0deg');
          shardRef.current.style.setProperty('--my', '0deg');
        }
      }}
      onMouseMove={(e) => active && handleMouseMove(e)}
      initial={{ opacity: 0, scale: 0.5, rotateX: 45, y: 200, rotateY: 30, z: -500 }}
      animate={{ 
        opacity: active ? 1 : 0, 
        scale: active ? (hovered ? 1.02 : 1) : 0.5,
        rotateX: active ? 0 : 45,
        rotateY: active ? 0 : 30,
        y: active ? 0 : 200,
        z: active ? 0 : -500,
        zIndex: active ? 10 : 0
      }}
      transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
      className="absolute inset-0 flex items-center justify-center p-4 md:p-20 perspective-2000 preserve-3d"
      style={{ pointerEvents: active ? 'auto' : 'none' }}
    >
      <div 
        style={{ 
          transform: 'rotateY(var(--mx, 0deg)) rotateX(var(--my, 0deg)) translateZ(50px)',
          transition: hovered ? 'none' : 'transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)'
        }}
        className="relative w-full max-w-4xl aspect-[4/5] md:aspect-[2/1] bg-black/60 backdrop-blur-2xl border border-white/10 overflow-hidden cursor-pointer hover:border-white/40 group shadow-[0_0_50px_-12px_rgba(255,255,255,0.1)] transition-colors duration-500 rounded-lg"
      >
        {/* Layered Parallax Elements */}
        <div 
          className="absolute inset-0 pointer-events-none opacity-20 group-hover:opacity-40 transition-opacity"
          style={{ transform: 'translateZ(-20px) scale(1.1)' }}
        >
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:20px_20px]" />
        </div>

        <div 
          className="absolute inset-0 pointer-events-none"
          style={{ transform: 'translateZ(20px)' }}
        >
          {/* Abstract 3D Element (SVG/CSS based) */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] opacity-10 pointer-events-none">
            <svg viewBox="0 0 100 100" className="w-full h-full">
              <motion.circle
                cx="50"
                cy="50"
                r="40"
                fill="none"
                stroke="white"
                strokeWidth="0.1"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1, rotate: 360 }}
                transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
              />
              <motion.path
                d="M 50 10 L 90 50 L 50 90 L 10 50 Z"
                fill="none"
                stroke="white"
                strokeWidth="0.5"
                animate={{ 
                  rotate: [0, 360],
                  scale: [1, 1.2, 1],
                }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              />
            </svg>
          </div>
        </div>

        {/* Deconstruction Effect Overlay */}
        <AnimatePresence>
          {(hovered || active) && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 z-0 pointer-events-none"
            >
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:40px_40px]" />
              <motion.div 
                animate={{ 
                  x: [0, 2, -2, 0],
                  y: [0, -2, 2, 0]
                }}
                transition={{ duration: 0.2, repeat: Infinity }}
                className="absolute inset-0 border border-white/5" 
              />
            </motion.div>
          )}
        </AnimatePresence>

        <div className="p-6 md:p-16 h-full flex flex-col justify-between relative z-10">
          <div className="space-y-6 md:space-y-8">
            <div className="flex justify-between items-start">
              <div className="space-y-1 md:space-y-2">
                <span className="text-[8px] md:text-[10px] font-mono tracking-[0.5em] text-white/30 group-hover:text-white/60 transition-colors block">
                  SYSTEM_ID: {item.id}
                </span>
                <span className="text-[8px] md:text-[10px] font-mono tracking-[0.5em] text-white/20 block">
                  DEPLOYED_MODULE
                </span>
              </div>
              <div className="text-right space-y-1 md:space-y-2 hud-ticker text-[8px] md:text-[10px]">
                <div className="animate-pulse">STATUS: ACTIVE</div>
                <div>L_TIMESTAMP: {new Date(item.updatedAt).getTime()}</div>
              </div>
            </div>
            
            <div className="space-y-3 md:space-y-4 relative">
              {/* Mechanical bracket accent */}
              <div className="absolute -left-4 md:-left-8 top-0 bottom-0 w-1 bg-white/20 scale-y-0 group-hover:scale-y-100 transition-transform duration-700 origin-top" />
              
              <h3 className="text-3xl md:text-6xl lg:text-7xl font-bold tracking-tighter text-white group-hover:tracking-widest transition-all duration-1000 uppercase leading-none break-words glitch-text" data-text={item.name.replace(/-/g, ' ')}>
                {item.name.replace(/-/g, ' ')}
              </h3>
              <div className="flex items-center gap-4 md:gap-6">
                <span className="px-2 md:px-3 py-0.5 md:py-1 bg-white/5 text-[8px] md:text-[10px] font-mono tracking-[0.3em] text-white/60 border border-white/10 uppercase hover:bg-white hover:text-black transition-colors duration-300">
                  {item.language}
                </span>
                <div className="flex items-center gap-2 text-[8px] md:text-[10px] font-mono text-white/40 tracking-widest hover:text-white transition-colors">
                  <Star className="w-3 md:w-4 h-3 md:h-4 fill-white/10" /> {item.stars}
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 md:gap-8">
            <div className="max-w-md space-y-4 md:space-y-6">
              <div className="h-px w-24 md:w-32 bg-white/20 group-hover:w-full transition-all duration-1000" />
              <p className="text-[10px] md:text-[12px] text-white/40 leading-relaxed font-mono group-hover:text-white/70 transition-colors uppercase line-clamp-3 md:line-clamp-none">
                {item.description}
              </p>
            </div>
            
            <div className="text-left md:text-right font-mono space-y-1 md:space-y-2 w-full md:w-auto">
              <div className="text-[8px] md:text-[10px] text-white/20 tracking-widest uppercase">
                D {new Date(item.updatedAt).toLocaleDateString()}
              </div>
              <div className="text-[8px] md:text-[10px] text-white/40 tracking-[0.2em] group-hover:text-white transition-colors uppercase flex items-center justify-start md:justify-end gap-2">
                EXPLORE <ArrowUpRight className="w-3 h-3" />
              </div>
            </div>
          </div>
        </div>
        
        {/* Decorative corner */}
        <div className="absolute top-0 right-0 w-16 h-16 pointer-events-none opacity-20 group-hover:opacity-100 transition-opacity">
          <div className="absolute top-4 right-4 w-px h-8 bg-white" />
          <div className="absolute top-4 right-4 w-8 h-px bg-white" />
        </div>
      </div>
    </motion.div>
  );
};

const Projects = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [readme, setReadme] = useState<string>('');
  const [loading, setLoading] = useState(true);
  const { setLocked, scrollProgress } = useScrollStore();

  // Map global scrollProgress to project index
  // Projects scene is 0.1 to 0.8 (range of 0.7)
  const projectIndexProgress = Math.max(0, Math.min(0.9999, (scrollProgress - 0.1) / 0.7));
  const activeIndex = projects.length > 0 
    ? Math.floor(projectIndexProgress * projects.length)
    : 0;

  const selectedItem = projects.find(e => e.id === selectedId);

  useEffect(() => {
    getGithubProjects().then(data => {
      setProjects(data);
      setLoading(false);
    });
  }, []);

  useEffect(() => {
    if (selectedItem) {
      setLocked(true);
      setReadme('SCANNING_REPOSITORY...');
      getProjectReadme(selectedItem.name).then(setReadme);
    } else {
      setLocked(false);
    }
  }, [selectedItem, setLocked]);

  return (
    <section id="projects" className="h-full flex flex-col justify-center bg-transparent px-6 md:px-20 relative overflow-hidden perspective-2000">
      <div className="max-w-[1800px] mx-auto w-full h-full relative z-10 flex flex-col">
        <div className="pt-24 md:pt-32 pb-8 flex flex-col md:flex-row md:items-end justify-between gap-6 md:gap-8 shrink-0">
          <div>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="flex items-center gap-4 mb-4 md:mb-6"
            >
              <div className="w-16 h-px bg-white/40" />
              <span className="text-[10px] uppercase tracking-[0.8em] text-white/50 font-mono">
                UPSTREAM / PROJECTS
              </span>
            </motion.div>
            <h2 className="text-4xl md:text-8xl font-bold tracking-tighter text-white leading-none uppercase">
              Digital <span className="text-white/10 italic">Core</span>
            </h2>
          </div>
          <div className="hud-ticker text-[10px] text-white/20 font-mono space-y-1 text-right hidden md:block">
            <div>DATA_SOURCE: GITHUB_API_V3</div>
            <div>UPTIME: 99.99%</div>
            <div>STATUS: SYNCHRONIZED</div>
            <div className="text-white/60 flex items-center justify-end gap-2">
              <div className="w-2 h-2 border border-white/20 rounded-full flex items-center justify-center">
                <div className="w-0.5 h-0.5 bg-white rounded-full animate-ping" />
              </div>
              PRJ_INDEX: {activeIndex + 1} / {projects.length}
            </div>
          </div>
        </div>

        <div className="relative flex-1 min-h-0 w-full overflow-hidden">
          {loading ? (
            <div className="h-full flex flex-col items-center justify-center gap-6">
              <div className="w-64 h-1 bg-white/5 overflow-hidden">
                <motion.div 
                  animate={{ x: ['-100%', '100%'] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="w-1/3 h-full bg-white/20"
                />
              </div>
              <div className="text-white/20 font-mono text-[10px] tracking-[0.5em] animate-pulse">INIT_DATA_FETCH...</div>
            </div>
          ) : (
            <div className="relative h-full w-full">
              {projects.map((item, index) => (activeIndex === index || selectedId === item.id) && (
                <ProjectShard 
                  key={item.id} 
                  item={item} 
                  active={index === activeIndex}
                  onClick={() => setSelectedId(item.id)} 
                />
              ))}
            </div>
          )}
        </div>

        {/* Progress bar at the bottom */}
        {!loading && projects.length > 0 && (
          <div className="pb-8 pt-4 shrink-0">
            <div className="w-full h-px bg-white/5 relative">
              <motion.div 
                className="absolute top-0 left-0 h-full bg-white/40"
                style={{ width: `${((activeIndex + 1) / projects.length) * 100}%` }}
              />
            </div>
          </div>
        )}

        <AnimatePresence>
          {selectedId && selectedItem && (
            <div className="fixed inset-0 z-[200] flex items-center justify-center p-0 md:p-10 lg:p-20">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedId(null)}
                className="absolute inset-0 bg-black/98 backdrop-blur-2xl"
              />
              
              <motion.div
                layoutId={`shard-${selectedId}`}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="relative bg-black border border-white/10 w-full h-full overflow-hidden flex flex-col"
              >
                {/* HUD Elements */}
                <div className="absolute top-0 left-0 w-12 h-12 border-t border-l border-white/40 z-20" />
                <div className="absolute top-0 right-0 w-12 h-12 border-t border-r border-white/40 z-20" />
                <div className="absolute bottom-0 left-0 w-12 h-12 border-b border-l border-white/40 z-20" />
                <div className="absolute bottom-0 right-0 w-12 h-12 border-b border-r border-white/40 z-20" />
                
                <div className="absolute top-10 left-10 text-[9px] font-mono tracking-[0.5em] text-white/20 animate-pulse z-20 hidden md:block">
                  SCANNING_MANIFEST... 
                </div>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedId(null);
                  }}
                  className="absolute top-6 right-6 md:top-10 md:right-10 text-white/40 hover:text-white transition-all z-[100] p-3 md:p-4 border border-white/10 bg-black group"
                >
                  <X className="w-5 h-5 md:w-6 md:h-6 group-hover:rotate-90 transition-transform" />
                </button>

                <div 
                  className="absolute inset-0 z-[45]"
                  onClick={() => setSelectedId(null)}
                />

                <div 
                  className="flex-1 overflow-y-auto custom-scrollbar pt-24 pb-6 px-6 md:p-24 relative z-[60] pointer-events-auto"
                  onWheel={(e) => {
                    e.stopPropagation();
                  }}
                  onTouchStart={(e) => e.stopPropagation()}
                  onTouchMove={(e) => e.stopPropagation()}
                  onScroll={(e) => e.stopPropagation()}
                  style={{ overscrollBehavior: 'contain' }}
                >
                  <div className="max-w-6xl mx-auto pointer-events-auto">
                    <div className="mb-8 md:mb-24">
                      <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-[8px] md:text-[10px] font-mono tracking-[1em] text-white/30 uppercase mb-4 md:mb-8"
                      >
                        REPOS_IDENT: {selectedItem.id}
                      </motion.div>
                      <motion.h3 
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="text-3xl md:text-8xl lg:text-9xl font-bold tracking-tighter text-white mb-6 md:mb-12 uppercase leading-tight break-words"
                      >
                        {selectedItem.name.replace(/-/g, ' ')}
                      </motion.h3>
                      
                      <div className="flex flex-wrap gap-6 md:gap-12 border-y border-white/10 py-6 md:py-10">
                        {[
                          { icon: Star, label: 'STARS', value: selectedItem.stars },
                          { icon: GitBranch, label: 'STACK', value: selectedItem.language },
                          { icon: Clock, label: 'UPDATED', value: new Date(selectedItem.updatedAt).toLocaleDateString() },
                        ].map((stat, i) => (
                          <div key={stat.label} className="space-y-1 md:space-y-2">
                            <div className="flex items-center gap-2 text-[8px] md:text-[9px] font-mono text-white/30 tracking-[0.3em]">
                              <stat.icon className="w-2 md:w-3 h-2 md:h-3" /> {stat.label}
                            </div>
                            <div className="text-xs md:text-sm font-mono text-white tracking-widest">{stat.value}</div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="grid lg:grid-cols-3 gap-12 md:gap-24">
                      <div className="lg:col-span-2">
                        <h4 className="text-[8px] md:text-[10px] uppercase tracking-[0.5em] text-white/30 mb-4 md:mb-10 font-mono flex items-center gap-3">
                          <Shield className="w-3 md:w-4 h-3 md:h-4" /> README_MANIFEST.md
                        </h4>
                        <div className="prose prose-invert prose-sm md:prose-lg max-w-none bg-white/[0.01] p-6 md:p-20 border border-white/5 font-mono text-white/50 leading-loose terminal-markdown overflow-x-hidden">
                          <ReactMarkdown remarkPlugins={[remarkGfm]}>
                            {readme}
                          </ReactMarkdown>
                        </div>
                      </div>
                      
                      <div className="space-y-10 md:space-y-16">
                        <div className="space-y-4 md:space-y-6">
                          <div className="text-[8px] md:text-[10px] text-white/30 font-mono tracking-[0.5em] uppercase border-b border-white/10 pb-4">Status Reports</div>
                          <div className="space-y-2 md:space-y-3 text-[8px] md:text-[10px] text-white/20 font-mono">
                            <div className="flex justify-between"><span>INTEGRITY:</span> <span className="text-white/60">VERIFIED</span></div>
                            <div className="flex justify-between"><span>LICENSE:</span> <span className="text-white/60">MIT/GPL</span></div>
                            <div className="flex justify-between"><span>VERSION:</span> <span className="text-white/60">1.0.4-BETA</span></div>
                            <div className="flex justify-between"><span>ENCRYPTION:</span> <span className="text-white/60">AES_256</span></div>
                          </div>
                        </div>

                        <a 
                          href={selectedItem.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-center gap-4 bg-white text-black py-6 md:py-8 font-mono text-[10px] md:text-xs tracking-[0.5em] uppercase hover:bg-white/90 transition-all group relative overflow-hidden"
                        >
                          <motion.div 
                            className="absolute inset-0 bg-black/10 translate-x-[-100%]"
                            whileHover={{ x: '100%' }}
                            transition={{ duration: 0.5 }}
                          />
                          <Github className="w-4 md:w-5 h-4 md:h-5" /> Access_Source
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Projects;
