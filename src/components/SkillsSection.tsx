import React, { useState } from 'react';
import { SectionHeader } from './SectionHeader';
import { TechIcon } from './TechIcon';
import { SKILLS_DATA } from '../data/portfolioData';
import { SkillItem } from '../types';
import { Info, Check } from 'lucide-react';

export const SkillsSection: React.FC = () => {
  const [selectedSkill, setSelectedSkill] = useState<SkillItem | null>(null);

  const usingNowSkills = SKILLS_DATA.filter((s) => s.category === 'now');
  const learningSkills = SKILLS_DATA.filter((s) => s.category === 'learning');

  return (
    <section id="skills" className="py-24 sm:py-32 bg-[#d7d7d7] border-b border-[#c8c8cc]">
      <div className="max-w-7xl mx-auto px-6 sm:px-12">
        
        {/* Boxed Heading (Screenshot 3) */}
        <SectionHeader
          title="SKILLS"
          subtitle="Core programming languages, machine learning frameworks, data manipulation libraries, and engineering tools in active use."
          showDivider={false}
        />

        <div className="max-w-5xl mx-auto mt-12 space-y-16">
          
          {/* SECTION 1: USING NOW */}
          <div>
            <div className="flex items-center gap-4 mb-8">
              <h3 className="font-heading font-extrabold text-sm sm:text-base tracking-[0.24em] uppercase text-[#111111] whitespace-nowrap">
                USING NOW:
              </h3>
              <div className="flex-1 h-[1.5px] bg-[#111111]/20" />
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-5">
              {usingNowSkills.map((skill) => (
                <div
                  key={skill.name}
                  onClick={() => setSelectedSkill(selectedSkill?.name === skill.name ? null : skill)}
                  className={`relative bg-[#f5f5f7] border p-6 flex flex-col items-center justify-center text-center cursor-pointer transition-all duration-200 hover:-translate-y-1 hover:shadow-md group ${
                    selectedSkill?.name === skill.name
                      ? 'border-[#111111] ring-2 ring-[#111111]'
                      : 'border-[#c4c4c8] hover:border-[#111111]'
                  }`}
                >
                  {/* Skill Icon */}
                  <div className="w-12 h-12 flex items-center justify-center mb-4 transition-transform duration-200 group-hover:scale-110">
                    <TechIcon type={skill.iconType} size={42} />
                  </div>

                  {/* Skill Name (Screenshot 3 style) */}
                  <div className="font-heading font-bold text-xs sm:text-sm tracking-[0.14em] uppercase text-[#111111]">
                    {skill.name}
                  </div>

                  {/* Proficiency Tag */}
                  <span className="mt-2 text-[10px] font-mono uppercase tracking-wider text-[#66666e] bg-black/5 px-2 py-0.5 rounded">
                    {skill.proficiencyLevel}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* SECTION 2: LEARNING / SPECIALIZING */}
          <div>
            <div className="flex items-center gap-4 mb-8">
              <h3 className="font-heading font-extrabold text-sm sm:text-base tracking-[0.24em] uppercase text-[#111111] whitespace-nowrap">
                LEARNING & SPECIALIZING:
              </h3>
              <div className="flex-1 h-[1.5px] bg-[#111111]/20" />
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-5">
              {learningSkills.map((skill) => (
                <div
                  key={skill.name}
                  onClick={() => setSelectedSkill(selectedSkill?.name === skill.name ? null : skill)}
                  className={`relative bg-[#f5f5f7] border p-6 flex flex-col items-center justify-center text-center cursor-pointer transition-all duration-200 hover:-translate-y-1 hover:shadow-md group ${
                    selectedSkill?.name === skill.name
                      ? 'border-[#111111] ring-2 ring-[#111111]'
                      : 'border-[#c4c4c8] hover:border-[#111111]'
                  }`}
                >
                  <div className="w-12 h-12 flex items-center justify-center mb-4 transition-transform duration-200 group-hover:scale-110">
                    <TechIcon type={skill.iconType} size={42} />
                  </div>

                  <div className="font-heading font-bold text-xs sm:text-sm tracking-[0.14em] uppercase text-[#111111]">
                    {skill.name}
                  </div>

                  <span className="mt-2 text-[10px] font-mono uppercase tracking-wider text-[#2563eb] bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
                    {skill.proficiencyLevel}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Selected Skill Detail Box */}
          {selectedSkill && (
            <div className="bg-[#111111] text-white p-6 border-2 border-[#111111] animate-in fade-in slide-in-from-top-2 duration-200">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-zinc-800 pb-3 mb-3">
                <div className="flex items-center gap-3">
                  <div className="p-1.5 bg-white rounded">
                    <TechIcon type={selectedSkill.iconType} size={24} />
                  </div>
                  <div>
                    <h4 className="font-heading font-extrabold text-base tracking-widest uppercase text-white">
                      {selectedSkill.name}
                    </h4>
                    <span className="text-xs font-mono text-zinc-400">
                      Level: {selectedSkill.proficiencyLevel}
                    </span>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedSkill(null)}
                  className="text-xs font-mono text-zinc-400 hover:text-white uppercase tracking-wider"
                >
                  [ Close ]
                </button>
              </div>
              <p className="text-sm text-zinc-300 leading-relaxed font-normal">
                {selectedSkill.description}
              </p>
            </div>
          )}

        </div>

      </div>
    </section>
  );
};
