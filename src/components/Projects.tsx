'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { projects } from '@/data/projects';
import { ExternalLink } from 'lucide-react';

export default function Projects() {
  return (
    <section 
      id="projects" 
      className="relative z-10 w-full section-padding px-6 md:px-16 lg:px-24 bg-[#0a0a0a]"
    >
      <div className="max-w-6xl mx-auto">
        
        {/* Section Header */}
        <div className="mb-16 text-left">
          <h2 className="ds-h2 text-4xl md:text-6xl text-white tracking-tight">
            PROJECTS
          </h2>
          <div className="h-[2px] w-20 bg-accent-gradient mt-4" />
          <p className="mt-4 font-mono text-[9px] md:text-[10px] tracking-widest text-white/50 uppercase">
            REPRESENTATIVE WORKS // AI MODELS & FULL STACK ARCHITECTURES
          </p>
        </div>

        {/* Projects List */}
        <div className="space-y-12">
          {projects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: idx * 0.1 }}
              className="group relative rounded border border-white/5 bg-[#111118]/40 p-6 md:p-8 flex flex-col lg:flex-row gap-8 items-center transition-all duration-300 hover:border-white/10 hover:bg-[#111118]/70"
            >
              {/* Project Image */}
              <div className="w-full lg:w-2/5 h-48 md:h-64 rounded overflow-hidden relative border border-white/5 bg-black/45">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={project.image}
                  alt={project.title}
                  className="h-full w-full object-cover opacity-70 group-hover:scale-103 group-hover:opacity-90 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/90 via-[#0a0a0a]/20 to-transparent" />
              </div>

              {/* Project Info */}
              <div className="w-full lg:w-3/5 text-left flex flex-col justify-between h-full space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-display text-4xl font-black text-transparent bg-clip-text bg-accent-gradient select-none">
                      {project.id}
                    </span>
                    <span className="font-mono text-[10px] text-white/30 tracking-widest uppercase">
                      YEAR // {project.year}
                    </span>
                  </div>
                  
                  <h3 className="ds-h3 text-xl md:text-2xl text-white font-extrabold tracking-tight group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-accent-gradient transition-all duration-300">
                    {project.title.toUpperCase()}
                  </h3>
                  
                  <p className="font-sans text-xs md:text-sm text-white/70 leading-relaxed">
                    {project.description}
                  </p>
                </div>

                {/* Tech stack badges */}
                <div className="flex flex-wrap gap-2 pt-2">
                  {project.stack.map((tech) => (
                    <span 
                      key={tech} 
                      className="font-mono text-[8px] md:text-[9px] tracking-wider text-white/60 bg-white/5 border border-white/5 px-2 py-0.5 rounded"
                    >
                      {tech.toUpperCase()}
                    </span>
                  ))}
                </div>

                {/* Live project links */}
                <div className="pt-4 border-t border-white/5">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-pill inline-flex items-center gap-2 px-5 py-2 text-[10px] tracking-widest font-bold"
                  >
                    View Project
                    <ExternalLink size={12} />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
