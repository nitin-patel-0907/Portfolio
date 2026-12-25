import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, FileText, Send } from 'lucide-react';
import { PERSONAL_INFO, NAV_LINKS, UI_COPY } from '../data/profile';

interface NavbarProps {
  onOpenResume: () => void;
}

const SECTION_IDS = ['hero', ...NAV_LINKS.map((link) => link.id)];

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(', ');

export const Navbar: React.FC<NavbarProps> = ({ onOpenResume }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  const menuButtonRef = useRef<HTMLButtonElement | null>(null);
  const drawerRef = useRef<HTMLElement | null>(null);
  const wasMenuOpenRef = useRef(false);

  // Subtle header border once scrolled past top
  useEffect(() => {
    const sentinel = document.getElementById('hero');
    if (!sentinel || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const topObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        setIsScrolled(!entry.isIntersecting || entry.boundingClientRect.top < -20);
      },
      { threshold: [0, 0.99], rootMargin: '-20px 0px 0px 0px' }
    );

    topObserver.observe(sentinel);
    return () => topObserver.disconnect();
  }, []);

  // Track active section with IntersectionObserver
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;

    const visibleRatios = new Map<string, number>();

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          visibleRatios.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0);
        }

        let bestId = 'hero';
        let bestRatio = -1;
        for (const id of SECTION_IDS) {
          const ratio = visibleRatios.get(id) ?? 0;
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestId = id;
          }
        }

        if (bestRatio > 0) {
          setActiveSection(bestId);
        }
      },
      {
        rootMargin: '-20% 0px -45% 0px',
        threshold: [0, 0.15, 0.35, 0.6],
      }
    );

    for (const id of SECTION_IDS) {
      const el = document.getElementById(id);
      if (el) sectionObserver.observe(el);
    }

    return () => sectionObserver.disconnect();
  }, []);

  // Mobile drawer focus trap, Escape close, resize close, and focus return
  useEffect(() => {
    if (!mobileMenuOpen) {
      if (wasMenuOpenRef.current) {
        wasMenuOpenRef.current = false;
        menuButtonRef.current?.focus();
      }
      return;
    }

    wasMenuOpenRef.current = true;

    const frameId = requestAnimationFrame(() => {
      const focusable = drawerRef.current?.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR);
      if (focusable && focusable.length > 0) {
        focusable[0].focus();
      }
    });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setMobileMenuOpen(false);
        return;
      }

      if (event.key === 'Tab' && drawerRef.current) {
        const focusableElements = Array.from(
          drawerRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
        ).filter((el) => el.offsetParent !== null || el.offsetWidth > 0 || el.offsetHeight > 0);

        if (focusableElements.length === 0) return;

        const first = focusableElements[0];
        const last = focusableElements[focusableElements.length - 1];

        if (event.shiftKey) {
          if (
            document.activeElement === first ||
            !drawerRef.current.contains(document.activeElement)
          ) {
            event.preventDefault();
            last.focus();
          }
        } else if (
          document.activeElement === last ||
          !drawerRef.current.contains(document.activeElement)
        ) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setMobileMenuOpen(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);
    return () => {
      cancelAnimationFrame(frameId);
      document.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
    };
  }, [mobileMenuOpen]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const id = href.replace('#', '');
    const target = document.getElementById(id);
    if (target) {
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
      window.history.replaceState(null, '', href);
      setActiveSection(id);
    }
  };

  return (
    <>
      <header
        className={`sticky top-0 z-50 w-full transition-all duration-200 ${
          isScrolled
            ? 'bg-[#dcdcdc]/95 backdrop-blur-md border-b border-black/10 shadow-sm'
            : 'bg-[#dcdcdc] border-b border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8 h-20 flex items-center justify-between gap-2">
          {/* Logo Mark */}
          <a
            href="#hero"
            onClick={(e) => handleNavClick(e, '#hero')}
            className="flex items-center gap-2.5 sm:gap-3 group shrink-0 min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] focus-visible:ring-offset-2 focus-visible:ring-offset-[#dcdcdc]"
            aria-label={`${PERSONAL_INFO.name} Home`}
          >
            <div className="w-10 h-10 border-[2.5px] border-[#111111] overflow-hidden bg-[#081b25] shrink-0 transition-transform duration-200 group-hover:scale-[1.03]">
              <img
                src="/assets/aistudio/logo_428276b3.jpeg"
                alt=""
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-heading font-extrabold text-sm sm:text-base tracking-tight text-[#111111] uppercase leading-tight">
                {PERSONAL_INFO.name}
              </span>
              <span className="text-xs tracking-wide uppercase text-[#4a4a52] font-semibold flex items-center gap-1.5 leading-tight">
                <span
                  className="w-1.5 h-1.5 rounded-full bg-emerald-700 inline-block"
                  aria-hidden="true"
                ></span>
                {PERSONAL_INFO.shortRole}
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label={UI_COPY.nav.primaryNavLabel}
            className="hidden lg:flex items-center gap-6 xl:gap-8"
          >
            <ul className="flex items-center gap-5 xl:gap-7">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      onClick={(e) => handleNavClick(e, link.href)}
                      aria-current={isActive ? 'location' : undefined}
                      className={`inline-flex items-center justify-center min-w-[44px] min-h-[44px] font-heading text-xs xl:text-sm font-semibold tracking-wider transition-colors duration-200 relative py-1 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] ${
                        isActive
                          ? 'text-[#111111] font-bold'
                          : 'text-[#3f3f46] hover:text-[#000000]'
                      }`}
                    >
                      {link.name}
                      {isActive && (
                        <span className="absolute bottom-2 left-0 w-full h-[2px] bg-[#111111]" />
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center gap-1.5 min-h-[44px] text-xs font-heading font-bold uppercase tracking-wider px-3.5 py-2.5 border border-[#111111] text-[#111111] hover:bg-[#111111] hover:text-white transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] focus-visible:ring-offset-2 focus-visible:ring-offset-[#dcdcdc]"
              >
                <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{UI_COPY.nav.resumeButton}</span>
              </button>

              <a
                href="#contact"
                onClick={(e) => handleNavClick(e, '#contact')}
                className="inline-flex items-center justify-center min-h-[44px] font-heading text-xs font-bold uppercase tracking-widest px-5 xl:px-6 py-2.5 rounded-full bg-[#111111] text-white border-2 border-[#111111] hover:bg-transparent hover:text-[#111111] transition-all duration-200 shadow-sm cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] focus-visible:ring-offset-2 focus-visible:ring-offset-[#dcdcdc]"
              >
                {UI_COPY.nav.contactButton}
              </a>
            </div>
          </nav>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-2 lg:hidden shrink-0">
            <button
              type="button"
              onClick={onOpenResume}
              className="min-w-[44px] min-h-[44px] p-2.5 border border-[#111111] text-[#111111] text-xs font-bold uppercase font-heading flex items-center justify-center gap-1 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]"
              aria-label={UI_COPY.nav.resumeButton}
            >
              <FileText className="w-4 h-4" aria-hidden="true" />
              <span className="hidden sm:inline">{UI_COPY.nav.resumeCompact}</span>
            </button>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="min-w-[44px] min-h-[44px] p-2.5 text-[#111111] hover:bg-black/5 rounded-md flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]"
              aria-label={mobileMenuOpen ? UI_COPY.nav.closeMenu : UI_COPY.nav.openMenu}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <nav
          ref={drawerRef}
          id="mobile-nav-drawer"
          aria-label={UI_COPY.nav.mobileNavLabel}
          className="fixed inset-x-0 top-20 z-40 bg-[#dcdcdc] border-b-2 border-[#111111] p-6 shadow-2xl lg:hidden flex flex-col gap-4 max-h-[calc(100vh-5rem)] overflow-y-auto"
        >
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    aria-current={isActive ? 'location' : undefined}
                    className={`flex items-center min-h-[44px] font-heading text-base font-bold tracking-wider py-2.5 px-2 border-b border-black/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] ${
                      isActive ? 'text-[#111111] bg-black/5' : 'text-[#333338]'
                    }`}
                  >
                    {link.name}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="pt-2 flex flex-col sm:flex-row gap-3">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenResume();
              }}
              className="flex-1 min-h-[44px] py-3 text-center font-heading text-sm font-bold uppercase tracking-wider border-2 border-[#111111] text-[#111111] flex items-center justify-center gap-2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]"
            >
              <FileText className="w-4 h-4" aria-hidden="true" /> {UI_COPY.nav.resumeButton}
            </button>
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, '#contact')}
              className="flex-1 min-h-[44px] py-3 text-center font-heading text-sm font-bold uppercase tracking-wider bg-[#111111] text-white rounded-full flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]"
            >
              <Send className="w-4 h-4" aria-hidden="true" /> {UI_COPY.nav.contactButton}
            </a>
          </div>
        </nav>
      )}
    </>
  );
};
