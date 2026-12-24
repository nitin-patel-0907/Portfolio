import React from 'react';
import { ChevronUp, Github, Linkedin, Mail } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  };

  return (
    <footer className="bg-[#0f0f11] text-white py-14 sm:py-18 border-t border-zinc-800 text-center">
      <div className="max-w-7xl mx-auto px-6 sm:px-12 flex flex-col items-center">
        <button
          type="button"
          onClick={scrollToTop}
          className="group flex flex-col items-center gap-1 font-heading text-xs font-bold uppercase tracking-[0.24em] text-white hover:text-zinc-300 transition-colors duration-200 mb-9 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-4 focus-visible:ring-offset-[#0f0f11]"
        >
          <ChevronUp className="w-5 h-5 group-hover:-translate-y-0.5 transition-transform duration-200" aria-hidden="true" />
          <span>BACK TO TOP</span>
        </button>

        <div className="flex items-center justify-center gap-3.5 mb-9">
          <a
            href={PERSONAL_INFO.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="w-11 h-11 rounded-md bg-[#222227] hover:bg-white hover:text-black text-white border border-zinc-700 flex items-center justify-center transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            aria-label="LinkedIn"
            title="LinkedIn"
          >
            <Linkedin className="w-4 h-4" aria-hidden="true" />
          </a>

          <a
            href={PERSONAL_INFO.github}
            target="_blank"
            rel="noopener noreferrer"
            className="w-11 h-11 rounded-md bg-[#222227] hover:bg-white hover:text-black text-white border border-zinc-700 flex items-center justify-center transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            aria-label="GitHub"
            title="GitHub"
          >
            <Github className="w-4 h-4" aria-hidden="true" />
          </a>

          <a
            href={`mailto:${PERSONAL_INFO.email}`}
            className="w-11 h-11 rounded-md bg-[#222227] hover:bg-white hover:text-black text-white border border-zinc-700 flex items-center justify-center transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            aria-label="Email"
            title="Email Nitin"
          >
            <Mail className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>

        <div className="font-heading font-extrabold text-base tracking-widest uppercase text-white mb-2">
          {PERSONAL_INFO.name}
        </div>
        <p className="text-xs font-mono text-zinc-400 max-w-md mb-7">
          {PERSONAL_INFO.role}
        </p>

        <div className="text-xs font-mono text-zinc-400 tracking-wider">
          &copy; {new Date().getFullYear()} <strong className="text-white">{PERSONAL_INFO.name}</strong>. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
};
