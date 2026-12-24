import React, { useState, useEffect } from 'react';
import { SectionHeader } from './SectionHeader';
import { TechIcon } from './TechIcon';
import { SKILLS_DATA } from '../data/portfolioData';
import { SkillItem } from '../types';
import { X } from 'lucide-react';

export const SkillsSection: React.FC = () => {
  const [selectedSkill, setSelectedSkill] = useState<SkillItem | null>(null);

  const usingNowSkills = SKILLS_DATA.filter((s) => s.category === 'now');
  const learningSkills = SKILLS_DATA.filter((s) => s.category === 'learning');

  useEffect(() => {
    if (!selectedSkill) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedSkill(null);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [selectedSkill]);

  const toggleSkill = (skill: SkillItem) => {
    setSelectedSkill((prev) => (prev?.name === skill.name ? null : skill));
  };

  return (
    <section id="skills" className="py-20 sm:py-28 bg-[#d7d7d7] border-b border-[#c8c8cc]">
      <div className="max-w-7xl mx-auto px-6 sm:px-12">
        <SectionHeader
          title="SKILLS"
          subtitle="Core languages, web development technologies, and data tools currently in use alongside topics I am actively learning."
          showDivider={false}
        />

        <div className="max-w-5xl mx-auto mt-12 space-y-14">
          {/* SECTION 1: USING NOW */}
          <div>
            <div className="flex items-center gap-4 mb-7">
              <h3 className="font-heading font-extrabold text-xs sm:text-base tracking-[0.22em] uppercase text-[#111111] whitespace-nowrap">
                USING NOW:
              </h3>
              <div className="flex-1 h-[1.5px] bg-[#111111]/20" />
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
              {usingNowSkills.map((skill) => {
                const isSelected = selectedSkill?.name === skill.name;
                return (
                  <button
                    key={skill.name}
                    type="button"
                    aria-pressed={isSelected}
                    aria-controls={isSelected ? 'skill-detail-panel' : undefined}
                    onClick={() => toggleSkill(skill)}
                    className={`relative bg-[#f5f5f7] border p-4 sm:p-5 flex flex-col items-center justify-center text-center cursor-pointer transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] focus-visible:ring-offset-2 focus-visible:ring-offset-[#d7d7d7] ${
                      isSelected
                        ? 'border-[#111111] ring-2 ring-[#111111]'
                        : 'border-[#c4c4c8] hover:border-[#111111]'
                    }`}
                  >
                    <div className="w-11 h-11 flex items-center justify-center mb-3 transition-transform duration-200 group-hover:scale-105">
                      <TechIcon type={skill.iconType} size={38} />
                    </div>

                    <div className="font-heading font-bold text-xs tracking-[0.1em] uppercase text-[#111111] break-words">
                      {skill.name}
                    </div>

                    <span className="mt-2 text-[10px] font-mono uppercase tracking-wider text-[#44444c] bg-black/5 px-2 py-0.5 leading-tight max-w-full break-words">
                      {skill.proficiencyLevel}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* SECTION 2: LEARNING & EXPLORING */}
          <div>
            <div className="flex items-center gap-4 mb-7">
              <h3 className="font-heading font-extrabold text-xs sm:text-base tracking-[0.22em] uppercase text-[#111111] whitespace-nowrap">
                LEARNING &amp; EXPLORING:
              </h3>
              <div className="flex-1 h-[1.5px] bg-[#111111]/20" />
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {learningSkills.map((skill) => {
                const isSelected = selectedSkill?.name === skill.name;
                return (
                  <button
                    key={skill.name}
                    type="button"
                    aria-pressed={isSelected}
                    aria-controls={isSelected ? 'skill-detail-panel' : undefined}
                    onClick={() => toggleSkill(skill)}
                    className={`relative bg-[#f5f5f7] border p-4 sm:p-5 flex flex-col items-center justify-center text-center cursor-pointer transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] focus-visible:ring-offset-2 focus-visible:ring-offset-[#d7d7d7] ${
                      isSelected
                        ? 'border-[#111111] ring-2 ring-[#111111]'
                        : 'border-[#c4c4c8] hover:border-[#111111]'
                    }`}
                  >
                    <div className="w-11 h-11 flex items-center justify-center mb-3 transition-transform duration-200 group-hover:scale-105">
                      <TechIcon type={skill.iconType} size={38} />
                    </div>

                    <div className="font-heading font-bold text-xs tracking-[0.1em] uppercase text-[#111111] break-words">
                      {skill.name}
                    </div>

                    <span className="mt-2 text-[10px] font-mono uppercase tracking-wider text-[#1e40af] bg-blue-50 px-2 py-0.5 border border-blue-200 leading-tight max-w-full break-words">
                      {skill.proficiencyLevel}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Selected Skill Detail Box */}
          <div aria-live="polite">
            {selectedSkill && (
              <div
                id="skill-detail-panel"
                className="bg-[#111111] text-white p-5 sm:p-6 border-2 border-[#111111]"
              >
                <div className="flex items-start justify-between gap-4 border-b border-zinc-800 pb-3 mb-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="p-1.5 bg-white shrink-0">
                      <TechIcon type={selectedSkill.iconType} size={24} />
                    </div>
                    <div className="min-w-0">
                      <h4 className="font-heading font-extrabold text-sm sm:text-base tracking-widest uppercase text-white break-words">
                        {selectedSkill.name}
                      </h4>
                      <span className="text-xs font-mono text-zinc-400">
                        Level: {selectedSkill.proficiencyLevel}
                      </span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedSkill(null)}
                    className="inline-flex items-center gap-1 text-xs font-mono text-zinc-300 hover:text-white uppercase tracking-wider px-2 py-1 border border-zinc-700 hover:border-white cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    aria-label={`Close ${selectedSkill.name} details`}
                  >
                    <X className="w-3.5 h-3.5" aria-hidden="true" />
                    <span className="hidden sm:inline">Close</span>
                  </button>
                </div>
                <p className="text-sm text-zinc-300 leading-relaxed font-normal break-words">
                  {selectedSkill.description}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
