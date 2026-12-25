import { lazy, Suspense, useCallback, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { SkillsSection } from './components/SkillsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { CertificationsSection } from './components/CertificationsSection';
import { LearningJourneySection } from './components/LearningJourneySection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ErrorBoundary } from './components/ErrorBoundary';
import type { Certificate, Project } from './types';

const ProjectModal = lazy(() => import('./components/ProjectModal'));
const ResumeModal = lazy(() => import('./components/ResumeModal'));
const CertificateModal = lazy(() => import('./components/CertificateModal'));

export default function App() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [selectedCertificate, setSelectedCertificate] = useState<Certificate | null>(null);
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  const openResume = useCallback(() => setIsResumeOpen(true), []);
  const closeResume = useCallback(() => setIsResumeOpen(false), []);
  const closeProject = useCallback(() => setSelectedProject(null), []);
  const closeCertificate = useCallback(() => setSelectedCertificate(null), []);

  return (
    <div className="min-h-screen bg-[#dcdcdc] text-[#111111] flex flex-col font-sans selection:bg-[#111111] selection:text-white print:min-h-0 print:bg-white">
      {/* Portfolio Shell (hidden when printing the open Resume modal) */}
      <div className={isResumeOpen ? 'print:hidden flex flex-col flex-1' : 'flex flex-col flex-1'}>
        <Navbar onOpenResume={openResume} />

        <main className="flex-1">
          <ErrorBoundary sectionName="Hero Section">
            <Hero onOpenResume={openResume} />
          </ErrorBoundary>

          <ErrorBoundary sectionName="About Section">
            <AboutSection />
          </ErrorBoundary>

          <ErrorBoundary sectionName="Skills Section">
            <SkillsSection />
          </ErrorBoundary>

          <ErrorBoundary sectionName="Projects Section">
            <ProjectsSection onSelectProject={setSelectedProject} />
          </ErrorBoundary>

          <ErrorBoundary sectionName="Certifications Section">
            <CertificationsSection onSelectCertificate={setSelectedCertificate} />
          </ErrorBoundary>

          <ErrorBoundary sectionName="Learning Journey Section">
            <LearningJourneySection />
          </ErrorBoundary>

          <ErrorBoundary sectionName="Contact Section">
            <ContactSection />
          </ErrorBoundary>
        </main>

        <Footer />
      </div>

      {/* Lazy-loaded Modals */}
      {selectedProject && (
        <Suspense fallback={null}>
          <ProjectModal project={selectedProject} onClose={closeProject} />
        </Suspense>
      )}

      {selectedCertificate && (
        <Suspense fallback={null}>
          <CertificateModal certificate={selectedCertificate} onClose={closeCertificate} />
        </Suspense>
      )}

      {isResumeOpen && (
        <Suspense fallback={null}>
          <ResumeModal isOpen={isResumeOpen} onClose={closeResume} />
        </Suspense>
      )}
    </div>
  );
}
