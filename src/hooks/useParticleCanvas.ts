import { useEffect, RefObject } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  pulse: number;
}

export function useParticleCanvas(canvasRef: RefObject<HTMLCanvasElement | null>): void {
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
    const particles: Particle[] = Array.from({ length: particleCount }, () => ({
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
  }, [canvasRef]);
}
