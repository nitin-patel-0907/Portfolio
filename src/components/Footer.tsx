import React from 'react';
import { ChevronUp, Github, Linkedin } from 'lucide-react';
import { PERSONAL_INFO, UI_COPY } from '../data/profile';
import { LeetCodeIcon } from './LeetCodeIcon';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    window.history.replaceState(null, '', '#hero');
  };

  return (
    <footer className="bg-[#0f0f11] text-white py-14 sm:py-18 border-t border-zinc-800 text-center">
      <div className="max-w-7xl mx-auto px-6 sm:px-12 flex flex-col items-center">
        <button
          type="button"
          onClick={scrollToTop}
          className="group flex flex-col items-center justify-center gap-1 min-h-[44px] px-3 font-heading text-xs font-bold uppercase tracking-[0.24em] text-white hover:text-zinc-300 transition-colors duration-200 mb-9 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-4 focus-visible:ring-offset-[#0f0f11]"
        >
          <ChevronUp
            className="w-5 h-5 group-hover:-translate-y-0.5 transition-transform duration-200"
            aria-hidden="true"
          />
          <span>{UI_COPY.footer.backToTop}</span>
        </button>

        <div className="flex items-center justify-center gap-3.5 mb-9">
          <a
            href={PERSONAL_INFO.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="w-11 h-11 rounded-md bg-[#222227] hover:bg-white hover:text-black text-white border border-zinc-700 flex items-center justify-center transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            aria-label={UI_COPY.footer.linkedinLabel}
            title={UI_COPY.footer.linkedinLabel}
          >
            <Linkedin className="w-4 h-4" aria-hidden="true" />
          </a>

          <a
            href={PERSONAL_INFO.github}
            target="_blank"
            rel="noopener noreferrer"
            className="w-11 h-11 rounded-md bg-[#222227] hover:bg-white hover:text-black text-white border border-zinc-700 flex items-center justify-center transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            aria-label={UI_COPY.footer.githubLabel}
            title={UI_COPY.footer.githubLabel}
          >
            <Github className="w-4 h-4" aria-hidden="true" />
          </a>

          <a
            href={PERSONAL_INFO.leetcode}
            target="_blank"
            rel="noopener noreferrer"
            className="w-11 h-11 rounded-md bg-[#222227] hover:bg-white hover:text-black text-white border border-zinc-700 flex items-center justify-center transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            aria-label={UI_COPY.footer.leetcodeLabel}
            title={UI_COPY.footer.leetcodeLabel}
          >
            <LeetCodeIcon className="w-4 h-4" />
          </a>
        </div>

        <div className="font-heading font-extrabold text-base tracking-widest uppercase text-white mb-2">
          {PERSONAL_INFO.name}
        </div>
        <p className="text-xs font-mono text-zinc-300 max-w-md mb-7">{PERSONAL_INFO.role}</p>

        <div className="text-xs font-mono text-zinc-300 tracking-wider">
          &copy; {new Date().getFullYear()}{' '}
          <strong className="text-white">{PERSONAL_INFO.name}</strong>.{' '}
          {UI_COPY.footer.rightsReserved}
        </div>
      </div>
    </footer>
  );
};
