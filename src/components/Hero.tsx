import React, { useRef } from 'react';
import { Github, Linkedin, Terminal } from 'lucide-react';
import { PERSONAL_INFO, UI_COPY } from '../data/profile';
import { useParticleCanvas } from '../hooks/useParticleCanvas';
import { LeetCodeIcon } from './LeetCodeIcon';

interface HeroProps {
  onOpenResume: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenResume }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  useParticleCanvas(canvasRef);

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    e.preventDefault();
    const target = document.getElementById(sectionId);
    if (target) {
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
      window.history.replaceState(null, '', `#${sectionId}`);
    }
  };

  return (
    <section id="hero" className="relative w-full border-b border-[#c8c8cc] overflow-hidden">
      {/* Two Column Diagonal Split Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[calc(86vh-80px)]">
        {/* Left Column (Editorial Light Gray) */}
        <div className="lg:col-span-7 flex flex-col justify-center px-6 sm:px-12 lg:pl-16 lg:pr-10 xl:pl-20 xl:pr-14 py-14 sm:py-20 lg:py-24 z-10">
          <div className="max-w-xl">
            <div className="font-heading font-semibold text-xs sm:text-sm tracking-[0.2em] uppercase text-[#333338] mb-3">
              {UI_COPY.hero.greeting}
            </div>

            <h1 className="font-heading font-extrabold text-4xl sm:text-6xl lg:text-7xl tracking-tight text-[#111111] leading-[1.04] mb-3.5">
              {PERSONAL_INFO.name}
            </h1>

            <div className="font-sans text-base sm:text-xl font-medium text-[#3f3f46] mb-5 tracking-wide">
              {PERSONAL_INFO.role}
            </div>

            <p className="text-[#27272a] text-base sm:text-lg leading-relaxed mb-8 max-w-lg font-normal">
              {PERSONAL_INFO.tagline}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 mb-9">
              <a
                href="#projects"
                onClick={(e) => handleScrollTo(e, 'projects')}
                className="inline-flex items-center justify-center min-h-[44px] font-heading text-xs sm:text-sm font-bold uppercase tracking-widest px-7 sm:px-8 py-3.5 rounded-full bg-[#111111] text-white border-2 border-[#111111] hover:bg-transparent hover:text-[#111111] transition-all duration-200 shadow-sm cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] focus-visible:ring-offset-2 focus-visible:ring-offset-[#dcdcdc]"
              >
                {UI_COPY.hero.viewProjects}
              </a>
              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center justify-center min-h-[44px] font-heading text-xs sm:text-sm font-bold uppercase tracking-widest px-7 sm:px-8 py-3.5 rounded-full bg-transparent text-[#111111] border-2 border-[#111111] hover:bg-[#111111] hover:text-white transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] focus-visible:ring-offset-2 focus-visible:ring-offset-[#dcdcdc]"
              >
                {UI_COPY.hero.viewResume}
              </button>
            </div>

            {/* Social Links & Availability */}
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={PERSONAL_INFO.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 rounded-md bg-[#cfcfcf] hover:bg-[#111111] hover:text-white text-[#111111] border border-black/10 flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5 shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]"
                aria-label={UI_COPY.hero.leetcodeLabel}
                title="LeetCode"
              >
                <LeetCodeIcon className="w-5 h-5" />
              </a>

              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 rounded-md bg-[#cfcfcf] hover:bg-[#111111] hover:text-white text-[#111111] border border-black/10 flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5 shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]"
                aria-label={UI_COPY.hero.githubLabel}
                title="GitHub"
              >
                <Github className="w-5 h-5" aria-hidden="true" />
              </a>

              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 rounded-md bg-[#cfcfcf] hover:bg-[#111111] hover:text-white text-[#111111] border border-black/10 flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5 shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]"
                aria-label={UI_COPY.hero.linkedinLabel}
                title="LinkedIn"
              >
                <Linkedin className="w-5 h-5" aria-hidden="true" />
              </a>

              <span className="text-xs font-mono text-[#3f3f46] ml-1 hidden sm:inline">
                // {PERSONAL_INFO.status}
              </span>
            </div>
          </div>
        </div>

        {/* Right Column (Dark Diagonal Panel with Particle Mesh & Identity Card) */}
        <div className="lg:col-span-5 relative bg-[#0f0f11] text-white flex items-center justify-center p-8 sm:p-12 lg:p-10 xl:p-14 hero-diagonal-clip overflow-hidden min-h-[380px] lg:min-h-full">
          <canvas
            ref={canvasRef}
            data-testid="hero-particle-canvas"
            aria-hidden="true"
            className="absolute inset-0 w-full h-full pointer-events-none opacity-75"
          />

          <div className="absolute inset-0 bg-[radial-gradient(#27272a_1px,transparent_1px)] [background-size:24px_24px] opacity-20 pointer-events-none" />

          {/* Technical Identity Card */}
          <div className="relative z-10 w-full max-w-[360px] bg-[#161619]/90 border border-white/15 rounded-xl p-5 sm:p-6 backdrop-blur-md shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 pb-3.5 mb-4">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400" aria-hidden="true" />
                <span className="font-mono text-xs font-bold tracking-widest text-emerald-400 uppercase">
                  {PERSONAL_INFO.cardBadge}
                </span>
              </div>
              <span className="text-xs font-mono text-zinc-300 uppercase tracking-wider">
                {PERSONAL_INFO.cardScope}
              </span>
            </div>

            <div className="w-full py-4 px-3 rounded-lg bg-zinc-900/80 border border-white/10 flex flex-col items-center justify-center text-center relative overflow-hidden mb-4">
              <div className="w-12 h-12 rounded-full border border-white/25 bg-[#081b25] overflow-hidden flex items-center justify-center mb-2.5 shadow-sm">
                <img
                  src="/assets/aistudio/logo_428276b3.jpeg"
                  alt={`${PERSONAL_INFO.name} logo`}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="font-heading font-extrabold text-sm sm:text-base tracking-tight text-white uppercase">
                {PERSONAL_INFO.name}
              </div>
              <div className="text-xs text-zinc-300 font-mono mt-0.5">
                {PERSONAL_INFO.cardSubtitle}
              </div>
            </div>

            <div className="grid grid-cols-[1.55fr_1fr] gap-2.5 mb-4">
              <div className="bg-white/5 border border-white/10 rounded-md p-2.5 text-center">
                <span className="block text-xs font-mono text-zinc-300 uppercase tracking-wider">
                  {PERSONAL_INFO.cardStackLabel}
                </span>
                <span className="font-heading font-bold text-xs sm:text-[13px] text-white mt-0.5 block whitespace-nowrap">
                  {PERSONAL_INFO.cardStackValue}
                </span>
              </div>

              <div className="bg-white/5 border border-white/10 rounded-md p-2.5 text-center">
                <span className="block text-xs font-mono text-zinc-300 uppercase tracking-wider">
                  {PERSONAL_INFO.cardProjectsLabel}
                </span>
                <span className="font-heading font-bold text-xs sm:text-sm text-white mt-0.5 block">
                  {PERSONAL_INFO.cardProjectsValue}
                </span>
              </div>
            </div>

            <div className="pt-3 border-t border-white/10 flex items-center gap-2 text-xs font-mono text-zinc-300">
              <Terminal className="w-3.5 h-3.5 text-zinc-400 shrink-0" aria-hidden="true" />
              <span className="truncate">{PERSONAL_INFO.cardFooterText}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Dark Bottom Headline Banner */}
      <div className="w-full bg-[#0f0f11] text-white py-6 border-t border-zinc-800">
        <div className="max-w-7xl mx-auto px-6 sm:px-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <h2 className="font-heading font-extrabold text-sm sm:text-base tracking-[0.2em] uppercase text-white mb-1">
              {PERSONAL_INFO.bannerTitle}
            </h2>
            <p className="text-xs sm:text-sm text-zinc-300 max-w-2xl leading-relaxed">
              {PERSONAL_INFO.bannerText}
            </p>
          </div>

          <a
            href="#about"
            onClick={(e) => handleScrollTo(e, 'about')}
            className="editorial-action text-white hover:text-zinc-200 whitespace-nowrap self-start md:self-center"
          >
            <span className="pipe">|</span> {UI_COPY.hero.readMore} <span className="pipe">|</span>
          </a>
        </div>
      </div>
    </section>
  );
};
