'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useScroll, useVelocity, useTransform, useSpring } from 'framer-motion';
import { ShieldCheck, Calendar, ExternalLink, X, Award, CheckCircle2 } from 'lucide-react';
import { certificates, Certificate } from '@/data/certificates';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

const hoverGlowClasses = [
  'hover-glow-blue',
  'hover-glow-cyan',
  'hover-glow-violet'
];

export default function ProjectRail() {
  const triggerRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const [selectedCert, setSelectedCert] = useState<Certificate | null>(null);
  const [isMobile, setIsMobile] = useState(false);

  // Monitor screen size to bypass scroll-jack on small screens
  useEffect(() => {
    const checkSize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkSize();
    window.addEventListener('resize', checkSize);
    return () => window.removeEventListener('resize', checkSize);
  }, []);

  // GSAP ScrollTrigger for horizontal scrolling translation
  useEffect(() => {
    if (isMobile) return;

    gsap.registerPlugin(ScrollTrigger);

    const rail = railRef.current;
    const trigger = triggerRef.current;
    if (!rail || !trigger) return;

    // Calculate dynamic distance to scroll horizontally
    const getScrollAmount = () => -(rail.scrollWidth - window.innerWidth + 80);

    const ctx = gsap.context(() => {
      gsap.to(rail, {
        x: getScrollAmount,
        ease: 'none',
        scrollTrigger: {
          trigger: trigger,
          pin: true,
          scrub: 0.6,
          start: 'top top',
          end: () => `+=${rail.scrollWidth}`,
          invalidateOnRefresh: true,
        },
      });
    }, triggerRef);

    return () => {
      ctx.revert();
    };
  }, [isMobile]);

  // Framer Motion scroll velocity tracking for 3D card tilt
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const rawTilt = useTransform(scrollVelocity, [-3000, 3000], [-18, 18]);
  const tiltSpring = useSpring(rawTilt, { damping: 25, stiffness: 200 });

  return (
    <div ref={triggerRef} className="relative z-10 w-full">
      {/* Scrollable track spacer for pinning */}
      <div className={`${isMobile ? 'py-16 px-6' : 'min-h-[130vh]'} w-full bg-bg-void/40`}>
        {/* Section sticky viewport frame */}
        <div className={`${isMobile ? 'relative' : 'sticky top-0 h-screen w-screen overflow-hidden flex flex-col justify-center'} px-6 md:px-16 lg:px-24`}>
          
          {/* Header Description */}
          <div className="mb-10 max-w-xl md:mb-12">
            <h2 className="font-display text-4xl font-bold tracking-tight text-text-primary md:text-5xl uppercase">
              VERIFIED <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-blue via-accent-cyan to-accent-violet">CREDENTIALS</span>
            </h2>
            <p className="mt-4 font-sans text-sm text-text-muted leading-relaxed">
              Verified credentials, certificates, and academic qualifications earned through professional programs and internships. Click any card to view full details.
            </p>
          </div>

          {/* Horizontal certificates rail */}
          <div 
            ref={railRef} 
            className={`${isMobile ? 'flex flex-col gap-6' : 'flex gap-8 items-center w-max pr-32'}`}
          >
            {certificates.map((cert, idx) => {
              const glowClass = hoverGlowClasses[idx % hoverGlowClasses.length];
              return (
                <motion.div
                  key={cert.id}
                  onClick={() => setSelectedCert(cert)}
                  className={`group relative h-[420px] w-full max-w-sm md:w-[360px] glass-panel glass-sheen-container rounded p-6 flex flex-col justify-between cursor-pointer select-none transition-all duration-250 ${glowClass}`}
                  style={{
                    // Dynamically tilt cards on Y-axis and skew based on scroll velocity (Desktop only)
                    rotateY: isMobile ? 0 : tiltSpring,
                    skewX: isMobile ? 0 : useTransform(tiltSpring, (val) => val * -0.2),
                    transformStyle: 'preserve-3d',
                    perspective: 1000,
                  }}
                  whileHover={{ y: -8, scale: 1.01 }}
                  transition={{ type: 'spring', damping: 20, stiffness: 300 }}
                >
                  {/* Visual Glass Hologram Pill */}
                  <div className="absolute right-6 top-6 rounded-full border border-glass-border px-3 py-1 font-mono text-[0.75rem] font-medium tracking-[0.08em] text-text-mono bg-white/[0.01]">
                    VERIFY // {cert.id.toUpperCase()}
                  </div>

                  {/* Image space inside certificate card */}
                  <div className="h-28 w-full rounded overflow-hidden relative border border-glass-border bg-bg-deep/50 mt-4 my-2">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={cert.image}
                      alt={cert.title}
                      className="h-full w-full object-cover opacity-65 group-hover:scale-105 group-hover:opacity-85 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-bg-deep/80 to-transparent" />
                  </div>
 
                  {/* Details Footer */}
                  <div className="mt-4 flex-grow flex flex-col justify-end">
                    <span className="font-mono text-[0.75rem] font-medium tracking-[0.08em] text-text-mono">
                      {cert.issuer.toUpperCase()}
                    </span>
                    <h3 className="mt-2 font-display text-lg font-bold tracking-tight text-text-primary leading-snug">
                      {cert.title}
                    </h3>
                    <p className="mt-2 font-sans text-xs text-text-muted leading-relaxed line-clamp-2">
                      {cert.description ? cert.description : `Completed and verified by ${cert.issuer} on ${cert.date}.`}
                    </p>
                  </div>

                  {/* Technical security details at bottom */}
                  <div className="mt-4 flex items-center justify-between border-t border-glass-border pt-4 text-text-muted font-mono text-[0.75rem] font-medium tracking-[0.08em]">
                    <span className="flex items-center gap-1.5">
                      <Calendar size={12} strokeWidth={1.5} className="text-text-muted" />
                      {cert.date.toUpperCase()}
                    </span>
                    <span className="flex items-center gap-1.5 text-text-mono group-hover:text-text-primary transition-colors duration-250">
                      VIEW CERTIFICATE
                      <CheckCircle2 size={12} strokeWidth={1.5} />
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Expanded Certificate Details Glass Modal */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[150] flex items-center justify-center bg-bg-void/70 p-4 backdrop-blur-md"
          >
            {/* Modal Box */}
            <motion.div
              initial={{ scale: 0.95, y: 20, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.95, y: 20, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="relative max-h-[95vh] w-full max-w-xl overflow-y-auto rounded-lg border border-glass-border bg-bg-deep/80 glass-panel p-8"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedCert(null)}
                className="absolute right-6 top-6 rounded-full border border-glass-border p-1.5 text-text-muted hover:border-accent-cyan hover:text-accent-cyan transition-colors cursor-pointer animate-none"
                aria-label="Close modal"
              >
                <X size={16} />
              </button>

              {/* Tag / Category details */}
              <div className="flex items-center gap-3">
                <span className="font-mono text-[0.75rem] font-medium tracking-[0.08em] text-text-mono flex items-center gap-1.5">
                  <ShieldCheck size={14} strokeWidth={1.5} className="text-text-mono" />
                  AUTHENTICATED RECORD
                </span>
                <span className="h-1.5 w-1.5 rounded-full bg-glass-border" />
                <span className="font-mono text-[0.75rem] font-medium tracking-[0.08em] text-text-muted">
                  ID // {selectedCert.id.toUpperCase()}
                </span>
              </div>

              {/* Title */}
              <h3 className="mt-4 font-display text-2xl font-bold tracking-tight text-text-primary">
                {selectedCert.title}
              </h3>

              {/* Content Grid */}
              <div className="mt-6 flex flex-col gap-5">
                
                {/* Certificate image preview if available */}
                {selectedCert.image && (
                  <div className="h-48 w-full rounded overflow-hidden relative border border-glass-border bg-bg-deep/50 my-1">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={selectedCert.image}
                      alt={selectedCert.title}
                      className="h-full w-full object-contain bg-white/5"
                    />
                  </div>
                )}
                
                {/* Certificate details panel */}
                <div className="glass-whisper rounded p-5 font-mono space-y-4 text-text-muted">
                  <div className="grid grid-cols-2 gap-4 text-xs border-b border-glass-border/30 pb-3">
                    <div>
                      <span className="text-[0.75rem] font-mono tracking-[0.08em] text-text-muted uppercase">ISSUING BODY</span>
                      <span className="text-sm font-sans text-text-primary block font-medium mt-1">{selectedCert.issuer}</span>
                    </div>
                    <div>
                      <span className="text-[0.75rem] font-mono tracking-[0.08em] text-text-muted uppercase">DATE EARNED</span>
                      <span className="text-sm font-sans text-text-primary block font-medium mt-1">{selectedCert.date}</span>
                    </div>
                  </div>
                  
                  <div>
                    <span className="text-[0.75rem] font-mono tracking-[0.08em] text-text-muted uppercase">DESCRIPTION</span>
                    <p className="text-sm font-sans text-text-muted leading-relaxed mt-1">
                      {selectedCert.description ? selectedCert.description : `Completed and verified by ${selectedCert.issuer} on ${selectedCert.date}.`}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 pt-2 text-[0.75rem] text-text-muted/80">
                    <Award size={14} strokeWidth={1.5} className="text-text-mono" />
                    <span>CREDENTIAL STATUS: VERIFIED // {selectedCert.id.toUpperCase()}</span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-4">
                  <button
                    onClick={() => setSelectedCert(null)}
                    className="flex-grow rounded bg-gradient-to-r from-accent-blue via-accent-cyan to-accent-violet px-4 py-2.5 font-mono text-[0.75rem] font-bold text-bg-void tracking-[0.08em] hover:brightness-105 transition-all cursor-pointer"
                  >
                    CLOSE
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
