import React from 'react';
import { ChevronUp, Github, Linkedin, Mail } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0f0f11] text-white py-16 sm:py-20 border-t border-zinc-800 text-center">
      <div className="max-w-7xl mx-auto px-6 sm:px-12 flex flex-col items-center">
        
        {/* Back To Top Button (matching Screenshot 4) */}
        <button
          onClick={scrollToTop}
          className="group flex flex-col items-center gap-1 font-heading text-xs font-bold uppercase tracking-[0.24em] text-white hover:text-blue-400 transition-all duration-200 mb-10 focus:outline-none"
        >
          <ChevronUp className="w-5 h-5 group-hover:-translate-y-1 transition-transform duration-200" />
          <span>BACK TO TOP</span>
        </button>

        {/* Square Social Badges (Screenshot 4) */}
        <div className="flex items-center justify-center gap-3.5 mb-10">
          <a
            href={PERSONAL_INFO.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 rounded-md bg-[#222227] hover:bg-white hover:text-black text-white border border-zinc-700 flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5"
            aria-label="LinkedIn"
            title="LinkedIn"
          >
            <Linkedin className="w-4 h-4" />
          </a>

          <a
            href={PERSONAL_INFO.github}
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 rounded-md bg-[#222227] hover:bg-white hover:text-black text-white border border-zinc-700 flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5"
            aria-label="GitHub"
            title="GitHub"
          >
            <Github className="w-4 h-4" />
          </a>

          <a
            href={`mailto:${PERSONAL_INFO.email}`}
            className="w-10 h-10 rounded-md bg-[#222227] hover:bg-white hover:text-black text-white border border-zinc-700 flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5"
            aria-label="Email"
            title="Email Nitin"
          >
            <Mail className="w-4 h-4" />
          </a>
        </div>

        {/* Brand & Role */}
        <div className="font-heading font-extrabold text-base tracking-widest uppercase text-white mb-2">
          {PERSONAL_INFO.name}
        </div>
        <p className="text-xs font-mono text-zinc-400 max-w-md mb-8">
          Artificial Intelligence & Machine Learning Student
        </p>

        {/* Copyright Text (Screenshot 4) */}
        <div className="text-xs font-mono text-zinc-400 tracking-wider">
          @{new Date().getFullYear()} <strong className="text-white">{PERSONAL_INFO.name}</strong> All Rights Reserved.
        </div>

      </div>
    </footer>
  );
};
