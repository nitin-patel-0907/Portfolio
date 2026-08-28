import React from 'react';
import { X, Printer, Download, Mail, Github, Linkedin, ExternalLink, Sparkles } from 'lucide-react';
import { PERSONAL_INFO, PROJECTS_DATA, CERTIFICATIONS_DATA } from '../data/portfolioData';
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
      className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4 sm:p-6 backdrop-blur-sm overflow-y-auto animate-in fade-in duration-200"
    >
      <div
        ref={modalRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="resume-modal-title"
        tabIndex={-1}
        onClick={(e) => e.stopPropagation()}
        className="bg-[#ffffff] border-2 border-[#111111] max-w-4xl w-full max-h-[92vh] overflow-y-auto relative shadow-2xl my-auto text-[#111111] outline-none"
      >
        
        {/* Modal Controls Bar */}
        <div className="sticky top-0 z-20 bg-[#0f0f11] text-white p-4 flex items-center justify-between border-b-2 border-[#111111] print:hidden">
          <div className="flex items-center gap-2">
            <span className="font-heading font-bold text-sm tracking-wider uppercase text-white">
              Nitin Patel — Curriculum Vitae
            </span>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-heading font-bold uppercase tracking-wider bg-white text-black hover:bg-zinc-200 transition-colors cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / Save PDF</span>
            </button>
            <button
              onClick={onClose}
              className="p-1.5 text-zinc-400 hover:text-white transition-colors cursor-pointer"
              aria-label="Close resume"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Resume Document */}
        <div className="p-8 sm:p-12 space-y-8 bg-white font-sans text-[#111111]">
          
          {/* Header */}
          <div className="border-b-2 border-[#111111] pb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h1 id="resume-modal-title" className="font-heading font-black text-3xl sm:text-4xl uppercase tracking-tight text-[#111111]">
                {PERSONAL_INFO.name}
              </h1>
              <p className="font-heading text-sm sm:text-base font-bold uppercase tracking-widest text-[#55555c] mt-1">
                Artificial Intelligence & Machine Learning Student
              </p>
            </div>

            <div className="text-xs font-mono text-[#44444c] space-y-1 sm:text-right">
              <div>Email: {PERSONAL_INFO.email}</div>
              <div>GitHub: {PERSONAL_INFO.github.replace('https://', '')}</div>
              <div>LinkedIn: {PERSONAL_INFO.linkedin.replace('https://www.', '').replace('https://', '')}</div>
              <div>Seeking: AI/ML & Software Engineering Internships (2026)</div>
            </div>
          </div>

          {/* Professional Summary */}
          <div>
            <h2 className="font-heading font-black text-xs uppercase tracking-[0.2em] text-[#111111] border-b border-[#111111] pb-1 mb-3">
              01. PROFILE SUMMARY
            </h2>
            <p className="text-xs sm:text-sm text-[#333338] leading-relaxed">
              Analytical and driven Artificial Intelligence and Machine Learning student with a solid foundation in Python, Scikit-learn, SQL, data structures, and predictive pipeline engineering. Experienced in designing end-to-end classification models, regression estimators, and integrating intelligent APIs into web applications.
            </p>
          </div>

          {/* Education */}
          <div>
            <h2 className="font-heading font-black text-xs uppercase tracking-[0.2em] text-[#111111] border-b border-[#111111] pb-1 mb-3">
              02. EDUCATION
            </h2>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between text-xs sm:text-sm">
              <div>
                <strong className="font-heading font-bold text-[#111111] block sm:inline">
                  Bachelor of Technology in Artificial Intelligence & Machine Learning
                </strong>
              </div>
              <span className="font-mono text-xs text-[#55555c]">Expected 2026</span>
            </div>
            <p className="text-xs text-[#55555c] mt-1">
              Relevant Coursework: Machine Learning, Statistical Inference, Data Structures & Algorithms, Database Management Systems (DBMS), Object-Oriented Programming (Python/Java), Linear Algebra & Calculus.
            </p>
          </div>

          {/* Technical Skills */}
          <div>
            <h2 className="font-heading font-black text-xs uppercase tracking-[0.2em] text-[#111111] border-b border-[#111111] pb-1 mb-3">
              03. TECHNICAL PROFICIENCIES
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div>
                <span className="font-bold text-[#111111]">Programming & Tools:</span> Python, SQL, JavaScript, HTML5/CSS3, Git, GitHub, VS Code, Linux CLI.
              </div>
              <div>
                <span className="font-bold text-[#111111]">ML & Data Science:</span> Scikit-Learn, Pandas, NumPy, Matplotlib, Seaborn, Feature Engineering, SMOTE, Hyperparameter Tuning.
              </div>
              <div>
                <span className="font-bold text-[#111111]">Frameworks & Web:</span> FastAPI, Express, React, RESTful APIs, Streamlit.
              </div>
              <div>
                <span className="font-bold text-[#111111]">Specializing In:</span> PyTorch, Deep Learning Architectures, Model Evaluation & MLOps Pipelines.
              </div>
            </div>
          </div>

          {/* Featured Projects */}
          <div>
            <h2 className="font-heading font-black text-xs uppercase tracking-[0.2em] text-[#111111] border-b border-[#111111] pb-1 mb-4">
              04. MACHINE LEARNING & SOFTWARE PROJECTS
            </h2>
            <div className="space-y-4">
              {PROJECTS_DATA.map((proj) => (
                <div key={proj.id} className="text-xs space-y-1">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between font-heading font-bold text-xs sm:text-sm text-[#111111]">
                    <span>{proj.title} <span className="font-mono text-[11px] font-normal text-blue-700">({proj.techStack.join(', ')})</span></span>
                    <span className="font-mono text-xs text-[#55555c]">Project {proj.number}</span>
                  </div>
                  <p className="text-xs text-[#44444c] leading-relaxed">
                    {proj.description}
                  </p>
                  <div className="text-[11px] font-mono text-[#222226] bg-[#f5f5f7] p-2 border border-black/5">
                    <strong>Key Impact & Metrics:</strong> {proj.metrics.map(m => `${m.label}: ${m.value}`).join(' | ')}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div>
            <h2 className="font-heading font-black text-xs uppercase tracking-[0.2em] text-[#111111] border-b border-[#111111] pb-1 mb-3">
              05. VERIFIED CERTIFICATIONS
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              {CERTIFICATIONS_DATA.map((cert) => (
                <div key={cert.id} className="border-l-2 border-[#111111] pl-3 py-1">
                  <div className="font-bold text-[#111111]">{cert.title}</div>
                  <div className="text-[11px] text-[#55555c] font-mono">
                    {cert.issuer} • {cert.date} • ID: {cert.credentialId}
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Footer Actions */}
        <div className="p-6 bg-[#f5f5f7] border-t-2 border-[#111111] flex justify-end gap-3 print:hidden">
          <button
            onClick={onClose}
            className="px-6 py-2.5 font-heading text-xs font-bold uppercase tracking-wider border-2 border-[#111111] hover:bg-black/5"
          >
            Close
          </button>
          <button
            onClick={handlePrint}
            className="px-6 py-2.5 font-heading text-xs font-bold uppercase tracking-wider bg-[#111111] text-white hover:bg-black/80 flex items-center gap-2"
          >
            <Printer className="w-4 h-4" />
            <span>Print Resume</span>
          </button>
        </div>

      </div>
    </div>
  );
};
