import React, { useState } from 'react';
import { SectionHeader } from './SectionHeader';
import { PROJECTS_DATA } from '../data/portfolioData';
import { Project } from '../types';
import { Github, ExternalLink, ArrowUpRight, BarChart2, Layers, BookOpen } from 'lucide-react';

interface ProjectsSectionProps {
  onSelectProject: (project: Project) => void;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ onSelectProject }) => {
  const [filter, setFilter] = useState<string>('ALL');

  const categories = ['ALL', 'MACHINE LEARNING', 'DATA & ANALYTICS', 'SOFTWARE + AI'];

  const filteredProjects = PROJECTS_DATA.filter((p) => {
    if (filter === 'ALL') return true;
    return p.category.toUpperCase() === filter.toUpperCase();
  });

  return (
    <section id="projects" className="py-24 sm:py-32 border-b border-[#c8c8cc]">
      <div className="max-w-7xl mx-auto px-6 sm:px-12">
        
        {/* Boxed Heading */}
        <SectionHeader
          title="FEATURED PROJECTS"
          subtitle="Real-world implementations of machine learning pipelines, predictive classification engines, and scalable data-driven software."
          showDivider={true}
        />

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-4 mb-14">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`font-heading text-xs font-bold uppercase tracking-widest px-5 py-2.5 transition-all duration-200 ${
                filter === cat
                  ? 'bg-[#111111] text-white border-2 border-[#111111]'
                  : 'bg-transparent text-[#44444c] border-2 border-[#111111]/20 hover:border-[#111111] hover:text-[#111111]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Project Cards List (Editorial Numbered Layout) */}
        <div className="space-y-10">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="bg-[#f5f5f7] border-2 border-[#111111] grid grid-cols-1 lg:grid-cols-12 transition-all duration-300 hover:shadow-[8px_8px_0px_#111111] hover:-translate-x-1 hover:-translate-y-1"
            >
              
              {/* Column 1: Number & Category (Dark Sidebar) */}
              <div className="lg:col-span-2 bg-[#0f0f11] text-white p-6 sm:p-8 flex flex-row lg:flex-col items-center justify-between lg:justify-center text-center border-b-2 lg:border-b-0 lg:border-r-2 border-[#111111]">
                <div>
                  <div className="font-heading font-black text-4xl sm:text-5xl lg:text-6xl tracking-tighter text-white">
                    {project.number}
                  </div>
                  <div className="text-[11px] font-heading font-bold uppercase tracking-widest text-zinc-400 mt-2">
                    {project.category}
                  </div>
                </div>

                <div className="lg:mt-8 hidden sm:block">
                  <span className="inline-block w-2 h-2 rounded-full bg-blue-500 animate-ping" />
                </div>
              </div>

              {/* Column 2: Main Details */}
              <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between">
                <div>
                  <div className="font-mono text-xs font-bold uppercase tracking-widest text-blue-700 mb-2">
                    // {project.subCategory}
                  </div>
                  <h3 className="font-heading font-extrabold text-2xl sm:text-3xl text-[#111111] tracking-tight mb-4">
                    {project.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#44444c] leading-relaxed mb-6 font-normal">
                    {project.description}
                  </p>
                </div>

                {/* Tech Tags */}
                <div>
                  <div className="text-[11px] font-heading font-bold uppercase tracking-wider text-[#66666e] mb-2.5">
                    Technologies:
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="font-mono text-xs font-semibold px-3 py-1 bg-[#e8e8eb] border border-[#c4c4c8] text-[#111111] rounded-sm"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Column 3: Metrics & Actions */}
              <div className="lg:col-span-3 bg-[#ebebef] p-6 sm:p-8 border-t-2 lg:border-t-0 lg:border-l-2 border-[#111111] flex flex-col justify-between">
                
                {/* Metrics Box */}
                <div>
                  <div className="text-[11px] font-heading font-bold uppercase tracking-widest text-[#55555c] mb-4 pb-2 border-b border-black/10 flex items-center gap-1.5">
                    <BarChart2 className="w-3.5 h-3.5" />
                    Performance Metrics
                  </div>

                  <div className="space-y-4 mb-6">
                    {project.metrics.map((metric, idx) => (
                      <div key={idx}>
                        <div className="text-[10px] font-mono uppercase tracking-wider text-[#66666e]">
                          {metric.label}
                        </div>
                        <div className="font-heading font-extrabold text-lg text-[#111111]">
                          {metric.value}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="space-y-2.5 pt-4 border-t border-black/10">
                  <button
                    onClick={() => onSelectProject(project)}
                    className="w-full py-2.5 px-4 font-heading text-xs font-bold uppercase tracking-wider border-2 border-[#111111] bg-white text-[#111111] hover:bg-[#111111] hover:text-white transition-colors duration-200 flex items-center justify-between"
                  >
                    <span>Architecture & Case Study</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>

                  {(() => {
                    const hasGithub = Boolean(project.githubUrl && project.githubUrl.trim() !== '');
                    const hasLive = Boolean(project.liveUrl && project.liveUrl !== '#' && project.liveUrl.trim() !== '');

                    if (hasGithub && hasLive) {
                      return (
                        <div className="grid grid-cols-2 gap-2">
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="py-2 px-3 font-heading text-[11px] font-bold uppercase tracking-wider border border-[#111111] text-[#111111] hover:bg-[#111111] hover:text-white transition-colors duration-200 flex items-center justify-center gap-1.5 text-center"
                          >
                            <Github className="w-3.5 h-3.5" />
                            Code
                          </a>
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="py-2 px-3 font-heading text-[11px] font-bold uppercase tracking-wider border border-[#111111] text-[#111111] hover:bg-[#111111] hover:text-white transition-colors duration-200 flex items-center justify-center gap-1.5 text-center"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                            Live Demo
                          </a>
                        </div>
                      );
                    }

                    if (hasGithub) {
                      return (
                        <div>
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-full py-2 px-3 font-heading text-[11px] font-bold uppercase tracking-wider border border-[#111111] text-[#111111] hover:bg-[#111111] hover:text-white transition-colors duration-200 flex items-center justify-center gap-1.5 text-center"
                          >
                            <Github className="w-3.5 h-3.5" />
                            Code
                          </a>
                        </div>
                      );
                    }

                    if (hasLive) {
                      return (
                        <div>
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-full py-2 px-3 font-heading text-[11px] font-bold uppercase tracking-wider border border-[#111111] text-[#111111] hover:bg-[#111111] hover:text-white transition-colors duration-200 flex items-center justify-center gap-1.5 text-center"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                            Live Demo
                          </a>
                        </div>
                      );
                    }

                    return null;
                  })()}
                </div>

              </div>

            </article>
          ))}
        </div>

      </div>
    </section>
  );
};
