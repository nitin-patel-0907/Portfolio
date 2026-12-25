import React from 'react';
import { SectionHeader } from './SectionHeader';
import { PROJECTS_DATA } from '../data/projects';
import { UI_COPY } from '../data/profile';
import { Project } from '../types';
import { Github, ExternalLink, ArrowUpRight, User, Users } from 'lucide-react';

interface ProjectsSectionProps {
  onSelectProject: (project: Project) => void;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ onSelectProject }) => {
  return (
    <section id="projects" className="py-24 sm:py-32 border-b border-[#c8c8cc]">
      <div className="max-w-7xl mx-auto px-6 sm:px-12">
        <SectionHeader
          title={UI_COPY.projects.title}
          subtitle={UI_COPY.projects.subtitle}
          showDivider={true}
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-12 items-stretch">
          {PROJECTS_DATA.map((project) => {
            const isSolo = project.ownership === 'SOLO PROJECT';

            return (
              <article
                key={project.id}
                className="bg-[#f5f5f7] border-2 border-[#111111] flex flex-col h-full transition-all duration-200 hover:shadow-[6px_6px_0px_#111111] hover:-translate-y-0.5"
              >
                {/* Dark Header Strip */}
                <div className="bg-[#0f0f11] text-white px-6 py-4 flex flex-wrap items-center justify-between gap-3 border-b-2 border-[#111111]">
                  <div className="flex items-center gap-3">
                    <span className="font-heading font-black text-2xl tracking-tight text-white leading-none">
                      {project.number}
                    </span>
                    <span className="text-xs font-mono uppercase tracking-wider text-zinc-300">
                      {project.category}
                    </span>
                  </div>

                  <span
                    className={`inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wider px-2.5 py-1 border ${
                      isSolo
                        ? 'bg-emerald-950/90 text-emerald-200 border-emerald-500/60'
                        : 'bg-blue-950/90 text-blue-200 border-blue-500/60'
                    }`}
                  >
                    {isSolo ? (
                      <User className="w-3.5 h-3.5" aria-hidden="true" />
                    ) : (
                      <Users className="w-3.5 h-3.5" aria-hidden="true" />
                    )}
                    {project.ownership}
                  </span>
                </div>

                {/* Card Body */}
                <div className="p-6 sm:p-8 flex flex-col flex-1">
                  <div className="flex-1">
                    <div className="font-mono text-xs font-bold uppercase tracking-widest text-[#3f3f46] mb-2">
                      // {project.subCategory}
                    </div>

                    <h3 className="font-heading font-extrabold text-2xl sm:text-3xl text-[#111111] tracking-tight mb-3">
                      {project.title}
                    </h3>

                    <p className="text-sm sm:text-base text-[#27272a] leading-relaxed mb-4">
                      {project.cardDescription}
                    </p>

                    {project.note && (
                      <p className="text-xs font-mono text-[#3f3f46] bg-[#e8e8eb] border-l-2 border-[#111111] px-3 py-2 mb-6">
                        {project.note}
                      </p>
                    )}
                  </div>

                  {/* Tech Stack */}
                  <div className="pt-5 border-t border-black/10">
                    <div className="text-xs font-heading font-bold uppercase tracking-wider text-[#4a4a52] mb-2.5">
                      {UI_COPY.projects.techHeading}
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="font-mono text-xs font-semibold px-2.5 py-1 bg-[#e8e8eb] border border-[#c4c4c8] text-[#111111]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Balanced Footer Actions */}
                <div className="px-6 sm:px-8 py-5 bg-[#ebebef] border-t-2 border-[#111111] space-y-2.5">
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="w-full min-h-[44px] py-3 px-4 font-heading text-xs font-bold uppercase tracking-wider border-2 border-[#111111] bg-[#111111] text-white hover:bg-transparent hover:text-[#111111] transition-colors duration-200 flex items-center justify-between cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#111111]"
                  >
                    <span>{UI_COPY.projects.detailsButton}</span>
                    <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </button>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[44px] py-2.5 px-3 font-heading text-xs font-bold uppercase tracking-wider border border-[#111111] bg-white text-[#111111] hover:bg-[#111111] hover:text-white transition-colors duration-200 flex items-center justify-center gap-1.5 text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]"
                    >
                      <Github className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{UI_COPY.projects.githubLink}</span>
                    </a>
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[44px] py-2.5 px-3 font-heading text-xs font-bold uppercase tracking-wider border border-[#111111] bg-white text-[#111111] hover:bg-[#111111] hover:text-white transition-colors duration-200 flex items-center justify-center gap-1.5 text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]"
                    >
                      <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{UI_COPY.projects.liveLink}</span>
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
