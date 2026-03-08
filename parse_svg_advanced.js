const fs = require('fs');

const svgData = fs.readFileSync('public/glider_outline.svg', 'utf8');

const pathRegex = /<path d="([^"]*)"\s+fill="[^"]*"\s+transform="([^"]*)"/g;

let match;
const paths = [];

while ((match = pathRegex.exec(svgData)) !== null) {
  const d = match[1];
  // Filter out the massive background rectangle which starts with M0 0 C900.9 0 1801.8 0 2730 0
  if (d.startsWith("M0 0 C900.9") || d.length < 50) continue;
  
  paths.push({
    d: d,
    transform: match[2]
  });
}

console.log(`Found ${paths.length} paths`);

const componentCode = `
"use client";
import { motion } from 'framer-motion';

export default function GliderCanvas() {
  const drawLine: any = {
    hidden: { pathLength: 0, opacity: 0 },
    visible: {
      pathLength: 1,
      opacity: 1,
      transition: { 
        pathLength: { duration: 8, ease: "easeInOut" }, 
        opacity: { duration: 2 }
      }
    }
  };

  return (
    <svg viewBox="0 0 2730 1536" className="w-[100%] h-[100%] max-w-none stroke-white fill-none stroke-[1.5px] opacity-70 drop-shadow-[0_0_8px_rgba(255,255,255,0.4)]">
      <motion.g variants={{ visible: { transition: { staggerChildren: 0.003 } } }} initial="hidden" animate="visible" strokeLinejoin="round" strokeLinecap="round">
        ${paths.map((p, i) => `<motion.path key={${i}} variants={drawLine} d="${p.d}" transform="${p.transform}" />`).join('\n        ')}
      </motion.g>
    </svg>
  );
}
`;

fs.writeFileSync('src/components/GliderCanvas.tsx', componentCode);
console.log("Wrote src/components/GliderCanvas.tsx");
