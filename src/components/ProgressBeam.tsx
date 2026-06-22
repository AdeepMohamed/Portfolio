'use client';

import React, { useEffect, useState } from 'react';
import { motion, useScroll } from 'framer-motion';

const sections = [
  { id: 'hero', label: 'HERO' },
  { id: 'about', label: 'ABOUT' },
  { id: 'certificates', label: 'CERTIFICATES' },
  { id: 'projects', label: 'PROJECTS' },
  { id: 'gallery', label: 'COMPETITIONS' },
  { id: 'contact', label: 'CONTACT' }
];

export default function ProgressBeam() {
  const { scrollYProgress } = useScroll();
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + window.innerHeight / 3;

      for (const section of sections) {
        const el = document.getElementById(section.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section.id);
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    // Initial check
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleScrollTo = (id: string) => {
    const target = document.getElementById(id);
    if (!target) return;

    const lenisInstance = (window as any).lenis;
    if (lenisInstance) {
      lenisInstance.scrollTo(target, { offset: 0, duration: 1.5 });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="fixed right-6 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-center md:flex">
      {/* Background Track */}
      <div className="relative h-64 w-[2px] bg-white/5">
        {/* Glow fill line */}
        <motion.div
          className="absolute top-0 w-full bg-gradient-to-b from-accent-blue via-accent-cyan to-accent-violet shadow-[0_0_8px_rgba(34,211,238,0.6)]"
          style={{
            height: '100%',
            scaleY: scrollYProgress,
            originY: 0,
          }}
        />

        {/* Section Anchors */}
        <div className="absolute inset-y-0 -left-[5px] flex flex-col justify-between py-1">
          {sections.map((section, idx) => {
            const isActive = activeSection === section.id;
            return (
              <button
                key={section.id}
                onClick={() => handleScrollTo(section.id)}
                className="group relative flex h-3 w-3 items-center justify-center outline-none"
                aria-label={`Scroll to ${section.label}`}
              >
                {/* Node Dot */}
                <motion.div
                  className="h-2 w-2 rounded-full border border-glass-border bg-bg-void transition-all duration-300"
                  animate={{
                    scale: isActive ? 1.3 : 1,
                    borderColor: isActive ? 'var(--color-accent-cyan)' : 'var(--color-glass-border)',
                    backgroundColor: isActive ? 'var(--color-accent-cyan)' : 'var(--color-bg-void)',
                    boxShadow: isActive ? '0 0 10px var(--color-accent-cyan)' : 'none',
                  }}
                />

                {/* Floating HUD Label */}
                <div className="absolute right-6 top-1/2 -translate-y-1/2 translate-x-2 opacity-0 pointer-events-none transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100">
                  <div className="glass-panel px-2.5 py-1 rounded text-[9px] font-mono tracking-widest text-accent-cyan whitespace-nowrap">
                    {section.label}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
