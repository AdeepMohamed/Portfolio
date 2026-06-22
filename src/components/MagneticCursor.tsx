'use client';

import React, { useEffect, useState, useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function MagneticCursor() {
  const [isVisible, setIsVisible] = useState(false);
  const [isHoveringInteractive, setIsHoveringInteractive] = useState(false);
  const [hoveredElProps, setHoveredElProps] = useState<{
    width: number;
    height: number;
    borderRadius: string;
  } | null>(null);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const ringX = useMotionValue(-100);
  const ringY = useMotionValue(-100);

  // Decoupled spring config: dot is highly responsive; ring is smooth and drags behind
  const dotSpringConfig = { damping: 45, stiffness: 900, mass: 0.1 };
  const ringSpringConfig = { damping: 30, stiffness: 220, mass: 0.75 };

  const dotSpringX = useSpring(mouseX, dotSpringConfig);
  const dotSpringY = useSpring(mouseY, dotSpringConfig);

  const ringSpringX = useSpring(ringX, ringSpringConfig);
  const ringSpringY = useSpring(ringY, ringSpringConfig);

  const isHoveringRef = useRef(false);

  useEffect(() => {
    // Disable custom cursor on touch devices
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    if (isTouch) return;

    // Respect prefers-reduced-motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    setIsVisible(true);
    document.body.classList.add('custom-cursor-active');

    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);

      if (!isHoveringRef.current) {
        ringX.set(e.clientX);
        ringY.set(e.clientY);
      }
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const interactiveEl = target.closest(
        'a, button, input, textarea, select, [role="button"], [data-magnetic]'
      ) as HTMLElement;

      if (interactiveEl) {
        isHoveringRef.current = true;
        setIsHoveringInteractive(true);
        const rect = interactiveEl.getBoundingClientRect();
        const style = window.getComputedStyle(interactiveEl);

        const width = rect.width + 16;
        const height = rect.height + 10;
        const borderRadius = style.borderRadius || '8px';

        setHoveredElProps({
          width,
          height,
          borderRadius,
        });

        // Center coordinates of the button
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;

        ringX.set(centerX);
        ringY.set(centerY);

        // Apply a gentle magnetic drag to the inner dot as well (30% pull to center)
        const dx = e.clientX - centerX;
        const dy = e.clientY - centerY;
        mouseX.set(centerX + dx * 0.35);
        mouseY.set(centerY + dy * 0.35);
      } else {
        isHoveringRef.current = false;
        setIsHoveringInteractive(false);
        setHoveredElProps(null);
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mouseover', handleMouseOver, { passive: true });

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
      document.body.classList.remove('custom-cursor-active');
    };
  }, [mouseX, mouseY, ringX, ringY]);

  if (!isVisible) return null;

  return (
    <>
      {/* Outer Snapping Glass Ring */}
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[9999] origin-center border border-accent-blue/30 backdrop-blur-[2px] shadow-[0_0_15px_rgba(91,163,245,0.15)] flex items-center justify-center"
        style={{
          x: ringSpringX,
          y: ringSpringY,
          translateX: '-50%',
          translateY: '-50%',
          width: isHoveringInteractive && hoveredElProps ? hoveredElProps.width : 28,
          height: isHoveringInteractive && hoveredElProps ? hoveredElProps.height : 28,
          borderRadius: isHoveringInteractive && hoveredElProps ? hoveredElProps.borderRadius : '9999px',
        }}
        animate={{
          borderColor: isHoveringInteractive ? 'var(--color-accent-cyan)' : 'var(--color-accent-blue)',
          backgroundColor: isHoveringInteractive ? 'rgba(34, 211, 238, 0.06)' : 'rgba(91, 163, 245, 0.03)',
        }}
        transition={{ type: 'spring', damping: 25, stiffness: 220 }}
      >
        {/* Subtle tech crosshairs at the corners of the outer cursor (only visible when not hovering elements) */}
        {!isHoveringInteractive && (
          <div className="absolute inset-0 rounded-full border border-dashed border-accent-cyan/20 animate-spin-slow scale-125" />
        )}
      </motion.div>

      {/* Inner Glowing Hologram Dot */}
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[10000] h-1.5 w-1.5 rounded-full bg-accent-cyan shadow-[0_0_8px_var(--color-accent-cyan)]"
        style={{
          x: dotSpringX,
          y: dotSpringY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          scale: isHoveringInteractive ? 1.5 : 1,
          backgroundColor: isHoveringInteractive ? 'var(--color-accent-violet)' : 'var(--color-accent-cyan)',
          boxShadow: isHoveringInteractive 
            ? '0 0 12px var(--color-accent-violet)' 
            : '0 0 8px var(--color-accent-cyan)',
        }}
      />
    </>
  );
}
