import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { SkillsSection } from './components/SkillsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { CertificationsSection } from './components/CertificationsSection';
import { LearningJourneySection } from './components/LearningJourneySection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ProjectModal } from './components/ProjectModal';
import { ResumeModal } from './components/ResumeModal';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Project } from './types';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#dcdcdc] text-[#111111] flex flex-col font-sans selection:bg-[#111111] selection:text-white print:min-h-0 print:bg-white">
      {/* Portfolio Shell (hidden when printing the open Resume modal) */}
      <div className={isResumeOpen ? 'print:hidden flex flex-col flex-1' : 'flex flex-col flex-1'}>
        {/* Top Sticky Navigation Bar */}
        <Navbar onOpenResume={() => setIsResumeOpen(true)} />

        {/* Main Content Sections */}
        <main className="flex-1">
          {/* 1. Hero Section */}
          <ErrorBoundary sectionName="Hero Section">
            <Hero onOpenResume={() => setIsResumeOpen(true)} />
          </ErrorBoundary>

          {/* 2. About Me Section */}
          <ErrorBoundary sectionName="About Section">
            <AboutSection />
          </ErrorBoundary>

          {/* 3. Tech Stack / Skills Section */}
          <ErrorBoundary sectionName="Skills Section">
            <SkillsSection />
          </ErrorBoundary>

          {/* 4. Featured Projects Section */}
          <ErrorBoundary sectionName="Projects Section">
            <ProjectsSection onSelectProject={(project) => setSelectedProject(project)} />
          </ErrorBoundary>

          {/* 5. Certifications Section */}
          <ErrorBoundary sectionName="Certifications Section">
            <CertificationsSection />
          </ErrorBoundary>

          {/* 6. Learning Journey Section */}
          <ErrorBoundary sectionName="Learning Journey Section">
            <LearningJourneySection />
          </ErrorBoundary>

          {/* 7. Contact Section */}
          <ErrorBoundary sectionName="Contact Section">
            <ContactSection />
          </ErrorBoundary>
        </main>

        {/* 8. Minimalist Dark Footer */}
        <Footer />
      </div>

      {/* Project Details Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      {/* Complete Resume Modal */}
      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
      />
    </div>
  );
}
