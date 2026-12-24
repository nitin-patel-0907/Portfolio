import React, { useState, useEffect } from 'react';
import { Menu, X, FileText, Send } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface NavbarProps {
  onOpenResume: () => void;
}

const SECTION_IDS = ['hero', 'about', 'skills', 'projects', 'certifications', 'journey', 'contact'];

export const Navbar: React.FC<NavbarProps> = ({ onOpenResume }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const updateScrollState = () => {
      setIsScrolled(window.scrollY > 20);

      // Highlight Contact when scrolled to the bottom of the page
      const isAtBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40;
      if (isAtBottom) {
        setActiveSection('contact');
        return;
      }

      const scrollPos = window.scrollY + 140;
      let current = 'hero';

      for (const section of SECTION_IDS) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            current = section;
            break;
          }
        }
      }

      setActiveSection(current);
    };

    updateScrollState();
    window.addEventListener('scroll', updateScrollState, { passive: true });
    return () => window.removeEventListener('scroll', updateScrollState);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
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
      document.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
    };
  }, [mobileMenuOpen]);

  const navLinks = [
    { name: 'About me', href: '#about', id: 'about' },
    { name: 'Skills', href: '#skills', id: 'skills' },
    { name: 'Projects', href: '#projects', id: 'projects' },
    { name: 'Certifications', href: '#certifications', id: 'certifications' },
    { name: 'Journey', href: '#journey', id: 'journey' },
    { name: 'Contact', href: '#contact', id: 'contact' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const id = href.replace('#', '');
    const target = document.getElementById(id);
    if (target) {
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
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
            className="flex items-center gap-2.5 sm:gap-3 group shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] focus-visible:ring-offset-2 focus-visible:ring-offset-[#dcdcdc]"
            aria-label={`${PERSONAL_INFO.name} Home`}
          >
            <div className="w-10 h-10 border-[2.5px] border-[#111111] flex items-center justify-center font-heading font-black text-base tracking-tighter bg-white/20 group-hover:bg-[#111111] group-hover:text-white transition-colors duration-200">
              {PERSONAL_INFO.initials}
            </div>
            <div className="flex flex-col">
              <span className="font-heading font-extrabold text-sm sm:text-base tracking-tight text-[#111111] uppercase leading-tight">
                {PERSONAL_INFO.name}
              </span>
              <span className="text-[10px] tracking-widest uppercase text-[#55555c] font-semibold flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 inline-block" aria-hidden="true"></span>
                AI/ML Student
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-6 xl:gap-8">
            <ul className="flex items-center gap-5 xl:gap-7">
              {navLinks.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      onClick={(e) => handleNavClick(e, link.href)}
                      aria-current={isActive ? 'location' : undefined}
                      className={`font-heading text-xs xl:text-sm font-semibold tracking-wider transition-colors duration-200 relative py-1 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] ${
                        isActive
                          ? 'text-[#111111] font-bold'
                          : 'text-[#44444c] hover:text-[#000000]'
                      }`}
                    >
                      {link.name}
                      {isActive && (
                        <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#111111]" />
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
                className="inline-flex items-center gap-1.5 text-xs font-heading font-bold uppercase tracking-wider px-3.5 py-2.5 border border-[#111111] text-[#111111] hover:bg-[#111111] hover:text-white transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] focus-visible:ring-offset-2 focus-visible:ring-offset-[#dcdcdc]"
              >
                <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                <span>View Resume</span>
              </button>

              <a
                href="#contact"
                onClick={(e) => handleNavClick(e, '#contact')}
                className="inline-flex items-center justify-center font-heading text-xs font-bold uppercase tracking-widest px-5 xl:px-6 py-2.5 rounded-full bg-[#111111] text-white border-2 border-[#111111] hover:bg-transparent hover:text-[#111111] transition-all duration-200 shadow-sm cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] focus-visible:ring-offset-2 focus-visible:ring-offset-[#dcdcdc]"
              >
                Contact Me
              </a>
            </div>
          </nav>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-2 lg:hidden shrink-0">
            <button
              type="button"
              onClick={onOpenResume}
              className="p-2.5 border border-[#111111] text-[#111111] text-xs font-bold uppercase font-heading flex items-center gap-1 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]"
              aria-label="View Resume"
            >
              <FileText className="w-4 h-4" aria-hidden="true" />
              <span className="hidden sm:inline">CV</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="p-2.5 text-[#111111] hover:bg-black/5 rounded-md cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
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
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="fixed inset-x-0 top-20 z-40 bg-[#dcdcdc] border-b-2 border-[#111111] p-6 shadow-2xl lg:hidden flex flex-col gap-4 max-h-[calc(100vh-5rem)] overflow-y-auto"
        >
          <ul className="flex flex-col gap-1">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    aria-current={isActive ? 'location' : undefined}
                    className={`block font-heading text-base font-bold tracking-wider py-3 px-2 border-b border-black/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] ${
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
              className="flex-1 py-3 text-center font-heading text-sm font-bold uppercase tracking-wider border-2 border-[#111111] text-[#111111] flex items-center justify-center gap-2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]"
            >
              <FileText className="w-4 h-4" aria-hidden="true" /> View Resume
            </button>
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, '#contact')}
              className="flex-1 py-3 text-center font-heading text-sm font-bold uppercase tracking-wider bg-[#111111] text-white rounded-full flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]"
            >
              <Send className="w-4 h-4" aria-hidden="true" /> Contact Me
            </a>
          </div>
        </nav>
      )}
    </>
  );
};
