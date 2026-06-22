'use client';

import React, { useEffect, useRef, useState } from 'react';

interface SkillNode {
  name: string;
  category: 'frontend' | 'backend' | 'creative' | 'systems';
  x: number;
  y: number;
  ox: number; // Original X
  oy: number; // Original Y
  vx: number;
  vy: number;
  radius: number;
  glow: number;
}

const skillsList: Omit<SkillNode, 'x' | 'y' | 'ox' | 'oy' | 'vx' | 'vy' | 'radius' | 'glow'>[] = [
  // Frontend / Web Dev
  { name: 'React.js', category: 'frontend' },
  { name: 'Next.js', category: 'frontend' },
  { name: 'HTML & CSS', category: 'frontend' },
  { name: 'Figma', category: 'frontend' },
  // Creative / AI / UI
  { name: 'Generative AI', category: 'creative' },
  { name: 'Computer Vision', category: 'creative' },
  { name: 'Blender', category: 'creative' },
  { name: 'UI/UX Design', category: 'creative' },
  // Backend / Full Stack
  { name: 'Python & SQL', category: 'backend' },
  { name: 'Django & Flask', category: 'backend' },
  { name: 'PostgreSQL', category: 'backend' },
  { name: 'Supabase', category: 'backend' },
  // Systems / ML & IoT
  { name: 'Machine Learning', category: 'systems' },
  { name: 'Deep Learning', category: 'systems' },
  { name: 'Data Analytics', category: 'systems' },
  { name: 'Jetson Nano & IoT', category: 'systems' }
];

// CSS mapping variables for layout elements
const categoryColorVars = {
  frontend: 'var(--color-accent-blue)',
  creative: 'var(--color-accent-cyan)',
  backend: 'var(--color-accent-violet)',
  systems: 'var(--color-text-primary)'
};

