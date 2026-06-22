'use client';

import React, { useRef, useMemo, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { PointMaterial } from '@react-three/drei';
import * as THREE from 'three';

function ParticleSphere() {
  const pointsRef = useRef<THREE.Points>(null);
  
  // References to track mouse coordinates and scroll position
  const mouse = useRef({ x: 0, y: 0 });
  const scrollY = useRef(0);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    const handleScroll = () => {
      scrollY.current = window.scrollY;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const particleCount = 2000;

  // Generate sphere surface coordinate positions and colors matching --gradient-holo
  const [positions, originalPositions, colors] = useMemo(() => {
    const positionsArr = new Float32Array(particleCount * 3);
    const originalArr = new Float32Array(particleCount * 3);
    const colorsArr = new Float32Array(particleCount * 3);
    
    // Gradient stops
    const c1 = new THREE.Color('#5BA3F5'); // Blue
    const c2 = new THREE.Color('#22D3EE'); // Cyan
    const c3 = new THREE.Color('#A78BFA'); // Violet
    
    for (let i = 0; i < particleCount; i++) {
      // Golden spiral distribution on a sphere
      const theta = i * 0.15;
      const r = 2.0 + Math.random() * 0.25;
      const phi = Math.acos(1 - (2 * i) / particleCount);

      const x = r * Math.sin(phi) * Math.cos(theta);
      const y = r * Math.sin(phi) * Math.sin(theta);
      const z = r * Math.cos(phi);

      positionsArr[i * 3] = x;
      positionsArr[i * 3 + 1] = y;
      positionsArr[i * 3 + 2] = z;

      originalArr[i * 3] = x;
      originalArr[i * 3 + 1] = y;
      originalArr[i * 3 + 2] = z;

      // Color interpolation along sphere height
      const hNorm = (y + r) / (2 * r); // Normalize from 0 to 1
      const particleColor = new THREE.Color();
      if (hNorm < 0.5) {
        particleColor.lerpColors(c1, c2, hNorm * 2.0);
      } else {
        particleColor.lerpColors(c2, c3, (hNorm - 0.5) * 2.0);
      }

      colorsArr[i * 3] = particleColor.r;
      colorsArr[i * 3 + 1] = particleColor.g;
      colorsArr[i * 3 + 2] = particleColor.b;
    }
    return [positionsArr, originalArr, colorsArr];
  }, []);

  useFrame((state) => {
    if (!pointsRef.current) return;

    const time = state.clock.getElapsedTime();
    
    // Smoothly interpolate rotation toward mouse coords
    const targetRotX = mouse.current.y * 0.35;
    const targetRotY = mouse.current.x * 0.35;

    pointsRef.current.rotation.y += 0.0015; // Autoplay constant rotation
    pointsRef.current.rotation.x = THREE.MathUtils.lerp(pointsRef.current.rotation.x, targetRotX, 0.05);
    pointsRef.current.rotation.y = THREE.MathUtils.lerp(pointsRef.current.rotation.y, pointsRef.current.rotation.y + (targetRotY * 0.02), 0.05);

    // Scroll progress calculations
    const scrollRatio = Math.min(scrollY.current / window.innerHeight, 1.0);
    
    const geom = pointsRef.current.geometry;
    const posAttr = geom.attributes.position;
    const currentArray = posAttr.array as Float32Array;

    for (let i = 0; i < particleCount; i++) {
      const idx = i * 3;
      const ox = originalPositions[idx];
      const oy = originalPositions[idx + 1];
      const oz = originalPositions[idx + 2];

      const r = Math.sqrt(ox*ox + oy*oy + oz*oz);

      // Radial pulses (breathing effect)
      const pulse = Math.sin(r * 2.5 - time * 2.0) * 0.12;

      // Expand and twist particles outward based on scroll position
      const scale = 1.0 + scrollRatio * 1.5;
      const twistAngle = scrollRatio * 1.2;

      // Multi-layer rotation matrix for scroll-reactive twisting
      const cosT = Math.cos(twistAngle);
      const sinT = Math.sin(twistAngle);

      let tx = ox * cosT - oz * sinT;
      let tz = ox * sinT + oz * cosT;
      let ty = oy;

      // Add noise turbulence based on scroll progress
      const noise = Math.sin(ox * 4 + time) * Math.cos(oy * 4 + time) * 0.18 * scrollRatio;

      currentArray[idx] = (tx * scale) + (ox / r) * pulse + noise;
      currentArray[idx + 1] = (ty * scale) + (oy / r) * pulse + noise;
      currentArray[idx + 2] = (tz * scale) + (oz / r) * pulse + noise;
    }
    
    posAttr.needsUpdate = true;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
        <bufferAttribute
          attach="attributes-color"
          args={[colors, 3]}
        />
      </bufferGeometry>
      <PointMaterial
        transparent
        vertexColors={true}
        size={0.035}
        sizeAttenuation={true}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

export default function HolographicOrb() {
  return (
    <div className="h-full w-full opacity-65">
      <Canvas camera={{ position: [0, 0, 5.2], fof: 60 } as any}>
        <ambientLight intensity={0.4} />
        <directionalLight position={[5, 5, 5]} intensity={0.8} />
        <ParticleSphere />
      </Canvas>
    </div>
  );
}
