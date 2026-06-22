'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Cpu, Terminal, Shield, Layers, Sparkles, Activity } from 'lucide-react';

interface TechItem {
  name: string;
  desc: string;
  icon: React.ReactNode;
  color: string;
  glowClass: string;
}

const techItems: TechItem[] = [
  {
    name: 'REACT',
    desc: 'STATE / SPA',
    icon: <Cpu size={14} strokeWidth={1.5} />,
    color: 'var(--color-accent-cyan)',
    glowClass: 'hover-glow-cyan'
  },
  {
    name: 'NEXT.JS',
    desc: 'SSR / ROUTER',
    icon: <Layers size={14} strokeWidth={1.5} />,
    color: 'var(--color-accent-blue)',
    glowClass: 'hover-glow-blue'
  },
  {
    name: 'TYPESCRIPT',
    desc: 'STATIC_TYPE',
    icon: <Terminal size={14} strokeWidth={1.5} />,
    color: 'var(--color-accent-cyan)',
    glowClass: 'hover-glow-cyan'
  },
  {
    name: 'RUST',
    desc: 'WASM_TARGET',
    icon: <Shield size={14} strokeWidth={1.5} />,
    color: 'var(--color-accent-violet)',
    glowClass: 'hover-glow-violet'
  },
  {
    name: 'WEBGL',
    desc: 'GPU_RENDER',
    icon: <Activity size={14} strokeWidth={1.5} />,
    color: 'var(--color-accent-cyan)',
    glowClass: 'hover-glow-cyan'
  },
  {
    name: 'GSAP',
    desc: 'TIMELINE',
    icon: <Sparkles size={14} strokeWidth={1.5} />,
    color: 'var(--color-accent-violet)',
    glowClass: 'hover-glow-violet'
  }
];

export default function FloatingSideDecorations() {
  const [logs, setLogs] = useState<string[]>([
    'SYS_INIT: OK',
    'HOST_READY: TRUE',
    'WEBGL_ORB: ACTIVE',
    'MEMORY_ALLOC: 96.4%'
  ]);

  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isVisible = scrollY < 150;

  // Append random scientific/system logs to simulate a terminal/robot running
  useEffect(() => {
    const commands = [
      'SYS_POLL: CRON_JOB_ACTIVE',
      'REFRACTION_INDEX: 1.482',
      'CORE_TEMP: 38.6C // NOMINAL',
      'NODES_LOADED: 2432',
      'TELEMETRY_STREAM: SECURE',
      'RESOLVING_GRAVITATIONAL_PULL',
      'WASM_COMPILATION: COMPLETE',
      'PHYSICS_ATTRACTOR: ACTIVE',
      'RENDER_PIPELINE: 60_FPS',
      'SIG_KEY: 0x8C4E3D2B'
    ];

    const interval = setInterval(() => {
      setLogs((prev) => {
        const next = [...prev];
        if (next.length > 5) next.shift();
        const randCmd = commands[Math.floor(Math.random() * commands.length)];
        const timestamp = new Date().toLocaleTimeString('en-US', { hour12: false });
        next.push(`[${timestamp}] ${randCmd}`);
        return next;
      });
    }, 4500);

    return () => clearInterval(interval);
  }, []);

  return (
    <>
      {/* LEFT SIDEBAR HUD - Removed as per user request */}

      {/* RIGHT SIDEBAR HUD - Floating skills/technology capsules */}
      <motion.div 
        className="fixed right-4 lg:right-8 top-[18vh] h-[70vh] w-64 z-30 hidden xl:flex flex-col justify-between select-none pointer-events-none text-right items-end"
        animate={{ 
          opacity: isVisible ? 1 : 0,
          y: isVisible ? 0 : 25,
          pointerEvents: isVisible ? 'auto' : 'none'
        }}
        transition={{ duration: 0.4, ease: 'easeInOut' }}
      >
        {/* Top header widget */}
        <div className="flex flex-col gap-2 items-end">
          <div className="flex items-center gap-2">
            <span className="font-mono text-[0.75rem] font-medium tracking-[0.08em] text-text-mono uppercase">TECH_MATRIX // R_CORE</span>
            <span className="w-1.5 h-1.5 bg-accent-cyan rounded-full" />
          </div>
          <div className="w-16 h-[1px] bg-glass-border" />
        </div>

        {/* Tech item float list */}
        <div className="flex-grow flex flex-col justify-center items-end gap-5 py-6">
          {techItems.map((item, idx) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, x: 15 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 * idx, duration: 0.6 }}
              className="pointer-events-auto"
            >
              {/* Float container with alternating speed */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{
                  repeat: Infinity,
                  duration: 4 + (idx % 3) * 1.2,
                  ease: 'easeInOut'
                }}
                className={`glass-panel p-2.5 rounded flex items-center gap-3 cursor-pointer transition-all duration-250 w-[170px] ${item.glowClass}`}
              >
                {/* Visual Icon with border */}
                <div 
                  className="w-7 h-7 rounded flex items-center justify-center border transition-colors duration-250"
                  style={{
                    borderColor: `${item.color}25`,
                    backgroundColor: `${item.color}05`,
                    color: item.color
                  }}
                >
                  {item.icon}
                </div>
                
                {/* Tech specifications */}
                <div className="text-left font-mono leading-none">
                  <span className="block text-[0.75rem] font-bold tracking-[0.08em] text-text-primary uppercase">
                    {item.name}
                  </span>
                  <span className="block text-[0.75rem] font-medium tracking-[0.08em] text-text-muted mt-1 uppercase">
                    {item.desc}
                  </span>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>


      </motion.div>
    </>
  );
}
