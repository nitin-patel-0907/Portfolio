import React, { useState } from 'react';
import { SectionHeader } from './SectionHeader';
import { MILESTONES_DATA } from '../data/portfolioData';
import { Milestone } from '../types';
import { CheckCircle, Clock, ChevronRight, Sparkles } from 'lucide-react';

export const LearningJourneySection: React.FC = () => {
  const [selectedMilestone, setSelectedMilestone] = useState<Milestone | null>(MILESTONES_DATA[3]);

  return (
    <section id="journey" className="py-24 sm:py-32 border-b border-[#c8c8cc]">
      <div className="max-w-7xl mx-auto px-6 sm:px-12">
        
        {/* Boxed Heading */}
        <SectionHeader
          title="LEARNING JOURNEY"
          subtitle="Continuous technical roadmap from core programming discipline to advanced predictive systems and MLOps deployment."
          showDivider={true}
        />

        {/* Desktop Horizontal Timeline Track */}
        <div className="hidden lg:block relative mt-16 mb-20">
          
          {/* Connecting Line */}
          <div className="absolute top-6 left-[10%] right-[10%] h-[3px] bg-[#111111] z-0" />

          {/* 5 Milestone Nodes */}
          <div className="grid grid-cols-5 gap-4 relative z-10">
            {MILESTONES_DATA.map((milestone) => {
              const isSelected = selectedMilestone?.step === milestone.step;
              return (
                <div
                  key={milestone.step}
                  onClick={() => setSelectedMilestone(milestone)}
                  className="flex flex-col items-center cursor-pointer group"
                >
                  {/* Step Node Circle */}
                  <div
                    className={`w-12 h-12 rounded-full border-2 flex items-center justify-center font-heading font-black text-sm mb-4 transition-all duration-200 ${
                      isSelected
                        ? 'bg-[#111111] text-white border-[#111111] scale-110 shadow-md ring-4 ring-black/10'
                        : milestone.isFuture
                        ? 'bg-[#e5e5e5] text-[#77777c] border-dashed border-[#111111] hover:bg-[#111111] hover:text-white'
                        : 'bg-[#dcdcdc] text-[#111111] border-[#111111] hover:bg-[#111111] hover:text-white'
                    }`}
                  >
                    {milestone.step}
                  </div>

                  {/* Step Title Card */}
                  <div
                    className={`w-full bg-[#f5f5f7] border p-4 text-center transition-all duration-200 ${
                      isSelected
                        ? 'border-2 border-[#111111] shadow-md'
                        : 'border-[#c4c4c8] hover:border-[#111111]'
                    }`}
                  >
                    <span className="text-[10px] font-mono uppercase tracking-widest text-[#66666e] block mb-1">
                      {milestone.period}
                    </span>
                    <h4 className="font-heading font-bold text-xs tracking-wider uppercase text-[#111111] leading-tight line-clamp-2">
                      {milestone.title}
                    </h4>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Mobile Vertical Timeline */}
        <div className="lg:hidden space-y-4 my-10">
          {MILESTONES_DATA.map((milestone) => {
            const isSelected = selectedMilestone?.step === milestone.step;
            return (
              <div
                key={milestone.step}
                onClick={() => setSelectedMilestone(milestone)}
                className={`bg-[#f5f5f7] border p-5 cursor-pointer transition-all duration-200 ${
                  isSelected
                    ? 'border-2 border-[#111111] shadow-md'
                    : 'border-[#c4c4c8]'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <span className="w-8 h-8 rounded-full bg-[#111111] text-white flex items-center justify-center font-heading font-bold text-xs">
                      {milestone.step}
                    </span>
                    <h4 className="font-heading font-extrabold text-sm uppercase tracking-wider text-[#111111]">
                      {milestone.title}
                    </h4>
                  </div>
                  <span className="text-[10px] font-mono text-[#66666e]">
                    {milestone.period}
                  </span>
                </div>
                <p className="text-xs text-[#55555c] leading-relaxed">
                  {milestone.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Milestone Detail Inspector */}
        {selectedMilestone && (
          <div className="max-w-4xl mx-auto bg-[#f5f5f7] border-2 border-[#111111] p-6 sm:p-10 shadow-[6px_6px_0px_#111111] transition-all">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b-2 border-[#111111] pb-4 mb-6">
              <div className="flex items-center gap-3">
                <span className="font-heading font-black text-2xl text-[#111111]">
                  STEP {selectedMilestone.step} //
                </span>
                <h3 className="font-heading font-extrabold text-xl sm:text-2xl text-[#111111] tracking-tight uppercase">
                  {selectedMilestone.title}
                </h3>
              </div>
              <span className="font-mono text-xs font-bold px-3 py-1 bg-[#111111] text-white self-start sm:self-auto">
                {selectedMilestone.period}
              </span>
            </div>

            <p className="text-sm sm:text-base text-[#44444c] leading-relaxed mb-6 font-normal">
              {selectedMilestone.description}
            </p>

            <div>
              <div className="font-heading text-xs font-bold uppercase tracking-widest text-[#111111] mb-3">
                Milestone Accomplishments & Focus Areas:
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {selectedMilestone.highlights.map((h, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 bg-white border border-[#c4c4c8] text-xs text-[#222226] font-medium flex items-start gap-2"
                  >
                    <span className="font-mono text-blue-700 font-bold">0{idx + 1}.</span>
                    <span>{h}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
};
