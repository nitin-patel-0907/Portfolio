import React from 'react';
import { X, Printer } from 'lucide-react';
import {
  PERSONAL_INFO,
  PROJECTS_DATA,
  CERTIFICATIONS_DATA,
  PORTFOLIO_URL,
} from '../data/portfolioData';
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
        <div className="sticky top-0 z-20 bg-[#0f0f11] text-white px-5 py-4 flex items-center justify-between gap-3 border-b-2 border-[#111111] print:hidden">
          <div className="flex items-center gap-2 min-w-0">
            <span className="font-heading font-bold text-xs sm:text-sm tracking-wider uppercase text-white truncate">
              {PERSONAL_INFO.name} — Curriculum Vitae
            </span>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-heading font-bold uppercase tracking-wider bg-white text-black hover:bg-zinc-200 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <Printer className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Print / Save PDF</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 text-zinc-300 hover:text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              aria-label="Close resume"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Resume Document */}
        <article className="resume-print-content p-6 sm:p-10 space-y-6 bg-white font-sans text-[#111111] print:p-0 print:space-y-4">
          {/* Header */}
          <header className="border-b-2 border-[#111111] pb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-3 print:flex-row print:items-end print:pb-3">
            <div>
              <h1
                id="resume-modal-title"
                className="font-heading font-black text-3xl sm:text-4xl uppercase tracking-tight text-[#111111] print:text-3xl"
              >
                {PERSONAL_INFO.name}
              </h1>
              <p className="font-heading text-xs sm:text-sm font-bold uppercase tracking-widest text-[#44444c] mt-1">
                {PERSONAL_INFO.role}
              </p>
            </div>

            <div className="text-[11px] font-mono text-[#333338] space-y-0.5 sm:text-right print:text-right">
              <div>Email: {PERSONAL_INFO.email}</div>
              <div>Portfolio: {PORTFOLIO_URL.replace('https://', '').replace(/\/$/, '')}</div>
              <div>GitHub: {PERSONAL_INFO.github.replace('https://', '')}</div>
              <div>LinkedIn: {PERSONAL_INFO.linkedin.replace('https://www.', '').replace('https://', '')}</div>
            </div>
          </header>

          {/* Profile Summary */}
          <section className="print-avoid-break">
            <h2 className="font-heading font-black text-xs uppercase tracking-[0.2em] text-[#111111] border-b border-[#111111] pb-1 mb-2">
              01. Profile Summary
            </h2>
            <p className="text-xs sm:text-sm text-[#333338] leading-relaxed print:text-[10.5pt] print:leading-snug">
              {PERSONAL_INFO.bio}
            </p>
          </section>

          {/* Education */}
          <section className="print-avoid-break">
            <h2 className="font-heading font-black text-xs uppercase tracking-[0.2em] text-[#111111] border-b border-[#111111] pb-1 mb-2">
              02. Education
            </h2>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-xs sm:text-sm print:flex-row">
              <strong className="font-heading font-bold text-[#111111]">
                Artificial Intelligence &amp; Machine Learning Student
              </strong>
              <span className="font-mono text-xs text-[#55555c]">Ongoing</span>
            </div>
            <p className="text-xs text-[#44444c] mt-1 leading-relaxed print:text-[9.5pt]">
              Relevant Areas of Study: Machine Learning Fundamentals, Data Structures &amp; Algorithms, Database Management Systems (SQL), Python Programming, and Web Application Development.
            </p>
          </section>

          {/* Technical Skills */}
          <section className="print-avoid-break">
            <h2 className="font-heading font-black text-xs uppercase tracking-[0.2em] text-[#111111] border-b border-[#111111] pb-1 mb-2">
              03. Technical Skills
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs print:grid-cols-2 print:gap-2 print:text-[9.5pt]">
              <div>
                <span className="font-bold text-[#111111]">Programming &amp; Web:</span> Python, SQL, JavaScript, TypeScript, React, Vite, HTML5, CSS3, Tailwind CSS.
              </div>
              <div>
                <span className="font-bold text-[#111111]">Backend &amp; Cloud:</span> Express, Firebase Authentication, Cloud Firestore, Google Gemini API, Azure Cloud (AZ-900).
              </div>
              <div>
                <span className="font-bold text-[#111111]">Data &amp; ML Foundations:</span> Pandas, NumPy, Scikit-learn, Exploratory Data Analysis (EDA).
              </div>
              <div>
                <span className="font-bold text-[#111111]">Tools &amp; Exploring:</span> Git, GitHub; currently learning PyTorch, Deep Learning, FastAPI, and MLOps basics.
              </div>
            </div>
          </section>

          {/* Featured Projects */}
          <section>
            <h2 className="font-heading font-black text-xs uppercase tracking-[0.2em] text-[#111111] border-b border-[#111111] pb-1 mb-3">
              04. Featured Projects
            </h2>
            <div className="space-y-4 print:space-y-3">
              {PROJECTS_DATA.map((proj) => (
                <div
                  key={proj.id}
                  className="print-avoid-break border-l-2 border-[#111111] pl-3.5 py-0.5 space-y-1.5"
                >
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 print:flex-row">
                    <h3 className="font-heading font-bold text-sm text-[#111111]">
                      {proj.title}{' '}
                      <span className="font-mono text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 bg-[#e8e8eb] border border-[#c4c4c8] text-[#111111] ml-1">
                        {proj.ownership === 'SOLO PROJECT' ? 'Individual / Solo Project' : 'Team Project'}
                      </span>
                    </h3>
                    <span className="font-mono text-[10px] text-[#55555c] shrink-0">
                      Project {proj.number}
                    </span>
                  </div>

                  <p className="text-xs text-[#333338] leading-relaxed print:text-[9.5pt] print:leading-snug">
                    {proj.description}
                  </p>

                  <div className="text-[11px] font-mono text-[#222226] print:text-[8.5pt]">
                    <strong>Technologies:</strong> {proj.techStack.join(', ')}
                  </div>

                  <div className="flex flex-wrap gap-x-4 gap-y-1 text-[10.5px] font-mono text-[#44444c] print:text-[8pt]">
                    <span>
                      <strong>GitHub:</strong>{' '}
                      <a
                        href={proj.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline hover:text-[#111111]"
                      >
                        {proj.githubUrl.replace('https://', '')}
                      </a>
                    </span>
                    <span>
                      <strong>Demo:</strong>{' '}
                      <a
                        href={proj.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline hover:text-[#111111]"
                      >
                        {proj.liveUrl.replace('https://', '').replace(/\/$/, '')}
                      </a>
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Certifications */}
          <section>
            <h2 className="font-heading font-black text-xs uppercase tracking-[0.2em] text-[#111111] border-b border-[#111111] pb-1 mb-3">
              05. Verified Certifications
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs print:grid-cols-2 print:gap-2">
              {CERTIFICATIONS_DATA.map((cert) => (
                <div
                  key={cert.id}
                  className="print-avoid-break border-l-2 border-[#111111] pl-3 py-0.5"
                >
                  <div className="font-bold text-[#111111] leading-snug print:text-[9.5pt]">
                    {cert.title}
                  </div>
                  <div className="text-[10.5px] text-[#44444c] font-mono print:text-[8pt]">
                    {cert.issuer} • {cert.date}
                  </div>
                  <div className="text-[10px] text-[#55555c] font-mono break-all print:text-[7.5pt]">
                    ID: {cert.credentialId}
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
            className="px-6 py-2.5 font-heading text-xs font-bold uppercase tracking-wider border-2 border-[#111111] hover:bg-black/5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]"
          >
            Close
          </button>
          <button
            type="button"
            onClick={handlePrint}
            className="px-6 py-2.5 font-heading text-xs font-bold uppercase tracking-wider bg-[#111111] text-white hover:bg-black/85 flex items-center justify-center gap-2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]"
          >
            <Printer className="w-4 h-4" aria-hidden="true" />
            <span>Print / Save as PDF</span>
          </button>
        </div>
      </div>
    </div>
  );
};
