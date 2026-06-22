'use client';

import React from 'react';
import { motion } from 'framer-motion';

export default function Hero() {
  const handleScroll = (id: string) => {
    const target = document.getElementById(id);
    if (!target) return;
    const lenis = (window as any).lenis;
    if (lenis) {
      lenis.scrollTo(target, { offset: 0, duration: 1.2 });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
      id="hero" 
      className="relative min-h-screen w-full flex flex-col lg:flex-row items-center justify-between px-6 md:px-16 lg:px-24 pt-28 pb-16 overflow-hidden bg-[#0a0a0a]"
    >
      {/* Decorative background grid (drifting scrolling grid) */}
      <div className="absolute inset-0 hud-grid opacity-[0.06] pointer-events-none" />

      {/* Hero Content Left */}
      <div className="z-10 flex-grow max-w-2xl text-left mt-8 lg:mt-0 flex flex-col justify-center">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center gap-2 mb-4"
        >
          <span className="h-[2px] w-8 bg-accent-gradient" />
          <span className="font-mono text-[10px] tracking-widest text-[#ff7a30] uppercase">
            B.TECH AI & DATA SCIENCE
          </span>
        </motion.div>

        {/* Big bold headline: "HI, I'M ADEEP MOHAMED P" */}
        <motion.h1 
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="ds-h1 text-[clamp(2.5rem,6vw,5.5rem)] text-white tracking-tight"
        >
          HI, I&apos;M <span className="text-accent-gradient">ADEEP MOHAMED P</span>
        </motion.h1>

        {/* Subheading: tagline describing role */}
        <motion.p 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-6 font-mono text-[11px] md:text-[13px] tracking-[0.25em] text-white/60 uppercase"
        >
          AI & Data Science Developer // Full Stack Architect
        </motion.p>

        {/* Action button */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-10"
        >
          <button 
            onClick={() => handleScroll('contact')}
            className="btn-pill"
          >
            Contact Me
          </button>
        </motion.div>
      </div>

      {/* Hero Avatar / Abstract Graphic Right */}
      <div className="relative z-10 flex items-center justify-center h-[350px] w-[350px] md:h-[450px] md:w-[450px] mt-12 lg:mt-0 select-none">
        {/* Animated outer ring */}
        <motion.div 
          className="absolute inset-0 rounded-full border border-white/5 bg-gradient-to-tr from-[#7b2ff7]/10 via-[#f72fa3]/5 to-transparent blur-[1px]"
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 25, ease: 'linear' }}
        />
        
        {/* Secondary rotating ring */}
        <motion.div 
          className="absolute inset-4 rounded-full border border-dashed border-[#f72fa3]/20"
          animate={{ rotate: -360 }}
          transition={{ repeat: Infinity, duration: 30, ease: 'linear' }}
        />

        {/* Central interactive neural data sphere (avatar replacement) */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.0, ease: 'easeOut' }}
          className="relative h-48 w-48 md:h-64 md:w-64 rounded-full bg-accent-gradient shadow-[0_0_50px_rgba(247,47,163,0.3)] flex items-center justify-center overflow-hidden"
        >
          <div className="absolute inset-1.5 rounded-full bg-[#0a0a0a] flex items-center justify-center overflow-hidden">
            {/* Inner glowing tech core */}
            <div className="absolute h-24 w-24 md:h-32 md:w-32 rounded-full bg-accent-gradient opacity-20 blur-xl animate-pulse" />
            
            {/* Stylized AI/ML code mesh overlay */}
            <div className="z-10 font-mono text-[9px] text-[#ff7a30] opacity-40 text-center leading-normal">
              {"{ epoch: 500 }\n[ neural_net_active ]\nloss: 0.038\naccuracy: 98.4%\ncuda: true"}
            </div>
            
            {/* Stylized placeholder reminder */}
            {/* TODO: Add Adeep's photo/avatar */}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
