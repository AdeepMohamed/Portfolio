'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, CheckCircle, Github, Linkedin, Mail, PhoneCall } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function Contact() {
  const [formState, setFormState] = useState({ name: '', email: '', phone: '', message: '' });
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name || !formState.email || !formState.message) return;

    setIsSubmitting(true);
    // Simulate transmit delay
    await new Promise((resolve) => setTimeout(resolve, 1200));
    setIsSubmitting(false);
    setFormSubmitted(true);

    // Blast celebratory gradient confetti
    confetti({
      particleCount: 80,
      spread: 60,
      origin: { y: 0.8 },
      colors: ['#7b2ff7', '#f72fa3', '#ff7a30']
    });
  };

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
      id="contact" 
      className="relative z-10 w-full pt-20 px-6 md:px-16 lg:px-24 bg-[#0a0a0a]"
    >
      <div className="max-w-6xl mx-auto">
        
        {/* Section Header */}
        <div className="mb-14 text-left">
          <h2 className="ds-h2 text-4xl md:text-5xl text-white tracking-tight">
            LET&apos;S GET IN TOUCH
          </h2>
          <p className="mt-4 font-mono text-[9px] md:text-[10px] tracking-widest text-white/50 uppercase">
            CONNECT PROTOCOL // TRANSMIT A SECURE MESSAGE
          </p>
        </div>

        {/* Decorative accent gradient wave / graphical element */}
        <div className="w-full h-1.5 rounded bg-accent-gradient mb-12 shadow-[0_0_20px_rgba(247,47,163,0.35)]" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
          {/* Left Column: Socials & Info */}
          <div className="space-y-8 text-left">
            <div className="space-y-4">
              <span className="font-mono text-[10px] tracking-widest text-[#ff7a30] uppercase">
                COMMUNICATIONS METADATA
              </span>
              <p className="font-sans text-xs md:text-sm text-white/70 leading-relaxed max-w-md">
                I am open to discuss internship opportunities, machine learning tasks, web projects, or collaborations. Send a transmission packet directly.
              </p>
            </div>

            {/* Contact details */}
            <div className="space-y-4 pt-4 border-t border-white/5 font-mono text-xs text-white/80">
              <div className="flex items-center gap-3">
                <Mail size={16} className="text-[#f72fa3]" />
                <a href="mailto:Adeepmohamed78@gmail.com" className="hover:text-transparent hover:bg-clip-text hover:bg-accent-gradient transition-all duration-300">
                  Adeepmohamed78@gmail.com
                </a>
              </div>
              
              {/* Phone number */}
              {/* TODO: Add Adeep's phone number here when available. */}
              <div className="flex items-center gap-3 text-white/40">
                <PhoneCall size={16} className="text-white/20" />
                <span>TODO: ADD_PHONE_NUMBER</span>
              </div>
            </div>

            {/* Social channels */}
            <div className="flex items-center gap-4 pt-4">
              <a 
                href="https://github.com/AdeepMohamed78"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-full border border-white/10 text-white/60 hover:text-white hover:border-[#7b2ff7] hover:shadow-[0_0_15px_rgba(123,47,247,0.3)] transition-all"
                aria-label="GitHub profile link"
              >
                <Github size={18} />
              </a>
              <a 
                href="https://www.linkedin.com/in/adeepmohamed/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-full border border-white/10 text-white/60 hover:text-white hover:border-[#f72fa3] hover:shadow-[0_0_15px_rgba(247,47,163,0.3)] transition-all"
                aria-label="LinkedIn profile link"
              >
                <Linkedin size={18} />
              </a>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="rounded border border-white/5 bg-[#111118]/50 p-6 md:p-8 hover:border-white/10 transition-all duration-300">
            {formSubmitted ? (
              <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="flex flex-col items-center justify-center text-center p-6 space-y-4"
              >
                <div className="rounded-full bg-[#f72fa3]/10 border border-[#f72fa3]/30 p-4 text-[#f72fa3] shadow-[0_0_20px_rgba(247,47,163,0.15)]">
                  <CheckCircle size={36} strokeWidth={1.5} />
                </div>
                <div>
                  <h4 className="font-display text-lg font-bold tracking-wide text-white uppercase">
                    PACKET TRANSMITTED
                  </h4>
                  <p className="mt-2 font-sans text-xs text-white/60 leading-relaxed">
                    Message successfully logged. I will parse your parameters and respond shortly.
                  </p>
                </div>
                <button
                  onClick={() => {
                    setFormSubmitted(false);
                    setFormState({ name: '', email: '', phone: '', message: '' });
                  }}
                  className="rounded-full border border-white/10 px-4 py-2 font-mono text-[9px] tracking-widest text-white/60 hover:border-[#f72fa3] hover:text-white transition-colors cursor-pointer"
                >
                  SEND ANOTHER SIGNAL
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleFormSubmit} className="space-y-4 flex flex-col">
                {/* Name */}
                <div className="text-left">
                  <label htmlFor="form-name" className="block font-mono text-[8px] tracking-widest text-white/40 mb-1.5 uppercase">Full Name</label>
                  <input
                    id="form-name"
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    className="w-full bg-white/[0.02] border border-white/5 rounded px-3 py-2.5 text-xs font-sans text-white outline-none focus:border-[#7b2ff7] focus:bg-white/[0.04] transition-all"
                    placeholder="Enter your name"
                  />
                </div>

                {/* Email */}
                <div className="text-left">
                  <label htmlFor="form-email" className="block font-mono text-[8px] tracking-widest text-white/40 mb-1.5 uppercase">Email Address</label>
                  <input
                    id="form-email"
                    type="email"
                    required
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    className="w-full bg-white/[0.02] border border-white/5 rounded px-3 py-2.5 text-xs font-sans text-white outline-none focus:border-[#f72fa3] focus:bg-white/[0.04] transition-all"
                    placeholder="name@domain.com"
                  />
                </div>

                {/* Phone */}
                <div className="text-left">
                  <label htmlFor="form-phone" className="block font-mono text-[8px] tracking-widest text-white/40 mb-1.5 uppercase">Phone Number</label>
                  <input
                    id="form-phone"
                    type="tel"
                    value={formState.phone}
                    onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                    className="w-full bg-white/[0.02] border border-white/5 rounded px-3 py-2.5 text-xs font-sans text-white outline-none focus:border-[#ff7a30] focus:bg-white/[0.04] transition-all"
                    placeholder="+91 00000 00000"
                  />
                </div>

                {/* Message */}
                <div className="text-left">
                  <label htmlFor="form-message" className="block font-mono text-[8px] tracking-widest text-white/40 mb-1.5 uppercase">Message Payload</label>
                  <textarea
                    id="form-message"
                    required
                    rows={4}
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    className="w-full bg-white/[0.02] border border-white/5 rounded px-3 py-2.5 text-xs font-sans text-white outline-none focus:border-[#7b2ff7] focus:bg-white/[0.04] transition-all resize-none"
                    placeholder="Enter your message..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full btn-pill py-3 flex items-center justify-center gap-2 mt-4"
                >
                  {isSubmitting ? (
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                  ) : (
                    <>
                      <Send size={12} />
                      Transmit Message
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>

        {/* --- FOOTER --- */}
        <footer className="mt-24 py-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          {/* Logo / Initials */}
          <div 
            onClick={() => handleScroll('hero')}
            className="font-display text-lg font-black tracking-tighter text-white cursor-pointer select-none"
          >
            ADEEP<span className="text-transparent bg-clip-text bg-accent-gradient">.M</span>
          </div>

          {/* Socials / Details */}
          <div className="font-mono text-[8px] tracking-widest text-white/40 uppercase">
            © 2026 ADEEP MOHAMED P // ALL RIGHTS RESERVED
          </div>

          <button
            onClick={() => handleScroll('hero')}
            className="font-mono text-[8px] tracking-widest text-white/40 hover:text-white hover:border-[#ff7a30] transition-colors border border-white/5 rounded px-3.5 py-1.5"
          >
            BACK TO APEX
          </button>
        </footer>
      </div>
    </section>
  );
}
