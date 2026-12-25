import React from 'react';
import { Project } from '../types';
import { UI_COPY } from '../data/profile';
import { X, Github, ExternalLink, Layers, CheckSquare } from 'lucide-react';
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
            <span className="text-zinc-500 hidden sm:inline">//</span>
            <span className="font-mono text-xs uppercase tracking-wider text-zinc-300">
              {project.category}
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="min-w-[44px] min-h-[44px] flex items-center justify-center text-zinc-200 hover:text-white hover:bg-white/10 transition-colors cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            aria-label={UI_COPY.projects.modalClose}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-5 sm:p-8 lg:p-10 space-y-7">
          {/* Header */}
          <section aria-labelledby="project-modal-title">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#3f3f46] block mb-1.5">
              // {project.subCategory}
            </span>
            <h3
              id="project-modal-title"
              className="font-heading font-extrabold text-2xl sm:text-3xl text-[#111111] tracking-tight"
            >
              {project.title}
            </h3>
          </section>

          {/* Problem & Approach */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="bg-white p-5 border border-[#c4c4c8]">
              <h4 className="font-heading font-extrabold text-xs tracking-widest uppercase text-[#111111] mb-2">
                {UI_COPY.projects.problemHeading}
              </h4>
              <p className="text-sm text-[#3f3f46] leading-relaxed">{project.problemStatement}</p>
            </div>

            <div className="bg-white p-5 border border-[#c4c4c8]">
              <h4 className="font-heading font-extrabold text-xs tracking-widest uppercase text-[#111111] mb-2">
                {project.solutionHeading}
              </h4>
              <p className="text-sm text-[#3f3f46] leading-relaxed">{project.solution}</p>
            </div>
          </div>

          {/* Note (stated once in modal) */}
          {project.note && (
            <p className="text-xs sm:text-sm font-mono text-[#27272a] bg-white border-l-4 border-[#111111] border-y border-r border-y-[#c4c4c8] border-r-[#c4c4c8] px-4 py-3 leading-relaxed">
              {project.note}
            </p>
          )}

          {/* Key Features */}
          <div>
            <h4 className="font-heading font-extrabold text-xs sm:text-sm tracking-widest uppercase text-[#111111] mb-3 flex items-center gap-2">
              <CheckSquare className="w-4 h-4 text-[#111111]" aria-hidden="true" />
              <span>{UI_COPY.projects.featuresHeading}</span>
            </h4>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {project.keyFeatures.map((feature, idx) => (
                <li
                  key={feature}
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

          {/* Data Flow */}
          {project.architecture && project.architecture.length > 0 && (
            <div>
              <h4 className="font-heading font-extrabold text-xs sm:text-sm tracking-widest uppercase text-[#111111] mb-3 flex items-center gap-2">
                <Layers className="w-4 h-4 text-[#111111]" aria-hidden="true" />
                <span>{UI_COPY.projects.architectureHeading}</span>
              </h4>
              <div className="flex flex-wrap items-center gap-2 bg-white border border-[#c4c4c8] p-4">
                {project.architecture.map((step, idx) => (
                  <React.Fragment key={step}>
                    <span className="font-mono text-xs font-semibold px-2.5 py-1.5 bg-[#f5f5f7] border border-[#111111] text-[#111111]">
                      {step}
                    </span>
                    {idx < project.architecture!.length - 1 && (
                      <span
                        className="font-mono text-sm font-bold text-[#3f3f46]"
                        aria-hidden="true"
                      >
                        →
                      </span>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>
          )}

          {/* Technology Stack */}
          <div>
            <h4 className="font-heading font-extrabold text-xs tracking-widest uppercase text-[#4a4a52] mb-3">
              {UI_COPY.projects.stackHeading}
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

          {/* Single Ownership Statement */}
          {project.roleDescription && (
            <div className="bg-white border-l-4 border-[#111111] border-y border-r border-y-[#c4c4c8] border-r-[#c4c4c8] p-5">
              <h4 className="font-heading font-extrabold text-xs tracking-widest uppercase text-[#111111] mb-1.5">
                {project.roleLabel}
              </h4>
              <p className="text-sm text-[#27272a] leading-relaxed">{project.roleDescription}</p>
            </div>
          )}

          {/* Links */}
          <div className="pt-6 border-t-2 border-[#111111] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
            <button
              type="button"
              onClick={onClose}
              className="min-h-[44px] px-5 py-3 font-heading text-xs font-bold uppercase tracking-wider border-2 border-[#111111] text-[#111111] hover:bg-black/5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]"
            >
              {UI_COPY.projects.modalClose}
            </button>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] px-5 py-3 font-heading text-xs font-bold uppercase tracking-wider border-2 border-[#111111] bg-white text-[#111111] hover:bg-[#111111] hover:text-white transition-colors flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]"
              >
                <Github className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{UI_COPY.projects.githubLink}</span>
              </a>
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] px-5 py-3 font-heading text-xs font-bold uppercase tracking-wider border-2 border-[#111111] bg-[#111111] text-white hover:bg-black/85 transition-colors flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]"
              >
                <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{UI_COPY.projects.liveLink}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectModal;
