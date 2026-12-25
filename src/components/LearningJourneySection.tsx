import React, { useState } from 'react';
import { SectionHeader } from './SectionHeader';
import { MILESTONES_DATA } from '../data/journey';
import { UI_COPY } from '../data/profile';
import { Milestone } from '../types';

export const LearningJourneySection: React.FC = () => {
  const [selectedMilestone, setSelectedMilestone] = useState<Milestone | null>(
    MILESTONES_DATA[3] ?? MILESTONES_DATA[0] ?? null
  );

  return (
    <section id="journey" className="py-20 sm:py-28 border-b border-[#c8c8cc]">
      <div className="max-w-7xl mx-auto px-6 sm:px-12">
        <SectionHeader
          title={UI_COPY.journey.title}
          subtitle={UI_COPY.journey.subtitle}
          showDivider={true}
        />

        {/* Desktop Horizontal Timeline Track */}
        <div className="hidden lg:block relative mt-14 mb-16">
          <div
            className="absolute top-6 left-[10%] right-[10%] h-[3px] bg-[#111111] z-0"
            aria-hidden="true"
          />

          <div className="grid grid-cols-5 gap-4 relative z-10">
            {MILESTONES_DATA.map((milestone) => {
              const isSelected = selectedMilestone?.step === milestone.step;
              return (
                <button
                  key={milestone.step}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setSelectedMilestone(milestone)}
                  className="flex flex-col items-center cursor-pointer group text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] focus-visible:ring-offset-4 focus-visible:ring-offset-[#dcdcdc]"
                >
                  <div
                    className={`w-12 h-12 rounded-full border-2 flex items-center justify-center font-heading font-black text-sm mb-4 transition-all duration-200 ${
                      isSelected
                        ? 'bg-[#111111] text-white border-[#111111] scale-105 shadow-md ring-4 ring-black/10'
                        : milestone.isFuture
                          ? 'bg-[#e5e5e5] text-[#3f3f46] border-dashed border-[#111111] group-hover:bg-[#111111] group-hover:text-white'
                          : 'bg-[#dcdcdc] text-[#111111] border-[#111111] group-hover:bg-[#111111] group-hover:text-white'
                    }`}
                  >
                    {milestone.step}
                  </div>

                  <div
                    className={`w-full bg-[#f5f5f7] border p-4 text-center transition-all duration-200 min-h-[5.5rem] flex flex-col justify-center ${
                      isSelected
                        ? 'border-2 border-[#111111] shadow-md'
                        : 'border-[#c4c4c8] group-hover:border-[#111111]'
                    }`}
                  >
                    <span className="text-xs font-mono uppercase tracking-wider text-[#4a4a52] block mb-1">
                      {milestone.period}
                    </span>
                    <h3 className="font-heading font-bold text-xs tracking-wider uppercase text-[#111111] leading-tight">
                      {milestone.title}
                    </h3>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Mobile / Tablet Vertical Timeline */}
        <div className="lg:hidden space-y-3.5 my-10">
          {MILESTONES_DATA.map((milestone) => {
            const isSelected = selectedMilestone?.step === milestone.step;
            return (
              <button
                key={milestone.step}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setSelectedMilestone(milestone)}
                className={`w-full text-left bg-[#f5f5f7] border p-4 sm:p-5 min-h-[44px] cursor-pointer transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] ${
                  isSelected
                    ? 'border-2 border-[#111111] shadow-md'
                    : 'border-[#c4c4c8] hover:border-[#111111]'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="w-8 h-8 rounded-full bg-[#111111] text-white flex items-center justify-center font-heading font-bold text-xs shrink-0">
                      {milestone.step}
                    </span>
                    <h3 className="font-heading font-extrabold text-sm uppercase tracking-wider text-[#111111]">
                      {milestone.title}
                    </h3>
                  </div>
                  <span className="text-xs font-mono text-[#4a4a52] shrink-0">
                    {milestone.period}
                  </span>
                </div>
                <p className="text-sm text-[#3f3f46] leading-relaxed">{milestone.description}</p>
              </button>
            );
          })}
        </div>

        {/* Milestone Detail Inspector */}
        <div aria-live="polite">
          {selectedMilestone && (
            <div className="max-w-4xl mx-auto bg-[#f5f5f7] border-2 border-[#111111] p-6 sm:p-8 lg:p-10 shadow-[6px_6px_0px_#111111]">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b-2 border-[#111111] pb-4 mb-5">
                <div className="flex flex-wrap items-baseline gap-2.5">
                  <span className="font-heading font-black text-xl sm:text-2xl text-[#111111]">
                    STEP {selectedMilestone.step} //
                  </span>
                  <h3 className="font-heading font-extrabold text-lg sm:text-2xl text-[#111111] tracking-tight uppercase">
                    {selectedMilestone.title}
                  </h3>
                </div>
                <span className="font-mono text-xs font-bold px-3 py-1 bg-[#111111] text-white self-start sm:self-auto shrink-0">
                  {selectedMilestone.period}
                </span>
              </div>

              <p className="text-sm sm:text-base text-[#27272a] leading-relaxed mb-6">
                {selectedMilestone.description}
              </p>

              <div>
                <div className="font-heading text-xs font-bold uppercase tracking-widest text-[#111111] mb-3">
                  {UI_COPY.journey.highlightsHeading}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {selectedMilestone.highlights.map((h, idx) => (
                    <div
                      key={h}
                      className="p-3.5 bg-white border border-[#c4c4c8] text-sm text-[#222226] font-medium flex items-start gap-2"
                    >
                      <span className="font-mono text-[#111111] font-bold shrink-0">
                        0{idx + 1}.
                      </span>
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
