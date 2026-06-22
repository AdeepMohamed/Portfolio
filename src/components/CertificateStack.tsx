'use client';

import React, { useState } from 'react';
import { motion, Variants } from 'framer-motion';
import { Calendar, RefreshCw, Cpu, Code2, ExternalLink, Github } from 'lucide-react';
import { projects } from '@/data/projects';

const hoverGlowClasses = [
  'hover-glow-blue',
  'hover-glow-cyan',
  'hover-glow-violet'
];

export default function CertificateStack() {
  const [flippedCards, setFlippedCards] = useState<{ [key: string]: boolean }>({});
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);
  const [isMobile, setIsMobile] = useState(false);

  React.useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 1024);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const toggleFlip = (id: string) => {
    setFlippedCards((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  // Stack/Fan parameters for layout
  // Flat stack layout (no twist)
  const fanStyles = [
    { rotate: 0, x: -280, y: 0 },
    { rotate: 0, x: -140, y: 0 },
    { rotate: 0, x: 0, y: 0 },
    { rotate: 0, x: 140, y: 0 },
    { rotate: 0, x: 280, y: 0 },
  ];

  const renderCardContent = (project: typeof projects[0], idx: number, isFlipped: boolean, isHovered: boolean, glowClass: string) => {
    return (
      <motion.div
        className={`relative h-full w-full rounded transition-all duration-250 ${isHovered ? glowClass : ''}`}
        style={{
          transformStyle: 'preserve-3d',
        }}
        animate={{
          rotateY: isFlipped ? 180 : 0,
          z: isHovered ? 40 : 0,
          y: isHovered ? -15 : 0
        }}
        transition={{ type: 'spring', damping: 20, stiffness: 150 }}
      >
        {/* CARD FRONT */}
        <div
          className="absolute inset-0 h-full w-full rounded glass-panel glass-sheen-container p-5 flex flex-col justify-between"
          style={{
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
          }}
        >
          {/* Badge header */}
          <div className="flex items-center justify-between border-b border-glass-border pb-3.5">
            <div className="flex items-center gap-1.5">
              <Cpu size={13} strokeWidth={1.5} className="text-text-mono" />
              <span className="font-mono text-[0.75rem] font-medium tracking-[0.08em] text-text-mono">SYS_EXEC // PROJ_{project.id}</span>
            </div>
            <span className="font-mono text-[0.75rem] font-medium tracking-[0.08em] text-text-muted">{project.year}</span>
          </div>

          {/* Image space inside card */}
          <div className="h-28 w-full rounded overflow-hidden relative border border-glass-border bg-bg-deep/50 my-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={project.image}
              alt={project.title}
              className="h-full w-full object-cover opacity-60 group-hover:scale-105 group-hover:opacity-85 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-bg-deep/80 to-transparent" />
          </div>

          {/* Badge Core text */}
          <div className="flex-grow flex flex-col justify-start">
            <h3 className="font-display text-sm font-bold leading-snug text-text-primary px-1">
              {project.title}
            </h3>
            <p className="mt-2 font-sans text-xs text-text-muted leading-relaxed line-clamp-3">
              {project.description}
            </p>
          </div>

          {/* Footer instructions */}
          <div className="flex items-center justify-between border-t border-glass-border pt-3.5 text-text-muted font-mono text-[0.75rem] font-medium tracking-[0.08em]">
            <span className="flex items-center gap-1">
              <Calendar size={11} strokeWidth={1.5} className="text-text-mono" />
              {project.year}
            </span>
            <span className="flex items-center gap-1.5 text-text-mono group-hover:text-text-primary transition-colors duration-250">
              FLIP DETAILS
              <RefreshCw size={11} strokeWidth={1.5} />
            </span>
          </div>
        </div>

        {/* CARD BACK */}
        <div
          className="absolute inset-0 h-full w-full rounded glass-panel glass-sheen-container p-5 flex flex-col justify-between"
          style={{
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)',
          }}
        >
          {/* Secure verify header */}
          <div className="flex items-center justify-between border-b border-glass-border pb-3">
            <div className="flex items-center gap-1.5">
              <Code2 size={13} strokeWidth={1.5} className="text-text-mono" />
              <span className="font-mono text-[0.75rem] font-medium tracking-[0.08em] text-text-mono">SYSTEM STACK</span>
            </div>
            <span className="font-mono text-[0.75rem] font-medium tracking-[0.08em] text-text-muted">#{project.id}</span>
          </div>

          {/* Back details list */}
          <div className="my-3 flex-grow flex flex-col justify-center space-y-3 font-mono">
            <div>
              <span className="text-[0.75rem] font-mono tracking-[0.08em] text-text-muted block uppercase">TECHNOLOGY STACK</span>
              <div className="mt-1 flex flex-wrap gap-1">
                {project.stack.map((tech) => (
                  <span key={tech} className="rounded-sm bg-white/5 border border-glass-border/30 px-2 py-0.5 text-[0.75rem] font-mono tracking-[0.08em] text-text-primary uppercase">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <span className="text-[0.75rem] font-mono tracking-[0.08em] text-text-muted block uppercase">ENGINEERING SCOPE</span>
              <p className="font-sans text-xs text-text-muted mt-1 leading-normal line-clamp-3">
                Built for high-frame-rate rendering, featuring modular structures and customized shaders for optimal performance metrics.
              </p>
            </div>
          </div>

          {/* Redirect Actions */}
          <div className="flex flex-col gap-1.5 border-t border-glass-border pt-3 w-full animate-none">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-1.5 rounded bg-gradient-to-r from-accent-blue via-accent-cyan to-accent-violet px-3 py-2 font-mono text-[0.75rem] font-bold text-bg-void tracking-[0.08em] hover:brightness-105 transition-all cursor-pointer"
              onClick={(e) => e.stopPropagation()}
            >
              LIVE DEMO
              <ExternalLink size={11} strokeWidth={1.5} />
            </a>
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-1.5 rounded border border-glass-border px-3 py-2 font-mono text-[0.75rem] font-bold text-text-primary tracking-[0.08em] hover:border-accent-cyan hover:text-accent-cyan transition-colors cursor-pointer"
              onClick={(e) => e.stopPropagation()}
            >
              REPOSITORY
              <Github size={11} strokeWidth={1.5} />
            </a>
          </div>
        </div>
      </motion.div>
    );
  };

  return (
    <div className="relative z-10 mx-auto max-w-7xl py-20 px-8 lg:px-24 w-full">
      {/* Header */}
      <div className="mb-14 text-center">
        <h2 className="font-display text-4xl font-bold tracking-tight text-text-primary md:text-5xl uppercase">
          SELECTED <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-blue via-accent-cyan to-accent-violet">WORKS</span>
        </h2>
        <p className="mx-auto mt-4 max-w-lg font-sans text-sm text-text-muted">
          A fanned stack of architectural projects. Hover to inspect, click cards to flip and examine engineering specifications and source repositories.
        </p>
      </div>

      {/* Main Stack Container */}
      {isMobile ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-4xl mx-auto py-10 justify-items-center">
          {projects.map((project, idx) => {
            const isFlipped = !!flippedCards[project.id];
            const isHovered = hoveredCard === project.id;
            const glowClass = hoverGlowClasses[idx % hoverGlowClasses.length];

            return (
              <div
                key={project.id}
                style={{ perspective: 1200 }}
                className="h-[360px] w-[250px] cursor-pointer relative"
                onMouseEnter={() => setHoveredCard(project.id)}
                onMouseLeave={() => setHoveredCard(null)}
                onClick={() => toggleFlip(project.id)}
              >
                {renderCardContent(project, idx, isFlipped, isHovered, glowClass)}
              </div>
            );
          })}
        </div>
      ) : (
        <motion.div 
          className="relative flex min-h-[520px] w-full items-center justify-center overflow-x-hidden md:overflow-x-visible py-10"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          <div className="relative flex h-[380px] w-[260px] items-center justify-center">
            {projects.map((project, idx) => {
              const isFlipped = !!flippedCards[project.id];
              const isHovered = hoveredCard === project.id;
              const fan = fanStyles[idx % fanStyles.length];
              const glowClass = hoverGlowClasses[idx % hoverGlowClasses.length];

              const hoveredIdx = projects.findIndex(p => p.id === hoveredCard);
              let xOffset = fan.x;
              if (hoveredIdx !== -1 && hoveredIdx !== idx) {
                const distance = idx - hoveredIdx;
                if (distance === -1) xOffset -= 240;
                else if (distance === 1) xOffset += 240;
                else if (distance < -1) xOffset -= 260;
                else if (distance > 1) xOffset += 260;
              }

              // Motion variants for scroll entrance fanning
              const cardVariants: Variants = {
                hidden: { 
                  opacity: 0,
                  y: 100,
                  scale: 0.8
                },
                visible: {
                  opacity: 1,
                  scale: 1,
                  transition: {
                    type: 'spring',
                    damping: 20,
                    stiffness: 80,
                    delay: idx * 0.12
                  }
                }
              };

              return (
                <motion.div
                  key={project.id}
                  variants={cardVariants}
                  animate={{
                    x: xOffset,
                    y: fan.y,
                    rotate: fan.rotate,
                  }}
                  transition={{
                    type: 'spring',
                    damping: 20,
                    stiffness: 120
                  }}
                  style={{
                    perspective: 1200,
                    zIndex: isHovered ? 50 : 10 + idx,
                  }}
                  className="absolute h-[360px] w-[250px] cursor-pointer"
                  onMouseEnter={() => setHoveredCard(project.id)}
                  onMouseLeave={() => setHoveredCard(null)}
                  onClick={() => toggleFlip(project.id)}
                >
                  {renderCardContent(project, idx, isFlipped, isHovered, glowClass)}
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      )}
    </div>
  );
}
