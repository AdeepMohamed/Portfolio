'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { MessageSquareCode } from 'lucide-react';

export default function Testimonials() {
  // TODO: Implement actual client testimonials data and reviewer cards when available in the project data.
  // Reviewer Card fields required: photo (src), quote (string), name (string), and title (string).

  return (
    <section 
      id="testimonials" 
      className="relative z-10 w-full section-padding px-6 md:px-16 lg:px-24 bg-[#0a0a0a]"
    >
      <div className="max-w-4xl mx-auto text-center">
        
        {/* Section Header */}
        <div className="mb-14">
          <h2 className="ds-h2 text-4xl md:text-5xl text-white tracking-tight">
            WHAT CLIENTS ARE SAYING
          </h2>
          <p className="mt-4 font-mono text-[9px] md:text-[10px] tracking-widest text-white/50 uppercase">
            FEEDBACK NODES // CLIENT TESTIMONIALS
          </p>
        </div>

        {/* Temporary Placeholder UI for Todo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="rounded border border-dashed border-white/10 bg-[#111118]/30 p-8 md:p-12 max-w-xl mx-auto flex flex-col items-center gap-6"
        >
          <div className="h-12 w-12 rounded-full bg-accent-gradient flex items-center justify-center text-white shadow-[0_0_15px_rgba(247,47,163,0.2)]">
            <MessageSquareCode size={20} />
          </div>

          <div className="space-y-2">
            <span className="font-mono text-[10px] tracking-widest text-[#ff7a30] uppercase">
              STATUS // TODO LOG
            </span>
            <p className="font-sans text-xs md:text-sm text-white/60 leading-relaxed">
              Testimonials are currently being collected. Once client reviews and reviewer metadata (quotes, names, photos) are finalized, they will be loaded into this section.
            </p>
          </div>
          
          <div className="font-mono text-[8px] tracking-wider text-white/30 border border-white/5 px-3 py-1 rounded">
            AWAITING_CLIENT_TRANSMISSIONS...
          </div>
        </motion.div>

      </div>
    </section>
  );
}
