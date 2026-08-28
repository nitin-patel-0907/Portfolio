import React from 'react';
import { Project } from '../types';
import { X, Github, ExternalLink, CheckCircle, BarChart3, Layers, Terminal, Sparkles } from 'lucide-react';
import { useAccessibleModal } from '../hooks/useAccessibleModal';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  const isOpen = Boolean(project);
  const { modalRef } = useAccessibleModal({ isOpen, onClose });

  if (!project) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4 sm:p-6 backdrop-blur-sm overflow-y-auto animate-in fade-in duration-200"
    >
      <div
        ref={modalRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        tabIndex={-1}
        onClick={(e) => e.stopPropagation()}
        className="bg-[#f5f5f7] border-2 border-[#111111] max-w-3xl w-full max-h-[90vh] overflow-y-auto relative shadow-2xl my-auto outline-none"
      >
        
        {/* Top Bar */}
        <div className="sticky top-0 z-20 bg-[#0f0f11] text-white p-5 flex items-center justify-between border-b-2 border-[#111111]">
          <div className="flex items-center gap-3">
            <span className="font-heading font-black text-xl text-white">
              PROJECT {project.number} //
            </span>
            <span className="text-xs font-mono uppercase tracking-widest text-zinc-400">
              {project.category}
            </span>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-zinc-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            aria-label="Close case study"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-6 sm:p-10 space-y-8">
          
          {/* Header */}
          <div>
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-blue-700 block mb-1">
              // {project.subCategory}
            </span>
            <h3 id="project-modal-title" className="font-heading font-extrabold text-2xl sm:text-3xl text-[#111111] tracking-tight">
              {project.title}
            </h3>
            <p className="text-sm sm:text-base text-[#44444c] leading-relaxed mt-3">
              {project.description}
            </p>
          </div>

          {/* Key Metrics Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-[#e8e8eb] p-4 border border-[#c4c4c8]">
            {project.metrics.map((m, idx) => (
              <div key={idx} className="bg-white p-3 border border-[#c4c4c8] text-center">
                <div className="text-[10px] font-mono uppercase text-[#66666e]">
                  {m.label}
                </div>
                <div className="font-heading font-extrabold text-base text-[#111111] mt-0.5">
                  {m.value}
                </div>
              </div>
            ))}
          </div>

          {/* Problem & Solution */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white p-5 border border-[#c4c4c8]">
              <h4 className="font-heading font-extrabold text-xs tracking-widest uppercase text-rose-700 mb-2 flex items-center gap-1.5">
                <span>01.</span> Problem Statement
              </h4>
              <p className="text-xs sm:text-sm text-[#44444c] leading-relaxed font-normal">
                {project.problemStatement}
              </p>
            </div>

            <div className="bg-white p-5 border border-[#c4c4c8]">
              <h4 className="font-heading font-extrabold text-xs tracking-widest uppercase text-emerald-700 mb-2 flex items-center gap-1.5">
                <span>02.</span> Machine Learning Solution
              </h4>
              <p className="text-xs sm:text-sm text-[#44444c] leading-relaxed font-normal">
                {project.solution}
              </p>
            </div>
          </div>

          {/* Engineering Pipeline & Architecture */}
          <div>
            <h4 className="font-heading font-extrabold text-sm tracking-widest uppercase text-[#111111] mb-4 flex items-center gap-2">
              <Layers className="w-4 h-4 text-[#111111]" />
              Pipeline Architecture & Workflow
            </h4>
            <div className="space-y-2.5">
              {project.architecture.map((step, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-3 p-3 bg-white border border-[#c4c4c8] text-xs sm:text-sm text-[#222226]"
                >
                  <span className="font-mono font-bold text-blue-700">0{idx + 1}.</span>
                  <span>{step}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Tech Stack */}
          <div>
            <h4 className="font-heading font-extrabold text-xs tracking-widest uppercase text-[#66666e] mb-3">
              Technologies & Libraries Deployed
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="font-mono text-xs font-semibold px-3 py-1.5 bg-[#111111] text-white"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="pt-6 border-t-2 border-[#111111] flex flex-col sm:flex-row items-center justify-between gap-4">
            <button
              onClick={onClose}
              className="w-full sm:w-auto px-6 py-3 font-heading text-xs font-bold uppercase tracking-wider border-2 border-[#111111] hover:bg-black/5 cursor-pointer"
            >
              Close Case Study
            </button>

            {project.githubUrl && project.githubUrl.trim() !== '' && (
              <div className="flex items-center gap-3 w-full sm:w-auto">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 sm:flex-none px-6 py-3 font-heading text-xs font-bold uppercase tracking-wider bg-[#111111] text-white hover:bg-black/80 flex items-center justify-center gap-2"
                >
                  <Github className="w-4 h-4" />
                  <span>View Source Code</span>
                </a>
              </div>
            )}
          </div>

        </div>

      </div>
    </div>
  );
};
