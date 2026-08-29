import React, { useState, useEffect } from 'react';
import { Menu, X, FileText, Send, Sparkles } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface NavbarProps {
  onOpenResume: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenResume }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      const sections = ['hero', 'about', 'skills', 'projects', 'certifications', 'journey', 'contact'];
      const scrollPos = window.scrollY + 140;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About me', href: '#about', id: 'about' },
    { name: 'Skills', href: '#skills', id: 'skills' },
    { name: 'Portfolio', href: '#projects', id: 'projects' },
    { name: 'Certifications', href: '#certifications', id: 'certifications' },
    { name: 'Journey', href: '#journey', id: 'journey' },
    { name: 'Contact', href: '#contact', id: 'contact' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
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
        <div className="max-w-7xl mx-auto px-5 sm:px-8 h-20 flex items-center justify-between">
          
          {/* Logo Mark */}
          <a
            href="#hero"
            onClick={(e) => handleNavClick(e, '#hero')}
            className="flex items-center gap-3 group focus:outline-none"
            aria-label="Nitin Patel Home"
          >
            <div className="w-10 h-10 border-[2.5px] border-[#111111] flex items-center justify-center font-heading font-black text-base tracking-tighter bg-white/20 group-hover:bg-[#111111] group-hover:text-white transition-colors duration-200">
              {PERSONAL_INFO.initials}
            </div>
            <div className="flex flex-col">
              <span className="font-heading font-extrabold text-base tracking-tight text-[#111111] uppercase">
                {PERSONAL_INFO.name}
              </span>
              <span className="text-[10px] tracking-widest uppercase text-[#666666] font-semibold flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block animate-pulse"></span>
                AI/ML Student
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-7 xl:gap-8">
            <ul className="flex items-center gap-6 xl:gap-7">
              {navLinks.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      onClick={(e) => handleNavClick(e, link.href)}
                      className={`font-heading text-xs xl:text-sm font-semibold tracking-wider transition-colors duration-200 relative py-1 cursor-pointer ${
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
              {/* Resume Button */}
              <button
                onClick={onOpenResume}
                className="inline-flex items-center gap-1.5 text-xs font-heading font-bold uppercase tracking-wider px-3.5 py-2.5 border border-[#111111] text-[#111111] hover:bg-[#111111] hover:text-white transition-colors duration-200 cursor-pointer"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>View Resume</span>
              </button>

              {/* Pill CTA */}
              <a
                href="#contact"
                onClick={(e) => handleNavClick(e, '#contact')}
                className="inline-flex items-center justify-center font-heading text-xs font-bold uppercase tracking-widest px-5 xl:px-6 py-2.5 rounded-full bg-[#111111] text-white border-2 border-[#111111] hover:bg-transparent hover:text-[#111111] transition-all duration-200 shadow-sm cursor-pointer"
              >
                Contact Me
              </a>
            </div>
          </nav>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              onClick={onOpenResume}
              className="p-2 border border-[#111111] text-[#111111] text-xs font-bold uppercase font-heading flex items-center gap-1"
              aria-label="Open Resume"
            >
              <FileText className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">CV</span>
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 text-[#111111] hover:bg-black/5 rounded-md focus:outline-none"
              aria-label="Toggle mobile menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-x-0 top-20 z-40 bg-[#dcdcdc] border-b-2 border-[#111111] p-6 shadow-2xl lg:hidden flex flex-col gap-4 animate-in slide-in-from-top duration-200">
          <ul className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="block font-heading text-lg font-bold tracking-wider py-2 text-[#111111] border-b border-black/10"
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>

          <div className="pt-2 flex flex-col sm:flex-row gap-3">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenResume();
              }}
              className="flex-1 py-3 text-center font-heading text-sm font-bold uppercase tracking-wider border-2 border-[#111111] text-[#111111] flex items-center justify-center gap-2"
            >
              <FileText className="w-4 h-4" /> View Resume
            </button>
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, '#contact')}
              className="flex-1 py-3 text-center font-heading text-sm font-bold uppercase tracking-wider bg-[#111111] text-white rounded-full flex items-center justify-center gap-2"
            >
              <Send className="w-4 h-4" /> Contact Me
            </a>
          </div>
        </div>
      )}
    </>
  );
};
