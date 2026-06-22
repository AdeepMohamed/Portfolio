'use client';

import React from 'react';
import { motion } from 'framer-motion';

export default function Services() {
  const servicesList = [
    {
      num: '01',
      title: 'ARTIFICIAL INTELLIGENCE & MACHINE LEARNING',
      description: 'Developing deep learning neural networks, training predictive models, and building custom computer vision solutions deployed at the edge (NVIDIA Jetson Nano, OpenCV, PyTorch, TensorFlow).'
    },
    {
      num: '02',
      title: 'FULL STACK WEB DEVELOPMENT',
      description: 'Architecting fully functional web platforms with modular React/Next.js interfaces, secure Django/Flask REST APIs, Node.js servers, and robust database architectures.'
    },
    {
      num: '03',
      title: 'EMBEDDED SYSTEMS & DATA PIPELINES',
      description: 'Designing integrated IoT prototypes (ESP32, Raspberry Pi) that synchronize spatial sensor logs directly with secure SQL and cloud database environments (PostgreSQL, MySQL, Supabase).'
    }
  ];

  return (
    <section 
      id="services" 
      className="relative z-10 w-full section-padding px-6 md:px-16 lg:px-24 bg-[#f5f5f0] text-[#111118] transition-colors"
    >
      <div className="max-w-5xl mx-auto">
        
        {/* Section Header */}
        <div className="mb-16 text-left border-b border-[#111118]/10 pb-6">
          <h2 className="ds-h2 text-4xl md:text-6xl text-[#111118] tracking-tight">
            CORE SERVICES
          </h2>
          <p className="mt-4 font-mono text-[10px] md:text-[11px] tracking-widest text-[#111118]/60 uppercase">
            COMPETENCY MATRIX // HOW I SOLVE PRACTICAL ISSUES
          </p>
        </div>

        {/* Services Numbered List */}
        <div className="divide-y divide-[#111118]/10">
          {servicesList.map((service, idx) => (
            <motion.div
              key={service.num}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className="py-10 md:py-12 flex flex-col md:flex-row gap-6 md:gap-12 items-start"
            >
              {/* Number */}
              <div className="font-display text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-accent-gradient select-none">
                {service.num}
              </div>

              {/* Title and Description */}
              <div className="space-y-3 text-left">
                <h3 className="ds-h3 text-xl md:text-2xl text-[#111118] tracking-tight font-extrabold">
                  {service.title}
                </h3>
                <p className="font-sans text-xs md:text-sm text-[#111118]/70 leading-relaxed max-w-3xl">
                  {service.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
