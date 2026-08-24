import React, { useRef, useEffect } from 'react';
import { Mail, Github, Linkedin, ArrowUpRight, Cpu, Layers, Activity, Sparkles, Terminal } from 'lucide-react';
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

    // Particle nodes for neural mesh
    const particleCount = 38;
    const particles = Array.from({ length: particleCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.7,
      vy: (Math.random() - 0.5) * 0.7,
      radius: Math.random() * 2.2 + 1.2,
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

          if (dist < 125) {
            const alpha = (1 - dist / 125) * 0.28;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(255, 255, 255, ${alpha})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      // Draw Particles
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.pulse += 0.03;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        // Interaction with mouse
        const mdx = p.x - mouseX;
        const mdy = p.y - mouseY;
        const mdist = Math.sqrt(mdx * mdx + mdy * mdy);
        if (mdist < 90) {
          p.x += (mdx / mdist) * 1.5;
          p.y += (mdy / mdist) * 1.5;
        }

        const size = p.radius + Math.sin(p.pulse) * 0.6;
        ctx.beginPath();
        ctx.arc(p.x, p.y, Math.max(1, size), 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.65)';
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
        <div className="lg:col-span-7 flex flex-col justify-center px-6 sm:px-12 lg:pl-16 lg:pr-10 py-16 sm:py-20 z-10">
          
          <div className="max-w-xl">
            {/* Small Greeting (from Screenshot 1) */}
            <div className="font-heading font-semibold text-sm sm:text-base tracking-[0.18em] uppercase text-[#222222] mb-3">
              Hi, I am
            </div>

            {/* Name */}
            <h1 className="font-heading font-extrabold text-4xl sm:text-6xl lg:text-7xl tracking-tight text-[#111111] leading-[1.05] mb-4">
              {PERSONAL_INFO.name}
            </h1>

            {/* Role / Subtitle */}
            <div className="font-sans text-base sm:text-xl font-medium text-[#4f4f58] mb-6 tracking-wide">
              {PERSONAL_INFO.role}
            </div>

            {/* Description */}
            <p className="text-[#333338] text-base sm:text-lg leading-relaxed mb-8 max-w-lg font-normal">
              {PERSONAL_INFO.tagline}
            </p>

            {/* CTA Buttons (Pills from Screenshot 1) */}
            <div className="flex flex-wrap items-center gap-4 mb-10">
              <a
                href="#projects"
                className="inline-flex items-center justify-center font-heading text-xs sm:text-sm font-bold uppercase tracking-widest px-8 py-3.5 rounded-full bg-[#111111] text-white border-2 border-[#111111] hover:bg-transparent hover:text-[#111111] transition-all duration-200 shadow-sm"
              >
                View Projects
              </a>
              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center justify-center font-heading text-xs sm:text-sm font-bold uppercase tracking-widest px-8 py-3.5 rounded-full bg-transparent text-[#111111] border-2 border-[#111111] hover:bg-[#111111] hover:text-white transition-all duration-200"
              >
                Download Resume
              </button>
            </div>

            {/* Social Links (Squared minimalist badges from Screenshot 1) */}
            <div className="flex items-center gap-3">
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="w-11 h-11 rounded-md bg-[#cfcfcf] hover:bg-[#111111] hover:text-white text-[#111111] border border-black/10 flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5 shadow-sm"
                aria-label="Send Email"
                title="Email Nitin"
              >
                <span className="font-heading font-black text-lg">@</span>
              </a>

              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 rounded-md bg-[#cfcfcf] hover:bg-[#111111] hover:text-white text-[#111111] border border-black/10 flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5 shadow-sm"
                aria-label="GitHub Profile"
                title="GitHub"
              >
                <Github className="w-5 h-5" />
              </a>

              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 rounded-md bg-[#cfcfcf] hover:bg-[#111111] hover:text-white text-[#111111] border border-black/10 flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5 shadow-sm"
                aria-label="LinkedIn Profile"
                title="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>

              <span className="text-xs font-mono text-[#666666] ml-2 hidden sm:inline">
                // {PERSONAL_INFO.status}
              </span>
            </div>

          </div>

        </div>

        {/* Right Column (Dark Diagonal Panel with Neural Network Mesh & Profile Card) */}
        <div className="lg:col-span-5 relative bg-[#0f0f11] text-white flex items-center justify-center p-8 sm:p-12 lg:p-10 hero-diagonal-clip overflow-hidden min-h-[420px] lg:min-h-full">
          
          {/* Animated Canvas */}
          <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none opacity-80" />

          {/* Background Ambient Grid */}
          <div className="absolute inset-0 bg-[radial-gradient(#27272a_1px,transparent_1px)] [background-size:24px_24px] opacity-20 pointer-events-none" />

          {/* Modern Visual Telemetry Card */}
          <div className="relative z-10 w-full max-w-sm bg-[#17171a]/85 border border-white/15 rounded-xl p-6 sm:p-7 backdrop-blur-md shadow-2xl">
            
            {/* Header Badge */}
            <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-5">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_#34d399]" />
                <span className="font-mono text-xs font-bold tracking-widest text-emerald-400 uppercase">
                  ACTIVE MODELING
                </span>
              </div>
              <span className="text-[10px] font-mono text-zinc-400">v2026.1</span>
            </div>

            {/* Profile Avatar / AI Hologram Display */}
            <div className="w-full h-44 rounded-lg bg-gradient-to-br from-zinc-800 to-zinc-950 border border-white/10 flex flex-col items-center justify-center p-4 text-center relative overflow-hidden group">
              <div className="w-16 h-16 rounded-full border-2 border-white/30 flex items-center justify-center bg-black/40 mb-3 group-hover:scale-110 transition-transform duration-300">
                <Cpu className="w-8 h-8 text-blue-400" />
              </div>
              <div className="font-heading font-extrabold text-base tracking-tight text-white uppercase">
                {PERSONAL_INFO.name}
              </div>
              <div className="text-xs text-zinc-400 font-mono mt-0.5">
                Artificial Intelligence & ML
              </div>

              {/* Decorative Corner Accents */}
              <div className="absolute top-2 left-2 w-2 h-2 border-t border-l border-white/40" />
              <div className="absolute top-2 right-2 w-2 h-2 border-t border-r border-white/40" />
              <div className="absolute bottom-2 left-2 w-2 h-2 border-b border-l border-white/40" />
              <div className="absolute bottom-2 right-2 w-2 h-2 border-b border-r border-white/40" />
            </div>

            {/* Metrics Chips */}
            <div className="grid grid-cols-2 gap-3 mt-4">
              <div className="bg-white/5 border border-white/10 rounded-md p-3 text-center">
                <span className="block text-[10px] font-mono text-zinc-400 uppercase tracking-wider">
                  Primary Stack
                </span>
                <span className="font-heading font-bold text-sm text-white mt-0.5 block">
                  Python / ML
                </span>
              </div>

              <div className="bg-white/5 border border-white/10 rounded-md p-3 text-center">
                <span className="block text-[10px] font-mono text-zinc-400 uppercase tracking-wider">
                  Avg Accuracy
                </span>
                <span className="font-heading font-bold text-sm text-white mt-0.5 block">
                  {PERSONAL_INFO.metrics.modelAccuracyAvg}
                </span>
              </div>
            </div>

            {/* Terminal Quote */}
            <div className="mt-4 pt-3 border-t border-white/10 flex items-center gap-2 text-[11px] font-mono text-zinc-400">
              <Terminal className="w-3.5 h-3.5 text-zinc-500" />
              <span>Optimizing loss function...</span>
            </div>

          </div>

        </div>

      </div>

      {/* Dark Bottom Headline Banner (matching IT BERRIES in Screenshot 1) */}
      <div className="w-full bg-[#0f0f11] text-white py-6 border-t border-zinc-800">
        <div className="max-w-7xl mx-auto px-6 sm:px-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <h3 className="font-heading font-extrabold text-sm sm:text-base tracking-[0.2em] uppercase text-white mb-1">
              FOCUS & METHODOLOGY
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
