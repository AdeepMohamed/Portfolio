'use client';

import React from 'react';
import dynamic from 'next/dynamic';

// Dynamically import WebGL elements to prevent Server-Side Rendering (SSR) canvas errors
const HolographicOrb = dynamic(() => import('./HolographicOrb'), {
  ssr: false,
  loading: () => (
    <div className="absolute inset-0 flex items-center justify-center bg-bg-void/10">
      {/* Sleek tech loader */}
      <div className="relative flex items-center justify-center h-16 w-16">
        <div className="absolute h-full w-full rounded-full border-t-2 border-r-2 border-accent-cyan/80 animate-spin" />
        <div className="absolute h-10 w-10 rounded-full border-b-2 border-l-2 border-accent-violet/60 animate-spin-reverse" />
        <div className="h-2 w-2 rounded-full bg-accent-blue animate-pulse" />
      </div>
    </div>
  ),
});

export default function HeroScene() {
  return (
    <div className="absolute inset-0 z-0 h-full w-full overflow-hidden pointer-events-none">
      <HolographicOrb />
    </div>
  );
}