export default function SkillsConstellation() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const nodes = useRef<SkillNode[]>([]);
  const mouse = useRef({ x: -1000, y: -1000, active: false });
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Resize handler
    const resizeCanvas = () => {
      const rect = container.getBoundingClientRect();
      canvas.width = rect.width;
      canvas.height = rect.height;

      // Re-initialize node coordinates based on new size
      initializeNodes(rect.width, rect.height);
    };

    const initializeNodes = (w: number, h: number) => {
      const wPadding = w * 0.15;
      const hPadding = h * 0.15;
      const usableW = w - wPadding * 2;
      const usableH = h - hPadding * 2;

      nodes.current = skillsList.map((skill, index) => {
        // Grid layout distribution with slight randomness
        const col = index % 4;
        const row = Math.floor(index / 4);

        const ox = wPadding + (usableW / 3) * col + (Math.random() - 0.5) * 40;
        const oy = hPadding + (usableH / 3) * row + (Math.random() - 0.5) * 40;

        return {
          ...skill,
          x: ox,
          y: oy,
          ox: ox,
          oy: oy,
          vx: (Math.random() - 0.5) * 0.35,
          vy: (Math.random() - 0.5) * 0.35,
          radius: 5,
          glow: 0
        };
      });
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Mouse events
    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.current.x = e.clientX - rect.left;
      mouse.current.y = e.clientY - rect.top;
      mouse.current.active = true;
    };

    const handleMouseLeave = () => {
      mouse.current.active = false;
      mouse.current.x = -1000;
      mouse.current.y = -1000;
    };

    canvas.addEventListener('mousemove', handleMouseMove);
    canvas.addEventListener('mouseleave', handleMouseLeave);

    // Animation Loop
    let animationFrameId: number;

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const activeCat = (canvas as any).__activeCategory || null;

      // Resolve computed styles from DOM to track theme toggles dynamically
      const rootStyle = getComputedStyle(document.documentElement);
      const blue = rootStyle.getPropertyValue('--color-accent-blue').trim() || '#5BA3F5';
      const cyan = rootStyle.getPropertyValue('--color-accent-cyan').trim() || '#22D3EE';
      const violet = rootStyle.getPropertyValue('--color-accent-violet').trim() || '#A78BFA';
      const text = rootStyle.getPropertyValue('--color-text-primary').trim() || '#F8FAFC';

      const currentCategoryColors = {
        frontend: blue,
        creative: cyan,
        backend: violet,
        systems: text
      };

      // 1. Update node physics
      nodes.current.forEach((node) => {
        // Drifting motion
        node.x += node.vx;
        node.y += node.vy;

        // Keep close to original anchor
        const dx = node.ox - node.x;
        const dy = node.oy - node.y;
        node.vx += dx * 0.0003;
        node.vy += dy * 0.0003;

        // Apply friction
        node.vx *= 0.98;
        node.vy *= 0.98;

        // Mouse attraction
        if (mouse.current.active) {
          const mdx = mouse.current.x - node.x;
          const mdy = mouse.current.y - node.y;
          const dist = Math.sqrt(mdx * mdx + mdy * mdy);

          if (dist < 140) {
            // Pull node slightly closer to mouse
            const force = (140 - dist) / 140;
            node.vx += (mdx / dist) * force * 0.22;
            node.vy += (mdy / dist) * force * 0.22;
            node.glow = Math.min(node.glow + 0.05, 1);
          } else {
            node.glow = Math.max(node.glow - 0.02, 0);
          }
        } else {
          node.glow = Math.max(node.glow - 0.02, 0);
        }

        // Boost glow if it is part of highlighted category
        if (activeCat && node.category === activeCat) {
          node.glow = Math.min(node.glow + 0.08, 1);
        }
      });

      // 2. Draw connection lines
      ctx.lineWidth = 0.8;
      for (let i = 0; i < nodes.current.length; i++) {
        for (let j = i + 1; j < nodes.current.length; j++) {
          const n1 = nodes.current[i];
          const n2 = nodes.current[j];

          // Draw lines if they share category OR are structurally adjacent
          const sameCategory = n1.category === n2.category;
          const distDx = n1.x - n2.x;
          const distDy = n1.y - n2.y;
          const dist = Math.sqrt(distDx * distDx + distDy * distDy);

          // Render link
          if ((sameCategory && dist < 220) || dist < 140) {
            const alpha = sameCategory 
              ? Math.max(0.04, Math.max(n1.glow, n2.glow) * 0.25)
              : Math.max(0.015, Math.max(n1.glow, n2.glow) * 0.08);
            
            const grad = ctx.createLinearGradient(n1.x, n1.y, n2.x, n2.y);
            const c1 = currentCategoryColors[n1.category];
            const c2 = currentCategoryColors[n2.category];
            
            grad.addColorStop(0, hexToRgbA(c1, alpha));
            grad.addColorStop(1, hexToRgbA(c2, alpha));

            ctx.beginPath();
            ctx.strokeStyle = grad;
            ctx.moveTo(n1.x, n1.y);
            ctx.lineTo(n2.x, n2.y);
            ctx.stroke();
          }
        }
      }

      // 3. Draw nodes & text labels
      nodes.current.forEach((node) => {
        const color = currentCategoryColors[node.category];
        const activeColor = node.glow > 0 
          ? hexToRgbA(color, 0.25 + node.glow * 0.45) 
          : hexToRgbA(color, 0.15);

        // Core Node Dot
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius + (node.glow * 1.5), 0, Math.PI * 2);
        ctx.fillStyle = color;
        ctx.shadowBlur = 10 * node.glow;
        ctx.shadowColor = color;
        ctx.fill();
        ctx.shadowBlur = 0; // Reset shadow

        // Glow Ring
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius * 2.8 + (node.glow * 2), 0, Math.PI * 2);
        ctx.strokeStyle = activeColor;
        ctx.lineWidth = 1;
        ctx.stroke();

        // Skill Label Text
        ctx.fillStyle = node.glow > 0.3 
          ? 'var(--color-text-primary)' 
          : 'var(--color-text-muted)';
        ctx.font = '500 11px var(--font-mono)';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        
        const labelX = node.x + 14 + (node.glow * 2);
        ctx.fillText(node.name.toUpperCase(), labelX, node.y);
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      canvas.removeEventListener('mousemove', handleMouseMove);
      canvas.removeEventListener('mouseleave', handleMouseLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  // Update category filter reference on the canvas element safely
  useEffect(() => {
    const canvas = canvasRef.current;
    if (canvas) {
      (canvas as any).__activeCategory = activeCategory;
    }
  }, [activeCategory]);

  const hexToRgbA = (hex: string, alpha: number) => {
    let c = hex.substring(1).split('');
    if (c.length === 3) {
      c = [c[0], c[0], c[1], c[1], c[2], c[2]];
    }
    const r = parseInt(c[0] + c[1], 16);
    const g = parseInt(c[2] + c[3], 16);
    const b = parseInt(c[4] + c[5], 16);
    return `rgba(${r},${g},${b},${alpha})`;
  };

  return (
    <div className="flex flex-col gap-6 w-full h-full">
      {/* HUD-style Category Filters */}
      <div className="flex flex-wrap gap-2.5 z-10 select-none">
        {(['frontend', 'creative', 'backend', 'systems'] as const).map((cat) => {
          const isActive = activeCategory === cat;
          const color = categoryColorVars[cat];

          return (
            <button
              key={cat}
              onClick={() => setActiveCategory(isActive ? null : cat)}
              className="glass-panel px-4 py-2 rounded-sm text-[0.75rem] font-mono tracking-[0.08em] uppercase font-medium transition-all duration-250 flex items-center gap-2 hover:border-accent-cyan cursor-pointer"
              style={{
                borderColor: isActive ? color : 'var(--color-glass-border)',
                boxShadow: isActive ? `0 0 20px ${color}` : 'none'
              }}
            >
              <span className="w-1.5 h-1.5 rounded-full transition-transform duration-250 group-hover:scale-125" style={{ backgroundColor: color }} />
              {cat}
            </button>
          );
        })}
      </div>

      {/* Constellation Canvas Frame */}
      <div 
        ref={containerRef} 
        className="relative flex-grow min-h-[360px] w-full rounded glass-panel bg-bg-deep/30 overflow-hidden"
      >
        {/* Subtle grid lines background inside the card */}
        <div className="absolute inset-0 hud-grid opacity-30 pointer-events-none" />
        <canvas ref={canvasRef} className="absolute inset-0 block h-full w-full" />
      </div>
    </div>
  );
}
