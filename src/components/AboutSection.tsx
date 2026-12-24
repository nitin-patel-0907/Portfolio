import React from 'react';
import { Cpu, BarChart3, Code2 } from 'lucide-react';
import { SectionHeader } from './SectionHeader';
import { PILLARS, PERSONAL_INFO } from '../data/portfolioData';

export const AboutSection: React.FC = () => {
  const getIcon = (title: string) => {
    switch (title) {
      case 'MACHINE LEARNING':
        return <Cpu className="w-8 h-8 text-[#111111]" strokeWidth={1.75} aria-hidden="true" />;
      case 'DATA & ANALYTICS':
        return <BarChart3 className="w-8 h-8 text-[#111111]" strokeWidth={1.75} aria-hidden="true" />;
      case 'SOFTWARE DEV':
        return <Code2 className="w-8 h-8 text-[#111111]" strokeWidth={1.75} aria-hidden="true" />;
      default:
        return <Cpu className="w-8 h-8 text-[#111111]" strokeWidth={1.75} aria-hidden="true" />;
    }
  };

  return (
    <section id="about" className="py-20 sm:py-28 border-b border-[#c8c8cc]">
      <div className="max-w-7xl mx-auto px-6 sm:px-12">
        <SectionHeader
          title="ABOUT ME"
          subtitle={PERSONAL_INFO.bio}
          actionText="EXPLORE PROJECTS"
          actionHref="#projects"
          showDivider={true}
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 mt-12">
          {PILLARS.map((pillar) => (
            <div
              key={pillar.title}
              className="relative bg-[#f5f5f7] border border-[#c4c4c8] hover:border-[#111111] p-6 sm:p-8 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md group"
            >
              <div
                aria-hidden="true"
                className="absolute top-4 right-4 font-heading font-black text-5xl text-black/[0.04] select-none pointer-events-none group-hover:text-black/[0.07] transition-colors"
              >
                {pillar.watermark}
              </div>

              <div className="w-12 h-12 flex items-center justify-center mb-5">
                {getIcon(pillar.title)}
              </div>

              <h3 className="font-heading font-extrabold text-base sm:text-lg tracking-[0.14em] uppercase text-[#111111] mb-3">
                {pillar.title}
              </h3>

              <p className="text-sm text-[#44444c] leading-relaxed mb-6 font-normal">
                {pillar.description}
              </p>

              <ul className="space-y-2 pt-4 border-t border-black/10">
                {pillar.details.map((detail) => (
                  <li key={detail} className="flex items-start gap-2.5 text-xs text-[#222226] font-medium">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#111111] mt-1.5 shrink-0" aria-hidden="true" />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="editorial-divider mt-14" aria-hidden="true">
          <div className="line bg-[#111111]"></div>
          <div className="glyphs font-black text-[#111111]">\\\///</div>
          <div className="line bg-[#111111]"></div>
        </div>
      </div>
    </section>
  );
};
