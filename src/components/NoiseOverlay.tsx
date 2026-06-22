import React from 'react';

export default function NoiseOverlay() {
  return (
    <div className="pointer-events-none fixed inset-0 z-[999] h-screen w-screen opacity-[0.035]">
      <svg viewBox="0 0 250 250" xmlns="http://www.w3.org/2000/svg" className="h-full w-full">
        <filter id="noiseFilter">
          <feTurbulence 
            type="fractalNoise" 
            baseFrequency="0.75" 
            numOctaves="3" 
            stitchTiles="stitch" 
          />
        </filter>
        <rect width="100%" height="100%" filter="url(#noiseFilter)" />
      </svg>
    </div>
  );
}
