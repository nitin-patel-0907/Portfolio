import React from 'react';

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  actionText?: string;
  actionHref?: string;
  onActionClick?: () => void;
  showDivider?: boolean;
  className?: string;
  lightMode?: boolean;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  title,
  subtitle,
  actionText,
  actionHref,
  onActionClick,
  showDivider = true,
  className = '',
  lightMode = false,
}) => {
  const handleAnchorClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (onActionClick) {
      onActionClick();
    }
    if (actionHref && actionHref.startsWith('#')) {
      e.preventDefault();
      const id = actionHref.slice(1);
      const target = document.getElementById(id);
      if (target) {
        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
        window.history.replaceState(null, '', actionHref);
      }
    }
  };

  return (
    <div className={`text-center max-w-3xl mx-auto mb-10 ${className}`}>
      {/* Boxed Title */}
      <div
        className={`inline-block max-w-full border-[3.5px] px-5 py-2.5 sm:px-12 sm:py-3.5 transition-transform duration-300 hover:scale-[1.01] ${
          lightMode ? 'border-white text-white' : 'border-[#111111] text-[#111111]'
        }`}
      >
        <h2 className="font-heading font-extrabold text-lg sm:text-2xl tracking-[0.18em] sm:tracking-[0.26em] uppercase break-words">
          {title}
        </h2>
      </div>

      {/* Subtitle */}
      {subtitle && (
        <p
          className={`mt-5 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto font-normal ${
            lightMode ? 'text-zinc-300' : 'text-[#3f3f46]'
          }`}
        >
          {subtitle}
        </p>
      )}

      {/* Editorial Action | ACTION | */}
      {actionText && (
        <div className="mt-5">
          {actionHref ? (
            <a
              href={actionHref}
              className={`editorial-action ${lightMode ? 'text-white' : 'text-[#111111]'}`}
              onClick={handleAnchorClick}
            >
              <span className="pipe">|</span> {actionText} <span className="pipe">|</span>
            </a>
          ) : (
            <button
              type="button"
              onClick={onActionClick}
              className={`editorial-action ${lightMode ? 'text-white' : 'text-[#111111]'}`}
            >
              <span className="pipe">|</span> {actionText} <span className="pipe">|</span>
            </button>
          )}
        </div>
      )}

      {/* Geometric Glyph Divider: — \\\/// — */}
      {showDivider && (
        <div className="editorial-divider" aria-hidden="true">
          <div className={`line ${lightMode ? 'bg-zinc-600' : 'bg-[#111111]'}`}></div>
          <div className={`glyphs font-black ${lightMode ? 'text-zinc-300' : 'text-[#111111]'}`}>
            \\\///
          </div>
          <div className={`line ${lightMode ? 'bg-zinc-600' : 'bg-[#111111]'}`}></div>
        </div>
      )}
    </div>
  );
};
