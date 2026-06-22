'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ZoomIn, ChevronLeft, ChevronRight, Image as ImageIcon } from 'lucide-react';
import { photos, Photo } from '@/data/photos';

export default function GlassShelfGallery() {
  const [activePhotoIdx, setActivePhotoIdx] = useState<number | null>(null);
  const [categoryFilter, setCategoryFilter] = useState<string | null>(null);

  const categories = Array.from(new Set(photos.map(p => p.category)));
  const filteredPhotos = categoryFilter 
    ? photos.filter(p => p.category === categoryFilter)
    : photos;

  const openLightbox = (photoId: string) => {
    const idx = photos.findIndex(p => p.id === photoId);
    if (idx !== -1) setActivePhotoIdx(idx);
  };

  const closeLightbox = () => setActivePhotoIdx(null);

  const navigateLightbox = (dir: 'prev' | 'next', e: React.MouseEvent) => {
    e.stopPropagation();
    if (activePhotoIdx === null) return;
    
    let newIdx = dir === 'prev' ? activePhotoIdx - 1 : activePhotoIdx + 1;
    if (newIdx < 0) newIdx = photos.length - 1;
    if (newIdx >= photos.length) newIdx = 0;
    
    setActivePhotoIdx(newIdx);
  };

  return (
    <div className="relative z-10 mx-auto max-w-7xl py-20 px-8 lg:px-24 w-full">
      
      {/* Header & Filter Controls */}
      <div className="mb-14 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h2 className="font-display text-4xl font-bold tracking-tight text-text-primary md:text-5xl uppercase">
            COMPETITION <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-blue via-accent-cyan to-accent-violet">CERTIFICATES</span>
          </h2>
          <p className="mt-4 font-sans text-sm text-text-muted max-w-md">
            Certificates, merit awards, and accolades won in hackathons, idea presentations, and technical events.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap gap-2 select-none">
          <button
            onClick={() => setCategoryFilter(null)}
            className="glass-panel px-3 py-1 rounded-sm text-[9px] font-mono tracking-widest transition-colors duration-300 hover:border-accent-cyan"
            style={{
              borderColor: categoryFilter === null ? 'var(--color-accent-cyan)' : 'var(--color-glass-border)',
              backgroundColor: categoryFilter === null ? 'rgba(34, 211, 238, 0.05)' : 'transparent',
            }}
          >
            ALL
          </button>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategoryFilter(cat)}
              className="glass-panel px-3 py-1 rounded-sm text-[9px] font-mono tracking-widest transition-colors duration-300 hover:border-accent-cyan"
              style={{
                borderColor: categoryFilter === cat ? 'var(--color-accent-cyan)' : 'var(--color-glass-border)',
                backgroundColor: categoryFilter === cat ? 'rgba(34, 211, 238, 0.05)' : 'transparent',
              }}
            >
              {cat.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      {/* Grid shelf layout */}
      <div className="grid grid-cols-1 gap-x-8 gap-y-24 sm:grid-cols-2 md:grid-cols-4 pb-20">
        {filteredPhotos.map((photo) => (
          <div key={photo.id} className="group relative flex flex-col">
            
            {/* Shelf Item Image Frame */}
            <div 
              onClick={() => openLightbox(photo.id)}
              className="relative aspect-square w-full rounded border border-glass-border bg-bg-deep/40 overflow-hidden cursor-pointer shadow-[0_4px_20px_rgba(0,0,0,0.4)] glass-sheen-container"
            >
              {/* Zoom overlay HUD */}
              <div className="absolute inset-0 z-10 flex items-center justify-center bg-bg-void/45 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="glass-panel rounded-full p-2 border-accent-cyan/40 text-accent-cyan shadow-[0_0_12px_rgba(34,211,238,0.2)]">
                  <ZoomIn size={18} />
                </div>
              </div>

              {/* Photo tag badge */}
              <div className="absolute left-3 bottom-3 z-10 rounded bg-bg-void/70 border border-glass-border px-2 py-0.5 font-mono text-[7.5px] tracking-wider text-text-muted">
                {photo.category.toUpperCase()}
              </div>

              {/* Image element */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={photo.src}
                alt={photo.caption}
                className="h-full w-full object-cover opacity-75 group-hover:opacity-90 group-hover:scale-102 transition-all duration-500"
              />
            </div>

            {/* Frost Reflection Glass Shelf beam divider */}
            <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-glass-border to-transparent mt-3.5 shadow-[0_1px_4px_rgba(255,255,255,0.06)] relative z-20" />

            {/* Reflection Image beneath (Flipped scaleY(-1) with gradient fade-out mask) */}
            <div className="absolute top-[calc(100%+3.5px)] left-0 right-0 h-16 overflow-hidden pointer-events-none select-none z-0 opacity-20">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={photo.src}
                alt=""
                className="w-full h-full object-cover origin-top"
                style={{
                  transform: 'scaleY(-1)',
                  filter: 'blur(3px) brightness(0.65)',
                  maskImage: 'linear-gradient(to bottom, rgba(0, 0, 0, 0.45) 0%, rgba(0, 0, 0, 0) 80%)',
                  WebkitMaskImage: 'linear-gradient(to bottom, rgba(0, 0, 0, 0.45) 0%, rgba(0, 0, 0, 0) 80%)',
                }}
              />
            </div>

            {/* Small text descriptor under the shelf */}
            <span className="mt-3.5 px-1 font-mono text-[9px] text-text-muted truncate leading-relaxed">
              {photo.caption}
            </span>
          </div>
        ))}
      </div>

      {/* Lightbox Backdrop */}
      <AnimatePresence>
        {activePhotoIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-bg-void/80 p-4 backdrop-blur-lg"
            onClick={closeLightbox}
          >
            {/* Close trigger button */}
            <button
              onClick={closeLightbox}
              className="absolute right-6 top-6 rounded-full border border-glass-border p-2 text-text-muted hover:border-accent-cyan hover:text-accent-cyan transition-colors"
              aria-label="Close Lightbox"
            >
              <X size={18} />
            </button>

            {/* Lightbox Inner Container */}
            <div className="relative max-h-[80vh] max-w-[85vw] flex items-center justify-center">
              
              {/* Left Navigate arrow */}
              <button
                onClick={(e) => navigateLightbox('prev', e)}
                className="absolute -left-12 md:-left-16 rounded-full border border-glass-border p-2.5 text-text-muted hover:border-accent-cyan hover:text-accent-cyan transition-colors bg-bg-void/40 backdrop-blur-sm"
                aria-label="Previous image"
              >
                <ChevronLeft size={20} />
              </button>

              {/* Focused Image */}
              <motion.div
                initial={{ scale: 0.96, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.96, opacity: 0 }}
                transition={{ type: 'spring', damping: 25, stiffness: 220 }}
                className="rounded-lg border border-glass-border bg-bg-deep overflow-hidden max-h-[70vh] flex items-center shadow-[0_20px_50px_rgba(0,0,0,0.6)]"
                onClick={(e) => e.stopPropagation()} // Prevent closing when clicking image
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={photos[activePhotoIdx].src}
                  alt={photos[activePhotoIdx].caption}
                  className="max-h-[70vh] object-contain opacity-95"
                />
              </motion.div>

              {/* Right Navigate arrow */}
              <button
                onClick={(e) => navigateLightbox('next', e)}
                className="absolute -right-12 md:-right-16 rounded-full border border-glass-border p-2.5 text-text-muted hover:border-accent-cyan hover:text-accent-cyan transition-colors bg-bg-void/40 backdrop-blur-sm"
                aria-label="Next image"
              >
                <ChevronRight size={20} />
              </button>
            </div>

            {/* Caption Metadata Banner underneath */}
            <motion.div 
              initial={{ y: 15, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className="mt-6 glass-panel border border-glass-border px-5 py-3.5 rounded max-w-xl text-center flex flex-col gap-1 items-center"
              onClick={(e) => e.stopPropagation()}
            >
              <span className="font-mono text-[9px] tracking-widest text-accent-cyan flex items-center gap-1.5 mb-1">
                <ImageIcon size={11} />
                IMAGE_SPEC_DATA // {photos[activePhotoIdx].category.toUpperCase()}
              </span>
              <p className="font-sans text-xs text-text-primary">
                {photos[activePhotoIdx].caption}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
