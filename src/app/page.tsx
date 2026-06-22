'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Cpu, ArrowUp, Zap, Server, Shield } from 'lucide-react';

// Import custom sections and components
import HeroScene from '@/components/HeroScene';
import SkillsConstellation from '@/components/SkillsConstellation';
import ProjectRail from '@/components/ProjectRail';
import CertificateStack from '@/components/CertificateStack';
import GlassShelfGallery from '@/components/GlassShelfGallery';
import Contact from '@/components/Contact';
import GlassSection from '@/components/GlassSection';

export default function Home() {

  const handleScrollToNext = (id: string) => {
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
    <>
      <main className="relative min-h-screen w-full bg-bg-void overflow-x-hidden selection:bg-accent-cyan/20 selection:text-accent-cyan">
        {/* HUD Scanner Scanlines overlay */}
        <div className="pointer-events-none fixed inset-0 z-30 h-full w-full bg-gradient-to-b from-transparent via-white/[0.003] to-transparent bg-[size:100%_4px] opacity-40" />

        {/* 1. HERO SECTION */}
        <section 
          id="hero" 
          className="relative h-screen w-full flex flex-col justify-between items-center text-center px-6 overflow-hidden border-b border-glass-border/30"
        >
          {/* Interactive WebGL Orb background */}
          <HeroScene />
          
          {/* Subtle grid lines background overlay */}
          <div className="absolute inset-0 hud-grid opacity-[0.15] pointer-events-none" />

          {/* Empty top block to help center content vertically */}
          <div className="h-10" />

          {/* Materializing Hero Text */}
          <div className="z-10 max-w-4xl px-4 mt-16 md:mt-0">
            {/* Logo badge */}
            <motion.div 
              initial={{ opacity: 0, y: -15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded border border-accent-cyan/20 bg-accent-cyan/5 backdrop-blur-sm mb-6"
            >
              <Cpu size={12} className="text-accent-cyan animate-spin-slow" />
              <span className="font-mono text-[9px] tracking-widest text-accent-cyan">HOLOGRAPH // DEV_ENVIRONMENT v2.6</span>
            </motion.div>

            {/* Core Name Headline with blur refraction entry */}
            <motion.h1 
              initial={{ opacity: 0, filter: 'blur(10px)', y: 25 }}
              animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
              transition={{ type: 'spring', damping: 20, stiffness: 80, delay: 0.4 }}
              className="font-display text-[clamp(2.1rem,6vw,5.5rem)] font-extrabold tracking-tighter leading-none text-text-primary whitespace-nowrap"
            >
              ADEEP <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-blue via-accent-cyan to-accent-violet drop-shadow-[0_0_15px_rgba(6,182,212,0.4)]">MOHAMED P</span>
            </motion.h1>

            {/* Subheading / Tagline */}
            <motion.p 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              className="mt-6 font-mono text-xs md:text-sm tracking-[0.25em] text-text-muted uppercase"
            >
              AI & Data Science Developer // Full Stack Architect
            </motion.p>
          </div>

          {/* Scroll cues at bottom */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
            className="z-10 pb-8 flex flex-col items-center select-none"
          >
            <button 
              onClick={() => handleScrollToNext('about')}
              className="flex flex-col items-center gap-2 group text-text-muted hover:text-accent-cyan transition-colors"
            >
              <span className="font-mono text-[9px] tracking-widest uppercase">INITIALIZE PORTFOLIO</span>
              <div className="h-9 w-5 rounded-full border border-glass-border p-1 flex justify-center bg-bg-void/40 backdrop-blur-sm group-hover:border-accent-cyan transition-colors">
                <motion.div 
                  className="h-1.5 w-1.5 rounded-full bg-accent-cyan"
                  animate={{ y: [0, 16, 0] }}
                  transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
                />
              </div>
            </button>
          </motion.div>
        </section>

        {/* 2. ABOUT / SKILLS CONSTELLATION SECTION */}
        <GlassSection id="about" className="py-24 px-6 md:px-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 w-full max-w-7xl items-center">
            
            {/* Left Text Bio column */}
            <div className="space-y-6">
              <div className="flex items-center gap-2 font-mono text-[10px] tracking-widest text-accent-violet">
                <span className="h-1.5 w-1.5 rounded-full bg-accent-violet" />
                SYSTEM_INFO // EXECUTIVE_BIO
              </div>
              
              <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-text-primary leading-tight">
                BUILDING INTELLIGENT SYSTEMS AND DATA PIPELINES.
              </h2>
              
              <p className="font-sans text-sm text-text-muted leading-relaxed">
                I am a B.Tech Artificial Intelligence & Data Science student at Karpagam Academy of Higher Education. I specialize in AI, Machine Learning, Data Analytics, Full Stack Development, and IoT solutions.
              </p>

              <p className="font-sans text-sm text-text-muted leading-relaxed">
                By combining data analytics techniques with modern web frameworks, I build intelligent systems and integrated hardware automation prototypes that solve practical issues.
              </p>

              {/* Core Stats HUD panel */}
              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-glass-border/40 select-none">
                <div className="glass-panel p-3.5 rounded border-glass-border">
                  <div className="flex items-center gap-1 text-[9px] font-mono tracking-wider text-accent-blue">
                    <Zap size={11} />
                    AI & ML
                  </div>
                  <span className="block mt-1.5 font-display text-sm font-bold text-text-primary uppercase">PyTorch / TF</span>
                </div>
                
                <div className="glass-panel p-3.5 rounded border-glass-border">
                  <div className="flex items-center gap-1 text-[9px] font-mono tracking-wider text-accent-cyan">
                    <Server size={11} />
                    FULL STACK
                  </div>
                  <span className="block mt-1.5 font-display text-sm font-bold text-text-primary uppercase">Django / Next</span>
                </div>

                <div className="glass-panel p-3.5 rounded border-glass-border">
                  <div className="flex items-center gap-1 text-[9px] font-mono tracking-wider text-accent-violet">
                    <Shield size={11} />
                    EMBEDDED
                  </div>
                  <span className="block mt-1.5 font-display text-sm font-bold text-text-primary uppercase">IoT / Jetson</span>
                </div>
              </div>
            </div>

            {/* Right Constellation Canvas Column */}
            <div className="h-[460px] w-full flex items-center justify-center">
              <SkillsConstellation />
            </div>

          </div>
        </GlassSection>

        {/* 3. VERIFIED CREDENTIALS SECTION (PINS & SCROLLS HORIZONTALLY) */}
        <div id="certificates">
          <ProjectRail />
        </div>

        {/* 4. SELECTED WORKS SECTION (3D STACK) */}
        <GlassSection id="projects" className="bg-bg-deep/10">
          <CertificateStack />
        </GlassSection>


        {/* 5. VISUAL CHRONICLES SECTION */}
        <GlassSection id="gallery" className="bg-bg-void/40">
          <GlassShelfGallery />
        </GlassSection>

        {/* 6. CONTACT INTERFACE SECTION */}
        <Contact />

        {/* 7. FOOTER */}
        <footer className="relative z-10 w-full border-t border-glass-border/30 bg-bg-void px-6 py-8 md:px-16 flex flex-col md:flex-row justify-between items-center gap-4">
          
          {/* Left copyright details */}
          <div className="font-mono text-[9px] tracking-wider text-text-muted flex items-center gap-2">
            <span>© 2026 ADEEP MOHAMED P</span>
          </div>

          {/* Right back to top glowing beam */}
          <button
            onClick={() => handleScrollToNext('hero')}
            className="group flex items-center gap-2 rounded-full border border-glass-border px-3.5 py-1.5 font-mono text-[8px] tracking-widest text-text-muted hover:border-accent-cyan hover:text-accent-cyan transition-all duration-300 bg-bg-void/60 shadow-[0_0_10px_rgba(0,0,0,0.5)]"
          >
            BACK TO APEX
            <ArrowUp size={10} className="group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </footer>
      </main>
    </>
  );
}
