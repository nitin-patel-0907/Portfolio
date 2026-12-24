import React, { useRef, useEffect } from 'react';
import { Github, Linkedin, Cpu, Terminal } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface HeroProps {
  onOpenResume: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenResume }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const container = canvas.parentElement;
    if (!container) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let prefersReducedMotion = motionQuery.matches;

    let animationFrameId: number | null = null;
    let isVisible = true;
    let isTabVisible = !document.hidden;

    let width = (canvas.width = container.clientWidth || 500);
    let height = (canvas.height = container.clientHeight || 600);

    const particleCount = 28;
    const particles = Array.from({ length: particleCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.45,
      radius: Math.random() * 1.8 + 1.2,
      pulse: Math.random() * Math.PI,
    }));

    let mouseX = -1000;
    let mouseY = -1000;

    const drawFrame = (animate: boolean) => {
      ctx.clearRect(0, 0, width, height);

      // Draw connections
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 115) {
            const alpha = (1 - dist / 115) * 0.2;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(255, 255, 255, ${alpha})`;
            ctx.lineWidth = 0.85;
            ctx.stroke();
          }
        }
      }

      // Draw particles
      for (const p of particles) {
        if (animate) {
          p.x += p.vx;
          p.y += p.vy;
          p.pulse += 0.02;

          if (p.x <= 0 || p.x >= width) {
            p.vx *= -1;
            p.x = Math.min(Math.max(p.x, 0), width);
          }
          if (p.y <= 0 || p.y >= height) {
            p.vy *= -1;
            p.y = Math.min(Math.max(p.y, 0), height);
          }

          // Safe mouse repulsion (guards against division by zero)
          const mdx = p.x - mouseX;
          const mdy = p.y - mouseY;
          const mdist = Math.sqrt(mdx * mdx + mdy * mdy);
          if (mdist > 0.001 && mdist < 85) {
            const force = (1 - mdist / 85) * 1.1;
            p.x = Math.min(Math.max(p.x + (mdx / mdist) * force, 0), width);
            p.y = Math.min(Math.max(p.y + (mdy / mdist) * force, 0), height);
          }
        }

        const size = p.radius + (animate ? Math.sin(p.pulse) * 0.45 : 0);
        ctx.beginPath();
        ctx.arc(p.x, p.y, Math.max(1, size), 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.55)';
        ctx.fill();
      }
    };

    const stopLoop = () => {
      if (animationFrameId !== null) {
        cancelAnimationFrame(animationFrameId);
        animationFrameId = null;
      }
    };

    const renderLoop = () => {
      if (prefersReducedMotion || !isVisible || !isTabVisible) {
        animationFrameId = null;
        return;
      }
      drawFrame(true);
      animationFrameId = requestAnimationFrame(renderLoop);
    };

    const syncPlayback = () => {
      if (prefersReducedMotion) {
        stopLoop();
        drawFrame(false);
        return;
      }
      if (isVisible && isTabVisible && animationFrameId === null) {
        animationFrameId = requestAnimationFrame(renderLoop);
      } else if ((!isVisible || !isTabVisible) && animationFrameId !== null) {
        stopLoop();
      }
    };

    const handleResize = () => {
      width = canvas.width = container.clientWidth || 500;
      height = canvas.height = container.clientHeight || 600;
      for (const p of particles) {
        p.x = Math.min(Math.max(p.x, 0), width);
        p.y = Math.min(Math.max(p.y, 0), height);
      }
      if (prefersReducedMotion) {
        drawFrame(false);
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseX = e.clientX - rect.left;
      mouseY = e.clientY - rect.top;
    };

    const handleMouseLeave = () => {
      mouseX = -1000;
      mouseY = -1000;
    };

    const handleVisibilityChange = () => {
      isTabVisible = !document.hidden;
      syncPlayback();
    };

    const handleMotionChange = (e: MediaQueryListEvent) => {
      prefersReducedMotion = e.matches;
      syncPlayback();
    };

    const observer =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            (entries) => {
              isVisible = Boolean(entries[0]?.isIntersecting);
              syncPlayback();
            },
            { threshold: 0.05 }
          )
        : null;

    observer?.observe(container);
    window.addEventListener('resize', handleResize);
    container.addEventListener('mousemove', handleMouseMove);
    container.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('visibilitychange', handleVisibilityChange);
    motionQuery.addEventListener('change', handleMotionChange);

    syncPlayback();

    return () => {
      stopLoop();
      observer?.disconnect();
      window.removeEventListener('resize', handleResize);
      container.removeEventListener('mousemove', handleMouseMove);
      container.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      motionQuery.removeEventListener('change', handleMotionChange);
    };
  }, []);

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    e.preventDefault();
    const target = document.getElementById(sectionId);
    if (target) {
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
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
              Hi, I am
            </div>

            <h1 className="font-heading font-extrabold text-4xl sm:text-6xl lg:text-7xl tracking-tight text-[#111111] leading-[1.04] mb-3.5">
              {PERSONAL_INFO.name}
            </h1>

            <div className="font-sans text-base sm:text-xl font-medium text-[#44444c] mb-5 tracking-wide">
              {PERSONAL_INFO.role}
            </div>

            <p className="text-[#333338] text-base sm:text-lg leading-relaxed mb-8 max-w-lg font-normal">
              {PERSONAL_INFO.tagline}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 mb-9">
              <a
                href="#projects"
                onClick={(e) => handleScrollTo(e, 'projects')}
                className="inline-flex items-center justify-center font-heading text-xs sm:text-sm font-bold uppercase tracking-widest px-7 sm:px-8 py-3.5 rounded-full bg-[#111111] text-white border-2 border-[#111111] hover:bg-transparent hover:text-[#111111] transition-all duration-200 shadow-sm cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] focus-visible:ring-offset-2 focus-visible:ring-offset-[#dcdcdc]"
              >
                View Projects
              </a>
              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center justify-center font-heading text-xs sm:text-sm font-bold uppercase tracking-widest px-7 sm:px-8 py-3.5 rounded-full bg-transparent text-[#111111] border-2 border-[#111111] hover:bg-[#111111] hover:text-white transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] focus-visible:ring-offset-2 focus-visible:ring-offset-[#dcdcdc]"
              >
                View Resume
              </button>
            </div>

            {/* Social Links & Availability */}
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="w-11 h-11 rounded-md bg-[#cfcfcf] hover:bg-[#111111] hover:text-white text-[#111111] border border-black/10 flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5 shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]"
                aria-label="Send Email"
                title="Email Nitin"
              >
                <span className="font-heading font-black text-base sm:text-lg" aria-hidden="true">@</span>
              </a>

              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 rounded-md bg-[#cfcfcf] hover:bg-[#111111] hover:text-white text-[#111111] border border-black/10 flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5 shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]"
                aria-label="GitHub Profile"
                title="GitHub"
              >
                <Github className="w-5 h-5" aria-hidden="true" />
              </a>

              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 rounded-md bg-[#cfcfcf] hover:bg-[#111111] hover:text-white text-[#111111] border border-black/10 flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5 shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]"
                aria-label="LinkedIn Profile"
                title="LinkedIn"
              >
                <Linkedin className="w-5 h-5" aria-hidden="true" />
              </a>

              <span className="text-xs font-mono text-[#55555e] ml-1 hidden sm:inline">
                // {PERSONAL_INFO.status}
              </span>
            </div>
          </div>
        </div>

        {/* Right Column (Dark Diagonal Panel with Particle Mesh & Identity Card) */}
        <div className="lg:col-span-5 relative bg-[#0f0f11] text-white flex items-center justify-center p-8 sm:p-12 lg:p-10 xl:p-14 hero-diagonal-clip overflow-hidden min-h-[380px] lg:min-h-full">
          <canvas
            ref={canvasRef}
            aria-hidden="true"
            className="absolute inset-0 w-full h-full pointer-events-none opacity-75"
          />

          <div className="absolute inset-0 bg-[radial-gradient(#27272a_1px,transparent_1px)] [background-size:24px_24px] opacity-20 pointer-events-none" />

          {/* Technical Identity Card */}
          <div className="relative z-10 w-full max-w-[325px] sm:max-w-[340px] bg-[#161619]/90 border border-white/15 rounded-xl p-5 sm:p-6 backdrop-blur-md shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 pb-3.5 mb-4">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400" aria-hidden="true" />
                <span className="font-mono text-[11px] font-bold tracking-widest text-emerald-400 uppercase">
                  PORTFOLIO
                </span>
              </div>
              <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-wider">
                AI / ML &amp; WEB
              </span>
            </div>

            <div className="w-full py-4 px-3 rounded-lg bg-zinc-900/80 border border-white/10 flex flex-col items-center justify-center text-center relative overflow-hidden mb-4">
              <div className="w-12 h-12 rounded-full border border-zinc-600 bg-zinc-800/80 flex items-center justify-center mb-2.5">
                <Cpu className="w-6 h-6 text-zinc-200" aria-hidden="true" />
              </div>
              <div className="font-heading font-extrabold text-sm sm:text-base tracking-tight text-white uppercase">
                {PERSONAL_INFO.name}
              </div>
              <div className="text-[11px] text-zinc-400 font-mono mt-0.5">
                Artificial Intelligence &amp; ML
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5 mb-4">
              <div className="bg-white/5 border border-white/10 rounded-md p-2.5 text-center">
                <span className="block text-[9px] font-mono text-zinc-400 uppercase tracking-wider">
                  Core Stack
                </span>
                <span className="font-heading font-bold text-xs sm:text-sm text-white mt-0.5 block truncate">
                  React / Python
                </span>
              </div>

              <div className="bg-white/5 border border-white/10 rounded-md p-2.5 text-center">
                <span className="block text-[9px] font-mono text-zinc-400 uppercase tracking-wider">
                  Projects
                </span>
                <span className="font-heading font-bold text-xs sm:text-sm text-white mt-0.5 block">
                  {PERSONAL_INFO.metrics.featuredProjects}
                </span>
              </div>
            </div>

            <div className="pt-3 border-t border-white/10 flex items-center gap-2 text-[11px] font-mono text-zinc-400">
              <Terminal className="w-3.5 h-3.5 text-zinc-500 shrink-0" aria-hidden="true" />
              <span className="truncate">Learning &amp; building practical software</span>
            </div>
          </div>
        </div>
      </div>

      {/* Dark Bottom Headline Banner */}
      <div className="w-full bg-[#0f0f11] text-white py-6 border-t border-zinc-800">
        <div className="max-w-7xl mx-auto px-6 sm:px-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <h2 className="font-heading font-extrabold text-sm sm:text-base tracking-[0.2em] uppercase text-white mb-1">
              FOCUS &amp; APPROACH
            </h2>
            <p className="text-xs sm:text-sm text-zinc-400 max-w-2xl leading-relaxed">
              Combining structured frontend and backend development with foundational machine learning and data analysis to build clear, practical software tools.
            </p>
          </div>

          <a
            href="#about"
            onClick={(e) => handleScrollTo(e, 'about')}
            className="editorial-action text-white hover:text-zinc-200 whitespace-nowrap self-start md:self-center"
          >
            <span className="pipe">|</span> READ MORE <span className="pipe">|</span>
          </a>
        </div>
      </div>
    </section>
  );
};
