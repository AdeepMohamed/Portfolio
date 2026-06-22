'use client';

import React, { useEffect, useRef, useState } from 'react';

export default function BackgroundTheme() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');

  // Listen to theme changes on documentElement
  useEffect(() => {
    const checkTheme = () => {
      if (typeof document !== 'undefined') {
        const isDark = document.documentElement.classList.contains('dark');
        setTheme(isDark ? 'dark' : 'light');
      }
    };

    // Initial check
    checkTheme();

    // Create a MutationObserver to watch class changes on documentElement
    const observer = new MutationObserver(checkTheme);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Mouse and scroll tracking
    const mouse = { x: width / 2, y: height / 2, tx: width / 2, ty: height / 2 };
    let scrollSpeed = 0;
    let lastScrollY = window.scrollY;

    // Handle resize
    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    // Handle mouse move
    const handleMouseMove = (e: MouseEvent) => {
      mouse.tx = e.clientX;
      mouse.ty = e.clientY;
    };

    // Handle scroll
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      scrollSpeed = currentScrollY - lastScrollY;
      lastScrollY = currentScrollY;
    };

    window.addEventListener('resize', handleResize, { passive: true });
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });

    // Particle settings (Neural Nodes)
    const particleCount = Math.min(Math.floor((width * height) / 16000), 80);
    
    interface Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      radius: number;
      color: string;
      alpha: number;
      pulseSpeed: number;
      pulseVal: number;
    }

    const particles: Particle[] = [];

    // Tech Telemetry logs floating in background
    const techStrings = [
      '01', '10', 'AI_ENGINE', 'ML_MODEL', 'DATA_STREAM', 'NEURAL_NODE', 'MATRIX_INV', 
      'LOSS_0.038', 'EPOCH_500', 'TENSOR_PT', 'SIGMOID', 'REGRESSION',
      'SYS_LOAD_OK', 'WEIGHTS_LOADED', 'MODEL_FIT', 'NUMPY_V3', 'PYTORCH_CUDA'
    ];

    interface TechText {
      x: number;
      y: number;
      vy: number;
      text: string;
      alpha: number;
      pulseVal: number;
      pulseSpeed: number;
    }

    const techTexts: TechText[] = [];
    const textCount = 18;

    // Colors mapping
    const getThemeColors = (currentTheme: 'light' | 'dark') => {
      if (currentTheme === 'dark') {
        return {
          particles: ['#5BA3F5', '#22D3EE', '#A78BFA', '#6FE3D8'],
          textColor: '#6FE3D8',
          lineMaxDist: 150,
        };
      } else {
        return {
          particles: ['#3B82F6', '#06B6D4', '#8B5CF6', '#0D9488'],
          textColor: '#0D9488',
          lineMaxDist: 130,
        };
      }
    };

    let colorsInfo = getThemeColors(theme);

    // Initialize particles
    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        radius: Math.random() * 2.5 + 1.2,
        color: colorsInfo.particles[Math.floor(Math.random() * colorsInfo.particles.length)],
        alpha: Math.random() * 0.35 + 0.25,
        pulseSpeed: Math.random() * 0.015 + 0.005,
        pulseVal: Math.random() * Math.PI,
      });
    }

    // Initialize floating tech texts
    for (let i = 0; i < textCount; i++) {
      techTexts.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vy: -(Math.random() * 0.25 + 0.15),
        text: techStrings[Math.floor(Math.random() * techStrings.length)],
        alpha: Math.random() * 0.14 + 0.06,
        pulseVal: Math.random() * Math.PI,
        pulseSpeed: Math.random() * 0.01 + 0.005,
      });
    }

    // Animation loop
    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      // Smoothly update mouse coordinates
      mouse.x += (mouse.tx - mouse.x) * 0.06;
      mouse.y += (mouse.ty - mouse.y) * 0.06;

      // Decay scroll speed effect
      scrollSpeed *= 0.93;

      // Update color settings dynamically
      colorsInfo = getThemeColors(theme);

      // 1. Draw floating tech telemetry text strings
      ctx.font = '8px monospace';
      ctx.textAlign = 'center';

      techTexts.forEach((t) => {
        // Apply upward drift and scroll-reactive speed
        t.y -= scrollSpeed * 0.08;
        t.y += t.vy;

        // Warp bounds
        if (t.y < -20) {
          t.y = height + 20;
          t.x = Math.random() * width;
          t.text = techStrings[Math.floor(Math.random() * techStrings.length)];
          t.alpha = Math.random() * 0.14 + 0.06;
        }
        if (t.y > height + 20) {
          t.y = -20;
          t.x = Math.random() * width;
        }

        t.pulseVal += t.pulseSpeed;
        const currentAlpha = t.alpha * (1 + Math.sin(t.pulseVal) * 0.2);

        ctx.fillStyle = colorsInfo.textColor;
        ctx.globalAlpha = Math.max(0.02, Math.min(currentAlpha, 0.25));
        ctx.fillText(t.text, t.x, t.y);
      });

      // 2. Draw connection lines between node particles (gradient lines)
      const lineDist = colorsInfo.lineMaxDist;
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < lineDist) {
            const alpha = (1 - dist / lineDist) * 0.22;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            
            // Create gradient line between particle colors
            const grad = ctx.createLinearGradient(
              particles[i].x,
              particles[i].y,
              particles[j].x,
              particles[j].y
            );
            grad.addColorStop(0, particles[i].color);
            grad.addColorStop(1, particles[j].color);
            
            ctx.strokeStyle = grad;
            ctx.lineWidth = 0.85;
            ctx.globalAlpha = alpha;
            ctx.stroke();
          }
        }
      }

      // 3. Draw neural node particles
      particles.forEach((p) => {
        // Apply scroll vertical movement (parallax shift)
        p.y -= scrollSpeed * 0.12;

        // Move particles
        p.x += p.vx;
        p.y += p.vy;

        // Warp screen edges
        if (p.x < -30) p.x = width + 30;
        if (p.x > width + 30) p.x = -30;
        if (p.y < -30) p.y = height + 30;
        if (p.y > height + 30) p.y = -30;

        // Mouse attraction
        const dx = mouse.x - p.x;
        const dy = mouse.y - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 200) {
          const force = (200 - dist) / 2000;
          p.x += dx * force * 0.06;
          p.y += dy * force * 0.06;
        }

        // Pulse size and alpha
        p.pulseVal += p.pulseSpeed;
        const scale = 1 + Math.sin(p.pulseVal) * 0.3;
        const currentAlpha = p.alpha * (1 + Math.sin(p.pulseVal) * 0.15);

        // Draw particle glow
        ctx.beginPath();
        const gradient = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius * scale * 5.0);
        gradient.addColorStop(0, p.color);
        gradient.addColorStop(0.25, p.color);
        gradient.addColorStop(1, 'transparent');
        ctx.fillStyle = gradient;
        ctx.globalAlpha = currentAlpha * 0.75;
        ctx.arc(p.x, p.y, p.radius * scale * 5.0, 0, Math.PI * 2);
        ctx.fill();

        // Draw particle core
        ctx.beginPath();
        ctx.fillStyle = p.color;
        ctx.globalAlpha = currentAlpha * 1.5;
        ctx.arc(p.x, p.y, p.radius * scale, 0, Math.PI * 2);
        ctx.fill();
      });

      ctx.globalAlpha = 1.0;
      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [theme]);

  // Adjust blob opacities based on Dark/Light mode (stronger, more visible glows)
  const isDark = theme === 'dark';
  const blobOpacity1 = isDark ? 0.42 : 0.16;
  const blobOpacity2 = isDark ? 0.38 : 0.14;
  const blobOpacity3 = isDark ? 0.42 : 0.16;
  const blobOpacity4 = isDark ? 0.35 : 0.12;

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 -z-10 h-full w-full overflow-hidden bg-bg-void pointer-events-none transition-colors duration-500"
    >
      {/* Dynamic ambient shifting gradient auroras - 4 large layers */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Top Left - Blue/Cyan */}
        <div 
          className="absolute top-[-15%] left-[-15%] w-[65vw] h-[65vw] rounded-full blur-[110px] animate-blob-float-1" 
          style={{
            background: `radial-gradient(circle, rgba(91, 163, 245, ${blobOpacity1}) 0%, rgba(34, 211, 238, ${blobOpacity1 * 0.25}) 50%, transparent 100%)`
          }}
        />
        {/* Middle Right - Violet/Blue */}
        <div 
          className="absolute top-[25%] right-[-15%] w-[70vw] h-[70vw] rounded-full blur-[125px] animate-blob-float-2" 
          style={{
            background: `radial-gradient(circle, rgba(167, 139, 250, ${blobOpacity2}) 0%, rgba(91, 163, 245, ${blobOpacity2 * 0.25}) 50%, transparent 100%)`
          }}
        />
        {/* Bottom Left - Cyan/Violet */}
        <div 
          className="absolute bottom-[-15%] left-[-5%] w-[65vw] h-[65vw] rounded-full blur-[110px] animate-blob-float-3" 
          style={{
            background: `radial-gradient(circle, rgba(34, 211, 238, ${blobOpacity3}) 0%, rgba(167, 139, 250, ${blobOpacity3 * 0.25}) 50%, transparent 100%)`
          }}
        />
        {/* Bottom Right - Teal/Cyan */}
        <div 
          className="absolute bottom-[20%] right-[-10%] w-[55vw] h-[55vw] rounded-full blur-[120px] animate-blob-float-1" 
          style={{
            background: `radial-gradient(circle, rgba(111, 227, 216, ${blobOpacity4}) 0%, rgba(34, 211, 238, ${blobOpacity4 * 0.25}) 50%, transparent 100%)`,
            animationDelay: '-12s'
          }}
        />
      </div>

      {/* SVG micro-mesh / HUD grid background overlay (with scrolling & pulsing animation) */}
      <div className="absolute inset-0 hud-grid opacity-[0.10] dark:opacity-[0.24] pointer-events-none transition-opacity duration-500" />

      {/* Interactive particle canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 block h-full w-full pointer-events-none" />
    </div>
  );
}
