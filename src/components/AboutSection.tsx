import React from 'react';
import { Cpu, BarChart3, Sparkles } from 'lucide-react';
import { SectionHeader } from './SectionHeader';
import { PILLARS, PERSONAL_INFO, UI_COPY } from '../data/profile';

export const AboutSection: React.FC = () => {
  const getIcon = (watermark: string) => {
    switch (watermark) {
      case 'ML':
        return <Cpu className="w-8 h-8 text-[#111111]" strokeWidth={1.75} aria-hidden="true" />;
      case 'DA':
        return (
          <BarChart3 className="w-8 h-8 text-[#111111]" strokeWidth={1.75} aria-hidden="true" />
        );
      case 'AI':
        return (
          <Sparkles className="w-8 h-8 text-[#111111]" strokeWidth={1.75} aria-hidden="true" />
        );
      default:
        return <Cpu className="w-8 h-8 text-[#111111]" strokeWidth={1.75} aria-hidden="true" />;
    }
  };

  return (
    <section id="about" className="py-20 sm:py-28 border-b border-[#c8c8cc]">
      <div className="max-w-[1380px] mx-auto px-6 sm:px-10 lg:px-12">
        <SectionHeader
          title={UI_COPY.about.title}
          subtitle={PERSONAL_INFO.bio}
          actionText={UI_COPY.about.actionText}
          actionHref="#projects"
          showDivider={true}
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mt-12 items-stretch">
          {PILLARS.map((pillar) => (
            <div
              key={pillar.title}
              className="relative flex flex-col bg-[#f5f5f7] border border-[#c4c4c8] hover:border-[#111111] p-7 sm:p-8 lg:p-10 min-h-[340px] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md group"
            >
              <div
                aria-hidden="true"
                className="absolute top-5 right-5 font-heading font-black text-5xl sm:text-6xl text-black/[0.04] select-none pointer-events-none group-hover:text-black/[0.07] transition-colors"
              >
                {pillar.watermark}
              </div>

              <div className="w-14 h-14 flex items-center justify-center mb-5">
                {getIcon(pillar.watermark)}
              </div>

              <h3 className="font-heading font-extrabold text-lg sm:text-xl tracking-[0.14em] uppercase text-[#111111] mb-3.5">
                {pillar.title}
              </h3>

              <p className="text-sm sm:text-[15px] text-[#3f3f46] leading-relaxed mb-7 font-normal">
                {pillar.description}
              </p>

              <ul className="space-y-2.5 pt-5 mt-auto border-t border-black/10">
                {pillar.details.map((detail) => (
                  <li
                    key={detail}
                    className="flex items-start gap-2.5 text-sm text-[#222226] font-medium leading-snug"
                  >
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-[#111111] mt-2 shrink-0"
                      aria-hidden="true"
                    />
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
