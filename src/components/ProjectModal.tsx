import React from 'react';
import { Project } from '../types';
import { X, Github, ExternalLink, Layers, CheckSquare, User, Users } from 'lucide-react';
import { useAccessibleModal } from '../hooks/useAccessibleModal';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  const isOpen = Boolean(project);
  const { modalRef } = useAccessibleModal({ isOpen, onClose });

  if (!project) return null;

  const isSolo = project.ownership === 'SOLO PROJECT';

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-3 sm:p-6 backdrop-blur-sm overflow-y-auto"
    >
      <div
        ref={modalRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        tabIndex={-1}
        onClick={(e) => e.stopPropagation()}
        className="bg-[#f5f5f7] border-2 border-[#111111] max-w-3xl w-full max-h-[90vh] overflow-y-auto relative shadow-2xl my-auto outline-none focus-visible:ring-2 focus-visible:ring-white"
      >
        {/* Top Bar */}
        <div className="sticky top-0 z-20 bg-[#0f0f11] text-white px-5 py-4 flex items-center justify-between gap-3 border-b-2 border-[#111111]">
          <div className="flex flex-wrap items-center gap-2.5 min-w-0">
            <span className="font-heading font-black text-base sm:text-lg text-white">
              PROJECT {project.number}
            </span>
            <span className="text-zinc-600 hidden sm:inline">//</span>
            <span
              className={`inline-flex items-center gap-1 font-mono text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 border ${
                isSolo
                  ? 'bg-emerald-950/90 text-emerald-300 border-emerald-500/60'
                  : 'bg-blue-950/90 text-blue-300 border-blue-500/60'
              }`}
            >
              {isSolo ? <User className="w-3 h-3" aria-hidden="true" /> : <Users className="w-3 h-3" aria-hidden="true" />}
              {project.ownership}
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 text-zinc-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            aria-label="Close project details"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-5 sm:p-8 lg:p-10 space-y-7">
          {/* Project Overview */}
          <section aria-labelledby="project-modal-title">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#44444c] block mb-1.5">
              // {project.subCategory}
            </span>
            <h3
              id="project-modal-title"
              className="font-heading font-extrabold text-2xl sm:text-3xl text-[#111111] tracking-tight"
            >
              {project.title}
            </h3>
            <h4 className="font-heading font-bold text-xs uppercase tracking-widest text-[#55555c] mt-5 mb-2">
              Project Overview
            </h4>
            <p className="text-sm sm:text-base text-[#333338] leading-relaxed">
              {project.overview}
            </p>
          </section>

          {/* Problem Statement & Approach */}
          {(project.problemStatement || project.solution) && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {project.problemStatement && (
                <div className="bg-white p-5 border border-[#c4c4c8]">
                  <h4 className="font-heading font-extrabold text-xs tracking-widest uppercase text-[#111111] mb-2">
                    Problem Statement
                  </h4>
                  <p className="text-xs sm:text-sm text-[#44444c] leading-relaxed">
                    {project.problemStatement}
                  </p>
                </div>
              )}

              {project.solution && (
                <div className="bg-white p-5 border border-[#c4c4c8]">
                  <h4 className="font-heading font-extrabold text-xs tracking-widest uppercase text-[#111111] mb-2">
                    {project.solutionHeading}
                  </h4>
                  <p className="text-xs sm:text-sm text-[#44444c] leading-relaxed">
                    {project.solution}
                  </p>
                </div>
              )}
            </div>
          )}

          {/* Key Features */}
          {project.keyFeatures.length > 0 && (
            <div>
              <h4 className="font-heading font-extrabold text-xs sm:text-sm tracking-widest uppercase text-[#111111] mb-3 flex items-center gap-2">
                <CheckSquare className="w-4 h-4 text-[#111111]" aria-hidden="true" />
                <span>Key Features</span>
              </h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {project.keyFeatures.map((feature, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 p-3 bg-white border border-[#c4c4c8] text-xs sm:text-sm text-[#222226]"
                  >
                    <span className="font-mono font-bold text-[#111111] shrink-0">
                      {String(idx + 1).padStart(2, '0')}.
                    </span>
                    <span className="leading-snug">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Technical Architecture */}
          {project.architecture && project.architecture.length > 0 && (
            <div>
              <h4 className="font-heading font-extrabold text-xs sm:text-sm tracking-widest uppercase text-[#111111] mb-3 flex items-center gap-2">
                <Layers className="w-4 h-4 text-[#111111]" aria-hidden="true" />
                <span>Technical Architecture</span>
              </h4>
              <div className="space-y-2">
                {project.architecture.map((step, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-3 p-3 bg-white border border-[#c4c4c8] text-xs sm:text-sm text-[#222226]"
                  >
                    <span className="font-mono font-bold text-[#111111] shrink-0">
                      {String(idx + 1).padStart(2, '0')}.
                    </span>
                    <span>{step}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Technology Stack */}
          <div>
            <h4 className="font-heading font-extrabold text-xs tracking-widest uppercase text-[#55555c] mb-3">
              Technology Stack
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

          {/* Role / Project Collaboration */}
          <div className="bg-white border-l-4 border-[#111111] border-y border-r border-y-[#c4c4c8] border-r-[#c4c4c8] p-5">
            <h4 className="font-heading font-extrabold text-xs tracking-widest uppercase text-[#111111] mb-1.5">
              {project.roleLabel}
            </h4>
            <p className="text-xs sm:text-sm text-[#333338] leading-relaxed">
              {project.roleDescription}
            </p>
          </div>

          {/* Repository & Live Demo Links */}
          <div className="pt-6 border-t-2 border-[#111111] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-3 font-heading text-xs font-bold uppercase tracking-wider border-2 border-[#111111] text-[#111111] hover:bg-black/5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]"
            >
              Close Details
            </button>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3 font-heading text-xs font-bold uppercase tracking-wider border-2 border-[#111111] bg-white text-[#111111] hover:bg-[#111111] hover:text-white transition-colors flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]"
              >
                <Github className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>GitHub Repository</span>
              </a>
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3 font-heading text-xs font-bold uppercase tracking-wider border-2 border-[#111111] bg-[#111111] text-white hover:bg-black/85 transition-colors flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]"
              >
                <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Live Demo</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
