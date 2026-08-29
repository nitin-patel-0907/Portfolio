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
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || 500);
    let height = (canvas.height = canvas.parentElement?.clientHeight || 600);

    const handleResize = () => {
      if (!canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.clientWidth;
      height = canvas.height = canvas.parentElement.clientHeight;
    };

    window.addEventListener('resize', handleResize);

    // Particle nodes for neural mesh - refined count for an uncluttered look
    const particleCount = 32;
    const particles = Array.from({ length: particleCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.55,
      vy: (Math.random() - 0.5) * 0.55,
      radius: Math.random() * 2 + 1.2,
      pulse: Math.random() * Math.PI,
    }));

    let mouseX = -1000;
    let mouseY = -1000;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseX = e.clientX - rect.left;
      mouseY = e.clientY - rect.top;
    };

    canvas.parentElement?.addEventListener('mousemove', handleMouseMove);

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw Neural connections
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 120) {
            const alpha = (1 - dist / 120) * 0.22;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(255, 255, 255, ${alpha})`;
            ctx.lineWidth = 0.9;
            ctx.stroke();
          }
        }
      }

      // Draw Particles
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.pulse += 0.025;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        // Interaction with mouse
        const mdx = p.x - mouseX;
        const mdy = p.y - mouseY;
        const mdist = Math.sqrt(mdx * mdx + mdy * mdy);
        if (mdist < 85) {
          p.x += (mdx / mdist) * 1.2;
          p.y += (mdy / mdist) * 1.2;
        }

        const size = p.radius + Math.sin(p.pulse) * 0.5;
        ctx.beginPath();
        ctx.arc(p.x, p.y, Math.max(1, size), 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      canvas.parentElement?.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <section id="hero" className="relative w-full border-b border-[#c8c8cc] overflow-hidden">
      
      {/* Two Column Diagonal Split Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[calc(88vh-80px)]">
        
        {/* Left Column (Editorial Light Gray) */}
        <div className="lg:col-span-7 flex flex-col justify-center px-6 sm:px-12 lg:pl-16 lg:pr-10 xl:pl-20 xl:pr-14 py-16 sm:py-20 lg:py-24 z-10">
          
          <div className="max-w-xl">
            {/* Small Greeting */}
            <div className="font-heading font-semibold text-xs sm:text-sm tracking-[0.2em] uppercase text-[#333338] mb-3">
              Hi, I am
            </div>

            {/* Name */}
            <h1 className="font-heading font-extrabold text-4xl sm:text-6xl lg:text-7xl tracking-tight text-[#111111] leading-[1.04] mb-3.5">
              {PERSONAL_INFO.name}
            </h1>

            {/* Role / Subtitle */}
            <div className="font-sans text-base sm:text-xl font-medium text-[#484852] mb-5 tracking-wide">
              {PERSONAL_INFO.role}
            </div>

            {/* Description */}
            <p className="text-[#333338] text-base sm:text-lg leading-relaxed mb-8 max-w-lg font-normal">
              {PERSONAL_INFO.tagline}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4 mb-9">
              <a
                href="#projects"
                className="inline-flex items-center justify-center font-heading text-xs sm:text-sm font-bold uppercase tracking-widest px-8 py-3.5 rounded-full bg-[#111111] text-white border-2 border-[#111111] hover:bg-transparent hover:text-[#111111] transition-all duration-200 shadow-sm cursor-pointer"
              >
                View Projects
              </a>
              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center justify-center font-heading text-xs sm:text-sm font-bold uppercase tracking-widest px-8 py-3.5 rounded-full bg-transparent text-[#111111] border-2 border-[#111111] hover:bg-[#111111] hover:text-white transition-all duration-200 cursor-pointer"
              >
                View Resume
              </button>
            </div>

            {/* Social Links & Availability */}
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="w-10 h-10 sm:w-11 sm:h-11 rounded-md bg-[#cfcfcf] hover:bg-[#111111] hover:text-white text-[#111111] border border-black/10 flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5 shadow-sm"
                aria-label="Send Email"
                title="Email Nitin"
              >
                <span className="font-heading font-black text-base sm:text-lg">@</span>
              </a>

              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 sm:w-11 sm:h-11 rounded-md bg-[#cfcfcf] hover:bg-[#111111] hover:text-white text-[#111111] border border-black/10 flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5 shadow-sm"
                aria-label="GitHub Profile"
                title="GitHub"
              >
                <Github className="w-4 h-4 sm:w-5 sm:h-5" />
              </a>

              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 sm:w-11 sm:h-11 rounded-md bg-[#cfcfcf] hover:bg-[#111111] hover:text-white text-[#111111] border border-black/10 flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5 shadow-sm"
                aria-label="LinkedIn Profile"
                title="LinkedIn"
              >
                <Linkedin className="w-4 h-4 sm:w-5 sm:h-5" />
              </a>

              <span className="text-xs font-mono text-[#55555e] ml-2 hidden sm:inline">
                // {PERSONAL_INFO.status}
              </span>
            </div>

          </div>

        </div>

        {/* Right Column (Dark Diagonal Panel with Neural Network Mesh & Profile Card) */}
        <div className="lg:col-span-5 relative bg-[#0f0f11] text-white flex items-center justify-center p-8 sm:p-12 lg:p-10 xl:p-14 hero-diagonal-clip overflow-hidden min-h-[440px] lg:min-h-full">
          
          {/* Animated Canvas */}
          <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none opacity-80" />

          {/* Background Ambient Grid */}
          <div className="absolute inset-0 bg-[radial-gradient(#27272a_1px,transparent_1px)] [background-size:24px_24px] opacity-20 pointer-events-none" />

          {/* AI Technical Identity Card (Scaled down ~10% with refined hierarchy) */}
          <div className="relative z-10 w-full max-w-[325px] sm:max-w-[340px] bg-[#161619]/90 border border-white/15 rounded-xl p-5 sm:p-6 backdrop-blur-md shadow-2xl">
            
            {/* 1. Header Badge: ACTIVE MODELING */}
            <div className="flex items-center justify-between border-b border-white/10 pb-3.5 mb-4">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_#34d399]" />
                <span className="font-mono text-[11px] font-bold tracking-widest text-emerald-400 uppercase">
                  ACTIVE MODELING
                </span>
              </div>
              <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-wider">v2026.1</span>
            </div>

            {/* 2. Profile / AI Identity Container */}
            <div className="w-full py-4 px-3 rounded-lg bg-zinc-900/80 border border-white/10 flex flex-col items-center justify-center text-center relative overflow-hidden mb-4">
              <div className="w-12 h-12 rounded-full border border-blue-500/40 bg-blue-950/40 flex items-center justify-center mb-2.5 shadow-[0_0_12px_rgba(59,130,246,0.15)]">
                <Cpu className="w-6 h-6 text-blue-400" />
              </div>
              <div className="font-heading font-extrabold text-sm sm:text-base tracking-tight text-white uppercase">
                {PERSONAL_INFO.name}
              </div>
              <div className="text-[11px] text-zinc-400 font-mono mt-0.5">
                Artificial Intelligence &amp; ML
              </div>
            </div>

            {/* 3. Stats Section */}
            <div className="grid grid-cols-2 gap-2.5 mb-4">
              <div className="bg-white/5 border border-white/10 rounded-md p-2.5 text-center">
                <span className="block text-[9px] font-mono text-zinc-400 uppercase tracking-wider">
                  Primary Stack
                </span>
                <span className="font-heading font-bold text-xs sm:text-sm text-white mt-0.5 block truncate">
                  Python / ML
                </span>
              </div>

              <div className="bg-white/5 border border-white/10 rounded-md p-2.5 text-center">
                <span className="block text-[9px] font-mono text-zinc-400 uppercase tracking-wider">
                  Avg Accuracy
                </span>
                <span className="font-heading font-bold text-xs sm:text-sm text-white mt-0.5 block">
                  {PERSONAL_INFO.metrics.modelAccuracyAvg}
                </span>
              </div>
            </div>

            {/* 4. Terminal / Status Line */}
            <div className="pt-3 border-t border-white/10 flex items-center gap-2 text-[11px] font-mono text-zinc-400">
              <Terminal className="w-3.5 h-3.5 text-zinc-500 shrink-0" />
              <span className="truncate">Optimizing loss function...</span>
            </div>

          </div>

        </div>

      </div>

      {/* Dark Bottom Headline Banner */}
      <div className="w-full bg-[#0f0f11] text-white py-6 border-t border-zinc-800">
        <div className="max-w-7xl mx-auto px-6 sm:px-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <h3 className="font-heading font-extrabold text-sm sm:text-base tracking-[0.2em] uppercase text-white mb-1">
              FOCUS &amp; METHODOLOGY
            </h3>
            <p className="text-xs sm:text-sm text-zinc-400 max-w-2xl leading-relaxed">
              Specializing in end-to-end data modeling, feature engineering, and deploying robust computational pipelines that translate algorithmic theory into practical software.
            </p>
          </div>

          <a
            href="#about"
            className="editorial-action text-white hover:text-white whitespace-nowrap self-start md:self-center"
          >
            <span className="pipe">|</span> READ MORE <span className="pipe">|</span>
          </a>
        </div>
      </div>

    </section>
  );
};
