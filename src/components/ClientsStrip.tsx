'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { projects } from '@/data/projects';

export default function ClientsStrip() {
  return (
    <section 
      id="clients" 
      className="relative z-10 w-full py-16 px-6 md:px-16 lg:px-24 bg-[#0d0d12] border-t border-b border-white/5 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto flex flex-col items-center">
        
        {/* Logos section - Skipped since no client logos exist in public assets */}
        
        {/* Project Thumbnails Row */}
        <div className="w-full">
          <div className="mb-8 text-center md:text-left">
            <span className="font-mono text-[9px] tracking-widest text-[#ff7a30] uppercase">
              SELECTED PROJECT IMAGES // GALLERY
            </span>
          </div>

          {/* Scrolling horizontal grid of thumbnails */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {projects.map((project, idx) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ scale: 1.03, y: -4 }}
                className="group relative h-28 md:h-36 rounded overflow-hidden border border-white/5 bg-[#0a0a0a]"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={project.image}
                  alt={project.title}
                  className="h-full w-full object-cover opacity-60 group-hover:opacity-90 transition-opacity duration-300"
                />
                {/* Gradient cover overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent flex flex-col justify-end p-3" />
                
                {/* Content Overlay */}
                <div className="absolute bottom-2 left-2 right-2 text-left z-10">
                  <span className="block font-mono text-[7px] tracking-wider text-[#ff7a30]">
                    PROJECT // {project.id}
                  </span>
                  <span className="block font-sans text-[10px] md:text-[11px] font-bold text-white leading-tight truncate mt-0.5">
                    {project.title.toUpperCase()}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
