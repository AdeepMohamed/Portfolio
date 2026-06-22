'use client';

import React from 'react';

export default function Navbar() {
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
    <nav className="fixed top-0 left-0 right-0 z-40 bg-[#0a0a0a]/80 backdrop-blur-md border-b border-white/5 py-4 px-6 md:px-16 lg:px-24 flex items-center justify-between transition-colors">
      {/* Left: Logo/Initial */}
      <div 
        onClick={() => handleScroll('hero')}
        className="font-display text-xl font-black tracking-tighter text-white cursor-pointer select-none"
      >
        ADEEP<span className="text-transparent bg-clip-text bg-accent-gradient">.M</span>
      </div>

      {/* Center: Nav links */}
      <div className="hidden md:flex items-center gap-8 font-sans text-xs font-semibold tracking-wider text-white/70 uppercase">
        <button 
          onClick={() => handleScroll('about')} 
          className="hover:text-white cursor-pointer transition-colors"
        >
          About
        </button>
        <button 
          onClick={() => handleScroll('clients')} 
          className="hover:text-white cursor-pointer transition-colors"
        >
          Customers/Clients
        </button>
        <button 
          onClick={() => handleScroll('projects')} 
          className="hover:text-white cursor-pointer transition-colors"
        >
          Projects
        </button>
        <button 
          onClick={() => handleScroll('contact')} 
          className="hover:text-white cursor-pointer transition-colors"
        >
          Contact
        </button>
      </div>

      {/* Right: Contact CTA Button */}
      <div>
        <button 
          onClick={() => handleScroll('contact')} 
          className="btn-pill px-6 py-2.5 text-xs"
        >
          Contact Me
        </button>
      </div>
    </nav>
  );
}
