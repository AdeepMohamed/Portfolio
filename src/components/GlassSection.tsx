'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';

interface GlassSectionProps {
  id: string;
  children: React.ReactNode;
  className?: string;
}

export default function GlassSection({ id, children, className = '' }: GlassSectionProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  
  // Track scroll position of this section relative to the viewport
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  // Interpolate entry and exit transitions
  const opacityRaw = useTransform(scrollYProgress, [0, 0.15, 0.85, 1], [0, 1, 1, 0]);
  const scaleRaw = useTransform(scrollYProgress, [0, 0.15, 0.85, 1], [0.93, 1, 1, 0.93]);
  const yRaw = useTransform(scrollYProgress, [0, 0.15, 0.85, 1], [60, 0, 0, -60]);

  // Apply smooth springs to prevent stuttering during scroll velocity shifts
  const opacity = useSpring(opacityRaw, { damping: 25, stiffness: 100 });
  const scale = useSpring(scaleRaw, { damping: 25, stiffness: 100 });
  const y = useSpring(yRaw, { damping: 25, stiffness: 100 });

  return (
    <motion.section
      id={id}
      ref={sectionRef}
      style={{
        opacity,
        scale,
        y,
      }}
      className={`relative min-h-screen w-full flex items-center justify-center border-b border-glass-border/30 overflow-hidden ${className}`}
    >
      {children}
    </motion.section>
  );
}
