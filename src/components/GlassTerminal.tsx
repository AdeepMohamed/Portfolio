'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, Send, CheckCircle, Github, Linkedin, Twitter, AlertTriangle } from 'lucide-react';
import confetti from 'canvas-confetti';

interface LogLine {
  text: string;
  type: 'input' | 'output' | 'error' | 'success';
}

export default function GlassTerminal() {
  // Terminal state
  const [cliInput, setCliInput] = useState('');
  const [history, setHistory] = useState<LogLine[]>([
    { text: 'SYSTEM INTERFACE // ACTIVE', type: 'success' },
    { text: 'Type "help" or "?" to view available protocols.', type: 'output' }
  ]);
  const logEndRef = useRef<HTMLDivElement>(null);
  const terminalInputRef = useRef<HTMLInputElement>(null);

  // Form state
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    // Auto scroll terminal log to bottom on output change
    logEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  const handleTerminalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanInput = cliInput.trim().toLowerCase();
    if (!cleanInput) return;

    const newHistory = [...history, { text: `guest@holograph:~$ ${cliInput}`, type: 'input' as const }];
    
    // Command Parser
    let response: LogLine[] = [];
    switch (cleanInput) {
      case 'help':
      case '?':
        response = [
          { text: 'AVAILABLE COMMANDS:', type: 'success' },
          { text: '  whoami    - Reveal developer background metadata', type: 'output' },
          { text: '  skills    - List core competencies in a clean layout', type: 'output' },
          { text: '  socials   - Display secure links to networking channels', type: 'output' },
          { text: '  clear     - Wipe command terminal history logs', type: 'output' }
        ];
        break;
      case 'whoami':
        response = [
          { text: 'IDENTITY METADATA SYSTEM:', type: 'success' },
          { text: '  NAME: ADEEP MOHAMED P // CORE_OPERATOR', type: 'output' },
          { text: '  ROLE: AI & Data Science Student | Full Stack Developer', type: 'output' },
          { text: '  BIO: B.Tech student specializing in AI, Machine Learning, Data Analytics, Full Stack Development, and IoT architectures.', type: 'output' },
          { text: '  FUN FACT: I automate post-workout posture checks and waste classifications using custom CV networks.', type: 'output' }
        ];
        break;
      case 'skills':
        response = [
          { text: 'SKILLS REGISTER MATRIX:', type: 'success' },
          { text: '  [AI & DATA]  : Python, Machine Learning, Deep Learning, CV, Generative AI', type: 'output' },
          { text: '  [FULL STACK] : React.js, Next.js, Django, Flask, Node.js, HTML & CSS', type: 'output' },
          { text: '  [DB & TOOLS] : PostgreSQL, MySQL, Supabase, Git, Figma, Jetson Nano, Blender', type: 'output' }
        ];
        break;
      case 'socials':
        response = [
          { text: 'ESTABLISHING SECURE COMMUNICATIONS...', type: 'success' },
          { text: '  > EMAIL    : Adeepmohamed78@gmail.com', type: 'output' },
          { text: '  > GITHUB   : github.com/AdeepMohamed78', type: 'output' },
          { text: '  > LINKEDIN : linkedin.com/in/adeepmohamed', type: 'output' }
        ];
        break;
      case 'clear':
        setHistory([]);
        setCliInput('');
        return;
      default:
        response = [
          { text: `bash: command not found: "${cliInput}". Type "help" for a list of available actions.`, type: 'error' }
        ];
    }

    setHistory([...newHistory, ...response]);
    setCliInput('');
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name || !formState.email || !formState.message) return;

    setIsSubmitting(true);
    
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 1400));
    
    setIsSubmitting(false);
    setFormSubmitted(true);
    
    // Blast celebratory confetti on successful form submission
    confetti({
      particleCount: 80,
      spread: 60,
      origin: { y: 0.8 },
      colors: ['#5BA3F5', '#22D3EE', '#A78BFA']
    });

    // Output success in terminal
    setHistory((prev) => [
      ...prev,
      { text: `guest@holograph:~$ submit-contact-form`, type: 'input' },
      { text: `SUCCESS: Mail package transmitted securely from ${formState.name} (${formState.email}).`, type: 'success' }
    ]);
  };

  return (
    <div className="relative z-10 mx-auto max-w-7xl py-20 px-8 lg:px-24 w-full">
      
      {/* Header */}
      <div className="mb-14 max-w-xl">
        <h2 className="font-display text-4xl font-bold tracking-tight text-text-primary md:text-5xl">
          ESTABLISH <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-blue via-accent-cyan to-accent-violet">CONTACT</span>
        </h2>
        <p className="mt-4 font-sans text-sm text-text-muted">
          Access the CLI panel to parse parameters directly, or fill in the secure form to send an encrypted packet.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-5">
        
        {/* LEFT PANEL: Glass Terminal CLI */}
        <div 
          onClick={() => terminalInputRef.current?.focus()}
          className="md:col-span-3 rounded glass-panel glass-sheen-container hover-glow-cyan flex flex-col h-[380px] overflow-hidden group select-text cursor-text"
        >
          {/* Terminal Window Header Bar */}
          <div className="flex items-center justify-between border-b border-glass-border px-4 py-3 bg-bg-void/40">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-red-500/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-yellow-500/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-green-500/80" />
            </div>
            <div className="flex items-center gap-1.5 font-mono text-[9px] text-text-muted">
              <Terminal size={11} strokeWidth={1.5} className="text-accent-cyan" />
              <span>bash - HOLOGRAPH_SHELL v1.4.0</span>
            </div>
          </div>

          {/* Terminal Logs scroll section */}
          <div className="flex-grow p-4 overflow-y-auto font-mono text-xs leading-relaxed space-y-2 select-text">
            {history.map((line, idx) => {
              let textClass = 'text-text-primary';
              if (line.type === 'input') textClass = 'text-accent-cyan';
              if (line.type === 'error') textClass = 'text-red-400 font-bold';
              if (line.type === 'success') textClass = 'text-accent-violet font-semibold';
              if (line.type === 'output') textClass = 'text-text-muted';

              return (
                <div key={idx} className={`${textClass} whitespace-pre-wrap`}>
                  {line.text}
                </div>
              );
            })}
            <div ref={logEndRef} />
          </div>

          {/* Terminal input prompt */}
          <form 
            onSubmit={handleTerminalSubmit}
            className="flex items-center border-t border-glass-border px-4 py-2.5 bg-bg-void/30"
          >
            <span className="font-mono text-xs text-accent-cyan mr-2 select-none">guest@holograph:~$</span>
            <input
              ref={terminalInputRef}
              type="text"
              value={cliInput}
              onChange={(e) => setCliInput(e.target.value)}
              className="flex-grow bg-transparent text-xs font-mono text-text-primary outline-none border-none p-0 focus:ring-0 placeholder:text-text-muted/30"
              placeholder="type commands..."
              autoComplete="off"
              autoCapitalize="off"
              spellCheck="false"
            />
          </form>
        </div>

        {/* RIGHT PANEL: Sleek frosted Glass Contact Form */}
        <div className="md:col-span-2 rounded glass-panel glass-sheen-container hover-glow-violet p-6 flex flex-col justify-between relative overflow-hidden">
          
          <AnimatePresence mode="wait">
            {!formSubmitted ? (
              <motion.form
                key="form"
                onSubmit={handleFormSubmit}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-4 flex-grow flex flex-col justify-between"
              >
                <div className="space-y-4">
                  {/* Name field */}
                  <div>
                    <label htmlFor="form-name" className="block font-mono text-[9px] tracking-wider text-accent-cyan mb-1.5">NAME // INPUT</label>
                    <input
                      id="form-name"
                      type="text"
                      required
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      className="w-full bg-glass-fill border border-glass-border rounded px-3 py-2 text-xs font-sans text-text-primary outline-none focus:border-accent-cyan focus:bg-glass-fill-strong transition-all duration-200"
                      placeholder="Admin Name"
                    />
                  </div>

                  {/* Email field */}
                  <div>
                    <label htmlFor="form-email" className="block font-mono text-[9px] tracking-wider text-accent-cyan mb-1.5">EMAIL // PROTOCOL</label>
                    <input
                      id="form-email"
                      type="email"
                      required
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      className="w-full bg-glass-fill border border-glass-border rounded px-3 py-2 text-xs font-sans text-text-primary outline-none focus:border-accent-cyan focus:bg-glass-fill-strong transition-all duration-200"
                      placeholder="admin@domain.io"
                    />
                  </div>

                  {/* Message field */}
                  <div>
                    <label htmlFor="form-message" className="block font-mono text-[9px] tracking-wider text-accent-cyan mb-1.5">MESSAGE // DATA</label>
                    <textarea
                      id="form-message"
                      required
                      rows={3}
                      value={formState.message}
                      onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                      className="w-full bg-glass-fill border border-glass-border rounded px-3 py-2 text-xs font-sans text-text-primary outline-none focus:border-accent-cyan focus:bg-glass-fill-strong transition-all duration-200 resize-none"
                      placeholder="Enter cryptographic payload..."
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full flex items-center justify-center gap-2 rounded bg-gradient-to-r from-accent-blue via-accent-cyan to-accent-violet py-2.5 font-mono text-[10px] font-bold text-bg-void tracking-widest hover:brightness-105 active:scale-98 transition-all disabled:opacity-50 disabled:cursor-not-allowed mt-4"
                >
                  {isSubmitting ? (
                    <span className="h-3 w-3 animate-spin rounded-full border border-bg-void border-t-transparent" />
                  ) : (
                    <>
                      <Send size={11} strokeWidth={1.5} />
                      TRANSMIT PACKET
                    </>
                  )}
                </button>
              </motion.form>
            ) : (
              <motion.div
                key="success"
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="flex-grow flex flex-col items-center justify-center text-center p-6 space-y-4"
              >
                <div className="rounded-full bg-accent-violet/10 border border-accent-violet/30 p-4 text-accent-violet shadow-[0_0_20px_rgba(167,139,250,0.15)]">
                  <CheckCircle size={36} strokeWidth={1.5} />
                </div>
                <div>
                  <h4 className="font-display text-lg font-bold tracking-wide text-text-primary">
                    PACKET TRANSMITTED
                  </h4>
                  <p className="mt-2 font-sans text-xs text-text-muted leading-relaxed">
                    Authentication complete. Your signal has been logged in the system. I will reply shortly.
                  </p>
                </div>
                <button
                  onClick={() => {
                    setFormSubmitted(false);
                    setFormState({ name: '', email: '', message: '' });
                  }}
                  className="rounded border border-glass-border px-4 py-2 font-mono text-[9px] tracking-wider text-text-muted hover:border-accent-cyan hover:text-accent-cyan transition-colors"
                >
                  SEND ANOTHER SIGNAL
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </div>
  );
}
