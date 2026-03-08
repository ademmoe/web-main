"use client";

import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowUpRight, Github, Star, GitBranch, Clock, Shield } from 'lucide-react';
import { useState, useEffect } from 'react';
import { getGithubProjects, getProjectReadme, Project } from '@/lib/github';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

const ProjectCard = ({ item, onClick }: { item: Project, onClick: () => void }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      onClick={onClick}
      className="group relative w-full aspect-square md:aspect-[4/5] bg-black/40 backdrop-blur-xl border border-white/10 overflow-hidden cursor-pointer hover:border-white/40 shadow-[0_0_30px_-15px_rgba(255,255,255,0.1)] transition-all duration-500 rounded-xl"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-white/[0.05] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      
      <div className="p-6 h-full flex flex-col justify-between relative z-10">
        <div className="space-y-4">
          <div className="flex justify-between items-start">
            <div className="space-y-1">
              <span className="text-[10px] font-mono tracking-[0.3em] text-white/30 group-hover:text-white/60 transition-colors block">
                ID: {item.id}
              </span>
            </div>
            <div className="flex items-center gap-2 text-[10px] font-mono text-white/40 tracking-widest bg-white/5 px-2 py-1 rounded-md">
              <Star className="w-3 h-3 fill-white/20" /> {item.stars}
            </div>
          </div>
          
          <div className="space-y-2">
            <h3 className="text-2xl font-bold tracking-tight text-white group-hover:tracking-wider transition-all duration-500 uppercase leading-none truncate">
              {item.name.replace(/-/g, ' ')}
            </h3>
            <span className="inline-block px-2 py-0.5 bg-white/10 text-[10px] font-mono tracking-widest text-white/70 border border-white/20 uppercase rounded">
              {item.language || "Mixed"}
            </span>
          </div>
        </div>

        <div className="space-y-4">
          <div className="h-px w-12 bg-white/20 group-hover:w-full transition-all duration-700" />
          <p className="text-xs text-white/50 leading-relaxed font-mono group-hover:text-white/80 transition-colors line-clamp-3">
            {item.description || "No description provided."}
          </p>
          <div className="flex justify-between items-center text-[10px] text-white/40 font-mono tracking-widest uppercase pt-2">
            <span>{new Date(item.updatedAt).toLocaleDateString()}</span>
            <span className="flex items-center gap-1 group-hover:text-white transition-colors">
              VIEW <ArrowUpRight className="w-3 h-3" />
            </span>
          </div>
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

  const selectedItem = projects.find(e => e.id === selectedId);

  useEffect(() => {
    getGithubProjects().then(data => {
      setProjects(data);
      setLoading(false);
    });
  }, []);

  useEffect(() => {
    if (selectedItem) {
      setReadme('SCANNING_REPOSITORY...');
      getProjectReadme(selectedItem.name).then(setReadme);
    }
  }, [selectedItem]);

  return (
    <section id="projects" className="min-h-screen py-32 flex flex-col justify-center px-6 md:px-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto w-full relative z-10 flex flex-col">
        <div className="mb-16 md:mb-24 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-4 mb-6"
            >
              <div className="w-16 h-px bg-white/40" />
              <span className="text-[10px] uppercase tracking-[0.8em] text-white/50 font-mono">
                UPSTREAM / PROJECTS
              </span>
            </motion.div>
            <h2 className="text-4xl md:text-7xl font-bold tracking-tighter text-white leading-tight uppercase">
              Digital <span className="text-white/20 italic">Core</span>
            </h2>
          </div>
          <div className="text-[10px] text-white/20 font-mono space-y-1 text-right hidden md:block">
            <div>DATA_SOURCE: GITHUB</div>
            <div>STATUS: SYNCHRONIZED</div>
            <div className="text-white/60">TOTAL_MODULES: {projects.length}</div>
          </div>
        </div>

        {loading ? (
          <div className="py-32 flex flex-col items-center justify-center gap-6">
            <div className="w-64 h-1 bg-white/5 overflow-hidden rounded-full">
              <motion.div 
                animate={{ x: ['-100%', '100%'] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                className="w-1/3 h-full bg-white/40"
              />
            </div>
            <div className="text-white/30 font-mono text-[10px] tracking-[0.5em] animate-pulse">INIT_DATA_FETCH...</div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {projects.map((item) => (
              <ProjectCard 
                key={item.id} 
                item={item} 
                onClick={() => setSelectedId(item.id)} 
              />
            ))}
          </div>
        )}

        {/* Modal Overlay for Selected Project */}
        <AnimatePresence>
          {selectedId && selectedItem && (
            <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 md:p-10 lg:p-16">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedId(null)}
                className="absolute inset-0 bg-black/98 backdrop-blur-3xl"
              />
              
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="relative bg-black/80 border border-white/10 w-full h-full max-w-7xl overflow-hidden flex flex-col rounded-2xl shadow-2xl"
              >
                <div className="absolute top-0 right-0 z-[100] p-4 md:p-8">
                  <button
                    onClick={() => setSelectedId(null)}
                    className="text-white/40 hover:text-white transition-all p-3 border border-white/10 bg-black/50 backdrop-blur-md group rounded-full shadow-2xl cursor-pointer"
                  >
                    <X className="w-5 h-5 group-hover:rotate-90 transition-transform" />
                  </button>
                </div>

                <div className="flex-1 overflow-y-auto custom-scrollbar p-6 md:p-16 pt-24 relative z-[60]">
                  <div className="max-w-4xl mx-auto space-y-12">
                    <div>
                      <div className="text-[10px] font-mono tracking-[0.5em] text-white/30 uppercase mb-4">
                        REPOS_IDENT: {selectedItem.id}
                      </div>
                      <h3 className="text-3xl md:text-6xl font-bold tracking-tighter text-white uppercase leading-tight break-words mb-8">
                        {selectedItem.name.replace(/-/g, ' ')}
                      </h3>
                      
                      <div className="flex flex-wrap gap-6 md:gap-12 border-y border-white/10 py-6 bg-white/[0.02] px-6 rounded-xl">
                        {[
                          { icon: Star, label: 'STARS', value: selectedItem.stars },
                          { icon: GitBranch, label: 'STACK', value: selectedItem.language || "Mixed" },
                          { icon: Clock, label: 'UPDATED', value: new Date(selectedItem.updatedAt).toLocaleDateString() },
                        ].map((stat, i) => (
                          <div key={stat.label} className="space-y-1">
                            <div className="flex items-center gap-2 text-[10px] font-mono text-white/40 tracking-[0.2em]">
                              <stat.icon className="w-3 h-3" /> {stat.label}
                            </div>
                            <div className="text-sm font-mono text-white tracking-widest">{stat.value}</div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="grid lg:grid-cols-3 gap-12">
                      <div className="lg:col-span-2 space-y-4">
                        <h4 className="text-[10px] uppercase tracking-[0.3em] text-white/40 font-mono flex items-center gap-3">
                          <Shield className="w-4 h-4" /> README_MANIFEST.md
                        </h4>
                        <div className="prose prose-invert prose-sm md:prose-base max-w-none bg-black/50 p-6 md:p-10 border border-white/5 rounded-xl font-mono text-white/60 leading-relaxed overflow-x-auto">
                          <ReactMarkdown remarkPlugins={[remarkGfm]}>
                            {readme}
                          </ReactMarkdown>
                        </div>
                      </div>
                      
                      <div className="space-y-8">
                        <div className="space-y-4 p-6 bg-white/[0.02] border border-white/5 rounded-xl">
                          <div className="text-[10px] text-white/40 font-mono tracking-[0.3em] uppercase border-b border-white/10 pb-4">Diagnostics</div>
                          <div className="space-y-3 text-[10px] text-white/30 font-mono">
                            <div className="flex justify-between"><span>INTEGRITY:</span> <span className="text-white/80">VERIFIED</span></div>
                            <div className="flex justify-between"><span>LICENSE:</span> <span className="text-white/80">MIT/GPL</span></div>
                            <div className="flex justify-between"><span>ENCRYPTION:</span> <span className="text-white/80">AES_256</span></div>
                          </div>
                        </div>

                        <a 
                          href={selectedItem.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-center gap-3 bg-white text-black py-4 px-6 font-mono text-xs tracking-[0.2em] uppercase hover:bg-white/90 transition-all rounded-lg font-bold"
                        >
                          <Github className="w-5 h-5" /> View Source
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
