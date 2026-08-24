import React from 'react';
import { Cpu, BarChart3, Code2, CheckCircle2 } from 'lucide-react';
import { SectionHeader } from './SectionHeader';
import { PILLARS, PERSONAL_INFO } from '../data/portfolioData';

export const AboutSection: React.FC = () => {
  const getIcon = (title: string) => {
    switch (title) {
      case 'MACHINE LEARNING':
        return <Cpu className="w-8 h-8 text-[#111111]" strokeWidth={1.75} />;
      case 'DATA & ANALYTICS':
        return <BarChart3 className="w-8 h-8 text-[#111111]" strokeWidth={1.75} />;
      case 'SOFTWARE DEV':
        return <Code2 className="w-8 h-8 text-[#111111]" strokeWidth={1.75} />;
      default:
        return <Cpu className="w-8 h-8 text-[#111111]" strokeWidth={1.75} />;
    }
  };

  return (
    <section id="about" className="py-24 sm:py-32 border-b border-[#c8c8cc]">
      <div className="max-w-7xl mx-auto px-6 sm:px-12">
        
        {/* Boxed Heading + Subtitle + Action + Geometric Divider (Screenshot 2) */}
        <SectionHeader
          title="ABOUT ME"
          subtitle={PERSONAL_INFO.bio}
          actionText="EXPLORE WORK"
          actionHref="#projects"
          showDivider={true}
        />

        {/* 3 Core Capability Columns (Screenshot 2) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
          {PILLARS.map((pillar) => (
            <div
              key={pillar.title}
              className="relative bg-[#f5f5f7] border border-[#c4c4c8] hover:border-[#111111] p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg group"
            >
              {/* Background Watermark Glyph (e.g. ML, DA, DEV) */}
              <div className="absolute top-4 right-4 font-heading font-black text-5xl text-black/[0.04] select-none pointer-events-none group-hover:text-black/[0.08] transition-colors">
                {pillar.watermark}
              </div>

              {/* Icon */}
              <div className="w-12 h-12 flex items-center justify-center mb-6">
                {getIcon(pillar.title)}
              </div>

              {/* Title */}
              <h3 className="font-heading font-extrabold text-lg tracking-[0.16em] uppercase text-[#111111] mb-3">
                {pillar.title}
              </h3>

              {/* Description */}
              <p className="text-sm text-[#55555c] leading-relaxed mb-6 font-normal">
                {pillar.description}
              </p>

              {/* Highlights */}
              <ul className="space-y-2 pt-4 border-t border-black/10">
                {pillar.details.map((detail, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-xs text-[#333338] font-medium">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#111111]" />
                    {detail}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Geometric Divider (from Screenshot 2) */}
        <div className="editorial-divider mt-16">
          <div className="line bg-[#111111]"></div>
          <div className="glyphs font-black text-[#111111]">\\\///</div>
          <div className="line bg-[#111111]"></div>
        </div>

      </div>
    </section>
  );
};
