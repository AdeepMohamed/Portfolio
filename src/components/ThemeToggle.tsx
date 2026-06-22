'use client';

import React, { useEffect, useState } from 'react';
import { Sun, Moon } from 'lucide-react';

export default function ThemeToggle() {
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');

  useEffect(() => {
    // Check local storage or fallback to dark theme
    const savedTheme = localStorage.getItem('holograph-theme') as 'light' | 'dark' | null;
    const initialTheme = savedTheme || 'dark';
    
    setTheme(initialTheme);
    
    if (initialTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(nextTheme);
    localStorage.setItem('holograph-theme', nextTheme);
    
    if (nextTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  return (
    <button
      onClick={toggleTheme}
      className="fixed top-6 right-6 z-50 rounded-full border border-glass-border p-2.5 text-text-muted hover:border-accent-cyan hover:text-accent-cyan transition-colors bg-bg-deep/30 glass-panel backdrop-blur-sm shadow-[0_4px_12px_rgba(0,0,0,0.05)] cursor-pointer group"
      aria-label="Toggle visual theme mode"
    >
      {theme === 'light' ? (
        <Moon size={15} className="group-hover:-rotate-12 transition-transform duration-300" />
      ) : (
        <Sun size={15} className="group-hover:rotate-45 transition-transform duration-300" />
      )}
    </button>
  );
}
