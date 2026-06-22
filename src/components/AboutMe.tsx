'use client';

import React from 'react';
import { motion } from 'framer-motion';

export default function AboutMe() {
  const handleScroll = (id: string) => {
    const target = document.getElementById(id);
    if (!target) return;
    const lenis = (window as any).lenis;
    if (lenis) {
      lenis.scrollTo(target, { offset: 0, duration: 1.2 });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
      id="about" 
      className="relative z-10 w-full section-padding px-6 md:px-16 lg:px-24 bg-[#0a0a0a]"
    >
      <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-12">
        {/* Left Column: Heading & Visual Decoration */}
        <div className="w-full md:w-1/3 flex flex-col items-start select-none">
          <motion.h2 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="ds-h2 text-5xl md:text-7xl font-black text-white leading-none flex flex-col"
          >
            <span className="text-outline text-white/40">ABOUT</span>
            <span className="text-transparent bg-clip-text bg-accent-gradient">ME</span>
          </motion.h2>

          {/* Decorative graphic: brand gradient line with nodes */}
          <div className="mt-8 relative flex items-center h-12 w-full">
            <div className="h-[2px] w-full bg-white/10 relative">
              <motion.div 
                className="absolute top-0 left-0 h-full bg-accent-gradient"
                initial={{ width: 0 }}
                whileInView={{ width: '80%' }}
                viewport={{ once: true }}
                transition={{ duration: 1.2 }}
              />
            </div>
            <div className="absolute right-[20%] h-3 w-3 rounded-full bg-[#f72fa3] shadow-[0_0_10px_#f72fa3]" />
          </div>
        </div>

        {/* Right Column: Bio Content */}
        <div className="w-full md:w-2/3 space-y-6 text-left">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-sans text-sm md:text-base text-white/80 leading-relaxed space-y-6"
          >
            <p>
              I am a <strong className="text-white">B.Tech Artificial Intelligence & Data Science student</strong> at Karpagam Academy of Higher Education. I specialize in building solutions across Artificial Intelligence, Machine Learning, Data Analytics, Full Stack Development, and IoT integration.
            </p>
            <p>
              By combining data analytics techniques with modern web frameworks, I build intelligent systems and integrated hardware automation prototypes that solve practical issues. I am passionate about constructing efficient data pipelines and deploying edge AI networks.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="pt-6"
          >
            <button 
              onClick={() => handleScroll('contact')}
              className="btn-pill"
            >
              Contact Me
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
