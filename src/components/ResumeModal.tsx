import React from 'react';
import { X, Printer } from 'lucide-react';
import {
  EDUCATION_DATA,
  EXPERIENCE_DATA,
  PERSONAL_INFO,
  PORTFOLIO_URL,
  UI_COPY,
} from '../data/profile';
import { PROJECTS_DATA } from '../data/projects';
import { CERTIFICATIONS_DATA } from '../data/certifications';
import { useAccessibleModal } from '../hooks/useAccessibleModal';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  const { modalRef } = useAccessibleModal({ isOpen, onClose });

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  let sectionIndex = 0;
  const nextSectionLabel = (heading: string) =>
    `${String(++sectionIndex).padStart(2, '0')}. ${heading}`;

  return (
    <div
      onClick={onClose}
      className="resume-print-backdrop fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-3 sm:p-6 backdrop-blur-sm overflow-y-auto print:static print:inset-auto print:bg-white print:p-0 print:block print:overflow-visible print:backdrop-blur-none"
    >
      <div
        ref={modalRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="resume-modal-title"
        tabIndex={-1}
        onClick={(e) => e.stopPropagation()}
        className="resume-print-dialog bg-[#ffffff] border-2 border-[#111111] max-w-4xl w-full max-h-[92vh] overflow-y-auto relative shadow-2xl my-auto text-[#111111] outline-none print:border-0 print:shadow-none print:max-w-none print:max-h-none print:overflow-visible print:m-0"
      >
        {/* Modal Controls Bar */}
        <div className="sticky top-0 z-20 bg-[#0f0f11] text-white px-5 py-3 flex items-center justify-between gap-3 border-b-2 border-[#111111] print:hidden">
          <span className="font-heading font-bold text-xs sm:text-sm tracking-wider uppercase text-white truncate">
            {PERSONAL_INFO.name} — {UI_COPY.resume.modalTitleSuffix}
          </span>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 min-h-[44px] px-3.5 py-2 text-xs font-heading font-bold uppercase tracking-wider bg-white text-black hover:bg-zinc-200 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <Printer className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{UI_COPY.resume.printButton}</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="min-w-[44px] min-h-[44px] flex items-center justify-center text-zinc-200 hover:text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              aria-label={UI_COPY.resume.closeButton}
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Single-Page A4 Printable Resume Document */}
        <article className="resume-print-content p-6 sm:p-9 space-y-5 bg-white font-sans text-[#111111] print:p-0 print:space-y-3">
          {/* Header */}
          <header className="border-b-2 border-[#111111] pb-3 flex flex-col sm:flex-row sm:items-end justify-between gap-2 print:flex-row print:items-end print:pb-2.5">
            <div>
              <h1
                id="resume-modal-title"
                className="font-heading font-black text-3xl sm:text-4xl uppercase tracking-tight text-[#111111] print:text-[22pt] print:leading-tight"
              >
                {PERSONAL_INFO.name}
              </h1>
              <p className="font-heading text-xs sm:text-sm font-bold uppercase tracking-widest text-[#3f3f46] mt-0.5 print:text-[9pt]">
                {PERSONAL_INFO.role}
              </p>
            </div>

            <div className="text-xs font-mono text-[#27272a] space-y-0.5 sm:text-right print:text-right print:text-[8pt] print:leading-tight">
              <div>{PERSONAL_INFO.email}</div>
              <div>{PORTFOLIO_URL.replace('https://', '').replace(/\/$/, '')}</div>
              <div>{PERSONAL_INFO.github.replace('https://', '')}</div>
              <div>
                {PERSONAL_INFO.linkedin.replace('https://www.', '').replace('https://', '')}
              </div>
            </div>
          </header>

          {/* Profile Summary */}
          <section className="print-avoid-break">
            <h2 className="font-heading font-black text-xs uppercase tracking-[0.18em] text-[#111111] border-b border-[#111111] pb-1 mb-1.5 print:text-[9pt]">
              {nextSectionLabel(UI_COPY.resume.summaryHeading)}
            </h2>
            <p className="text-xs sm:text-sm text-[#27272a] leading-relaxed print:text-[9.2pt] print:leading-snug">
              {PERSONAL_INFO.bio}
            </p>
          </section>

          {/* Technical Skills */}
          <section className="print-avoid-break">
            <h2 className="font-heading font-black text-xs uppercase tracking-[0.18em] text-[#111111] border-b border-[#111111] pb-1 mb-1.5 print:text-[9pt]">
              {nextSectionLabel(UI_COPY.resume.skillsHeading)}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs print:grid-cols-2 print:gap-1.5 print:text-[8.8pt]">
              {UI_COPY.resume.skillsGroups.map((group) => (
                <div key={group.label}>
                  <span className="font-bold text-[#111111]">{group.label}:</span> {group.items}.
                </div>
              ))}
            </div>
          </section>

          {/* Featured Projects (Action + Tech + Result bullets) */}
          <section>
            <h2 className="font-heading font-black text-xs uppercase tracking-[0.18em] text-[#111111] border-b border-[#111111] pb-1 mb-2 print:text-[9pt]">
              {nextSectionLabel(UI_COPY.resume.projectsHeading)}
            </h2>
            <div className="space-y-3.5 print:space-y-2.5">
              {PROJECTS_DATA.map((proj) => (
                <div
                  key={proj.id}
                  className="print-avoid-break border-l-2 border-[#111111] pl-3 space-y-1"
                >
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 print:flex-row">
                    <h3 className="font-heading font-bold text-sm text-[#111111] print:text-[10pt]">
                      {proj.title}{' '}
                      <span className="font-mono text-xs font-semibold px-1.5 py-0.5 bg-[#e8e8eb] border border-[#c4c4c8] text-[#111111] ml-1 print:text-[7.5pt]">
                        {proj.ownership === 'SOLO PROJECT' ? 'Solo' : 'Team'}
                      </span>
                    </h3>
                    <span className="font-mono text-xs text-[#3f3f46] shrink-0 print:text-[8pt]">
                      {proj.techStack.join(', ')}
                    </span>
                  </div>

                  <ul className="list-disc pl-4 space-y-0.5 text-xs text-[#27272a] leading-snug print:text-[8.8pt] print:leading-tight">
                    {proj.resumeBullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-x-4 gap-y-0.5 text-xs font-mono text-[#3f3f46] print:text-[7.5pt]">
                    <a
                      href={proj.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline hover:text-[#111111]"
                    >
                      {proj.githubUrl.replace('https://', '')}
                    </a>
                    <a
                      href={proj.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline hover:text-[#111111]"
                    >
                      {proj.liveUrl.replace('https://', '').replace(/\/$/, '')}
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Education (rendered when supplied) */}
          {EDUCATION_DATA.length > 0 && (
            <section className="print-avoid-break">
              <h2 className="font-heading font-black text-xs uppercase tracking-[0.18em] text-[#111111] border-b border-[#111111] pb-1 mb-2 print:text-[9pt]">
                {nextSectionLabel(UI_COPY.resume.educationHeading)}
              </h2>
              <div className="space-y-2 text-xs print:text-[8.8pt]">
                {EDUCATION_DATA.map((edu) => (
                  <div
                    key={`${edu.degree}-${edu.institute}`}
                    className="border-l-2 border-[#111111] pl-3"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 print:flex-row">
                      <span className="font-bold text-[#111111]">{edu.degree}</span>
                      <span className="font-mono text-[#3f3f46] shrink-0 print:text-[8pt]">
                        {edu.startYear} – {edu.graduationYear}
                      </span>
                    </div>
                    <div className="text-[#27272a]">
                      {edu.institute}
                      {edu.cgpa ? ` · CGPA: ${edu.cgpa}` : ''}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Experience (rendered when supplied) */}
          {EXPERIENCE_DATA.length > 0 && (
            <section className="print-avoid-break">
              <h2 className="font-heading font-black text-xs uppercase tracking-[0.18em] text-[#111111] border-b border-[#111111] pb-1 mb-2 print:text-[9pt]">
                {nextSectionLabel(UI_COPY.resume.experienceHeading)}
              </h2>
              <div className="space-y-2 text-xs print:text-[8.8pt]">
                {EXPERIENCE_DATA.map((exp) => (
                  <div
                    key={`${exp.employer}-${exp.title}`}
                    className="border-l-2 border-[#111111] pl-3"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 print:flex-row">
                      <span className="font-bold text-[#111111]">
                        {exp.title} — {exp.employer}
                      </span>
                      <span className="font-mono text-[#3f3f46] shrink-0 print:text-[8pt]">
                        {exp.dates}
                      </span>
                    </div>
                    <p className="text-[#27272a] leading-snug">{exp.work}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Credentials */}
          <section>
            <h2 className="font-heading font-black text-xs uppercase tracking-[0.18em] text-[#111111] border-b border-[#111111] pb-1 mb-2 print:text-[9pt]">
              {nextSectionLabel(UI_COPY.resume.certificationsHeading)}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs print:grid-cols-2 print:gap-1.5 print:text-[8.3pt]">
              {CERTIFICATIONS_DATA.map((cert) => (
                <div
                  key={cert.id}
                  className="print-avoid-break border-l-2 border-[#111111] pl-2.5 py-0.5"
                >
                  <div className="font-bold text-[#111111] leading-snug">{cert.title}</div>
                  <div className="text-xs text-[#3f3f46] font-mono print:text-[7.5pt]">
                    {cert.type} · {cert.issuer} · {cert.date}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </article>

        {/* Footer Actions */}
        <div className="p-5 bg-[#f5f5f7] border-t-2 border-[#111111] flex flex-col sm:flex-row justify-end gap-2.5 print:hidden">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] px-6 py-2.5 font-heading text-xs font-bold uppercase tracking-wider border-2 border-[#111111] hover:bg-black/5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]"
          >
            {UI_COPY.resume.closeButton}
          </button>
          <button
            type="button"
            onClick={handlePrint}
            className="min-h-[44px] px-6 py-2.5 font-heading text-xs font-bold uppercase tracking-wider bg-[#111111] text-white hover:bg-black/85 flex items-center justify-center gap-2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]"
          >
            <Printer className="w-4 h-4" aria-hidden="true" />
            <span>{UI_COPY.resume.printButton}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ResumeModal;
