import React, { useState } from 'react';
import { SectionHeader } from './SectionHeader';
import { CERTIFICATIONS_DATA } from '../data/portfolioData';
import { Certificate } from '../types';
import { CertificateVisualCard } from './CertificateVisualCard';
import { IssuerLogo } from './IssuerLogo';
import { ExternalLink, ShieldCheck, X } from 'lucide-react';

export const CertificationsSection: React.FC = () => {
  const [activeCert, setActiveCert] = useState<Certificate | null>(null);

  const azureCert = CERTIFICATIONS_DATA.find((c) => c.badgeType === 'azure') || CERTIFICATIONS_DATA[0];
  const otherCerts = CERTIFICATIONS_DATA.filter((c) => c.id !== azureCert.id);

  const getIssuerType = (cert: Certificate) => {
    switch (cert.badgeType) {
      case 'azure':
        return 'microsoft';
      case 'gemini':
        return 'google';
      case 'tata-forage':
        return 'tata';
      case 'aws-forage':
        return 'aws';
      case 'hackerrank':
        return 'hackerrank';
      case 'tcsion':
        return 'tcs';
      default:
        return 'microsoft';
    }
  };

  return (
    <section id="certifications" className="py-16 sm:py-24 bg-[#d7d7d7] border-b border-[#c8c8cc]">
      <div className="max-w-7xl mx-auto px-6 sm:px-10">
        
        {/* Section Heading */}
        <SectionHeader
          title="CERTIFICATIONS"
          subtitle="Verified industry credentials, cloud accreditations, and technical job simulations."
          showDivider={true}
        />

        {/* 1. TOP FEATURED: Microsoft Certified Azure Fundamentals (AZ-900) */}
        <div className="mt-8 sm:mt-10">
          <div className="bg-[#f5f5f7] border-2 border-[#111111] grid grid-cols-1 lg:grid-cols-12 overflow-hidden shadow-[4px_4px_0px_#111111] hover:shadow-[6px_6px_0px_#111111] transition-all">
            
            {/* Visual Badge Display */}
            <div className="lg:col-span-4 bg-[#0a192f] p-5 sm:p-6 flex flex-col items-center justify-center border-b-2 lg:border-b-0 lg:border-r-2 border-[#111111]">
              <CertificateVisualCard cert={azureCert} compact={true} />
            </div>

            {/* Main Azure Details */}
            <div className="lg:col-span-8 p-5 sm:p-6 lg:p-7 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <div className="flex items-center gap-2">
                    <IssuerLogo issuer="microsoft" size={16} />
                    <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-blue-700">
                      // FEATURED CLOUD ACCREDITATION
                    </span>
                  </div>
                  <span className="font-mono text-[11px] font-bold px-2.5 py-0.5 bg-[#0078d4] text-white rounded-xs">
                    AZ-900
                  </span>
                </div>

                <h3 className="font-heading font-extrabold text-xl sm:text-2xl text-[#111111] tracking-tight mb-2">
                  {azureCert.title}
                </h3>

                <p className="text-xs sm:text-sm text-[#44444c] leading-relaxed mb-4 font-normal">
                  {azureCert.description}
                </p>

                {/* Practical Competencies (Compact Grid) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 mb-4">
                  {azureCert.practicalTasks?.map((task, idx) => (
                    <div key={idx} className="flex items-start gap-1.5 text-[11px] text-[#222228] bg-white p-2 border border-[#c4c4c8]">
                      <span className="text-blue-700 font-bold font-mono">0{idx + 1}.</span>
                      <span className="leading-tight">{task}</span>
                    </div>
                  ))}
                </div>

                {/* Skills tags */}
                <div className="flex flex-wrap gap-1 mb-4">
                  {azureCert.skills.map((skill) => (
                    <span
                      key={skill}
                      className="font-mono text-[10px] font-semibold px-2 py-0.5 bg-[#e8e8eb] border border-[#c4c4c8] text-[#111111] rounded-xs"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-3 border-t border-black/10">
                <div className="text-[11px] font-mono text-[#55555c] self-start sm:self-auto flex items-center gap-1.5">
                  <IssuerLogo issuer="microsoft" size={14} />
                  <span>ID: </span>
                  <strong className="text-[#111111]">{azureCert.credentialId}</strong>
                </div>

                <div className="flex items-center gap-2.5 w-full sm:w-auto">
                  <button
                    onClick={() => setActiveCert(azureCert)}
                    className="flex-1 sm:flex-none py-1.5 px-4 font-heading text-xs font-bold uppercase tracking-wider border-2 border-[#111111] bg-white text-[#111111] hover:bg-[#111111] hover:text-white transition-colors"
                  >
                    View Details
                  </button>
                  <a
                    href={azureCert.verificationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 sm:flex-none py-1.5 px-4 font-heading text-xs font-bold uppercase tracking-wider bg-[#0078d4] text-white hover:bg-[#005a9e] transition-colors flex items-center justify-center gap-1.5"
                  >
                    <span>Credly Verify</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

            </div>

          </div>
        </div>

        {/* 2. OTHER VERIFIED CERTIFICATES & JOB SIMULATIONS (Compact 5 Cards Grid) */}
        <div className="mt-10 sm:mt-12">
          <div className="flex items-center gap-3 mb-6">
            <h3 className="font-heading font-extrabold text-xs sm:text-sm tracking-[0.2em] uppercase text-[#111111] whitespace-nowrap">
              ACADEMIC, SIMULATION & SKILL CERTIFICATES:
            </h3>
            <div className="flex-1 h-[1.5px] bg-[#111111]/20" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {otherCerts.map((cert) => {
              const issuerType = getIssuerType(cert);

              return (
                <div
                  key={cert.id}
                  className="bg-[#f5f5f7] border-2 border-[#111111] flex flex-col justify-between transition-all duration-200 hover:-translate-y-1 hover:shadow-[4px_4px_0px_#111111] relative group overflow-hidden"
                >
                  {/* Visual Certificate Card Header with dynamic logo */}
                  <div className="p-2.5 bg-white border-b-2 border-[#111111] flex items-center justify-center">
                    <div className="w-full">
                      <CertificateVisualCard cert={cert} compact={true} />
                    </div>
                  </div>

                  {/* Details Section */}
                  <div className="p-4 flex flex-col justify-between flex-1">
                    <div>
                      {/* Issuer with Dynamic Official Logo & Code */}
                      <div className="flex items-center justify-between gap-1.5 mb-2">
                        <div className="flex items-center gap-1.5 min-w-0">
                          <IssuerLogo issuer={issuerType} size={15} />
                          <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-blue-700 truncate">
                            {cert.issuer}
                          </span>
                        </div>
                        <span className="font-mono text-[9px] font-bold px-1.5 py-0.2 bg-black/5 text-[#44444c] border border-black/10 shrink-0">
                          {cert.badgeCode}
                        </span>
                      </div>

                      {/* Title */}
                      <h4 className="font-heading font-extrabold text-sm text-[#111111] tracking-tight leading-snug mb-1.5 line-clamp-2 min-h-[2.5rem]">
                        {cert.title}
                      </h4>

                      {/* Date */}
                      <p className="text-[10.5px] font-mono text-[#66666e] mb-2.5">
                        {cert.date}
                      </p>

                      {/* Skills tags */}
                      <div className="flex flex-wrap gap-1 mb-3">
                        {cert.skills.slice(0, 3).map((skill) => (
                          <span
                            key={skill}
                            className="text-[9.5px] font-medium bg-[#e8e8eb] text-[#333338] px-1.5 py-0.5 rounded-xs"
                          >
                            {skill}
                          </span>
                        ))}
                        {cert.skills.length > 3 && (
                          <span className="text-[9px] text-[#66666e] font-mono px-1 py-0.5">
                            +{cert.skills.length - 3}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center justify-between pt-2.5 border-t border-black/10 mt-auto">
                      <button
                        onClick={() => setActiveCert(cert)}
                        className="font-heading text-[11px] font-bold uppercase tracking-wider text-[#111111] hover:text-blue-700 inline-flex items-center gap-1 transition-colors text-left"
                      >
                        <span>[ Inspect ]</span>
                      </button>

                      <a
                        href={cert.verificationUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="py-1 px-2.5 text-[10px] font-heading font-bold uppercase tracking-wider text-[#111111] hover:bg-[#111111] hover:text-white border border-[#111111] flex items-center gap-1 transition-colors"
                        title="Open verification link or PDF"
                      >
                        <span>Verify</span>
                        <ExternalLink className="w-2.5 h-2.5" />
                      </a>
                    </div>

                  </div>

                </div>
              );
            })}
          </div>
        </div>

      </div>

      {/* Complete Certificate Proof Modal with dynamic logo */}
      {activeCert && (
        <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4 sm:p-6 backdrop-blur-xs overflow-y-auto animate-in fade-in duration-200">
          <div className="bg-[#f5f5f7] border-2 border-[#111111] max-w-xl w-full p-5 sm:p-6 relative shadow-2xl my-auto">
            
            {/* Close Button */}
            <button
              onClick={() => setActiveCert(null)}
              className="absolute top-3 right-3 p-1.5 text-[#111111] hover:bg-black/10 transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Header */}
            <div className="flex items-center gap-2.5 mb-4 pr-8">
              <div className="w-9 h-9 bg-white border border-[#c4c4c8] flex items-center justify-center shrink-0 shadow-xs">
                <IssuerLogo issuer={getIssuerType(activeCert)} size={22} />
              </div>
              <div>
                <span className="text-[9.5px] font-mono uppercase tracking-widest text-emerald-700 font-bold flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5" /> Official Verified Credential
                </span>
                <h4 className="font-heading font-extrabold text-base sm:text-lg text-[#111111] tracking-tight leading-snug">
                  {activeCert.title}
                </h4>
              </div>
            </div>

            {/* Visual Certificate Preview in Modal */}
            <div className="mb-4">
              <CertificateVisualCard cert={activeCert} compact={false} />
            </div>

            {/* Body Info */}
            <div className="space-y-1.5 my-4 bg-white p-3 border border-[#c4c4c8]">
              <div className="flex items-center justify-between text-[11px] font-mono border-b border-black/5 pb-1">
                <span className="text-[#66666e]">Issuer:</span>
                <span className="font-bold text-[#111111] flex items-center gap-1.5">
                  <IssuerLogo issuer={getIssuerType(activeCert)} size={14} />
                  {activeCert.issuer}
                </span>
              </div>
              <div className="flex justify-between text-[11px] font-mono border-b border-black/5 pb-1">
                <span className="text-[#66666e]">Issued / Period:</span>
                <span className="font-bold text-[#111111]">{activeCert.date}</span>
              </div>
              {activeCert.completionDetails?.validThrough && (
                <div className="flex justify-between text-[11px] font-mono border-b border-black/5 pb-1">
                  <span className="text-[#66666e]">Valid Through:</span>
                  <span className="font-bold text-emerald-700">{activeCert.completionDetails.validThrough}</span>
                </div>
              )}
              {activeCert.completionDetails?.signatory && (
                <div className="flex justify-between text-[11px] font-mono border-b border-black/5 pb-1">
                  <span className="text-[#66666e]">Signatory:</span>
                  <span className="font-bold text-[#111111] text-right truncate ml-2">
                    {activeCert.completionDetails.signatory} ({activeCert.completionDetails.signatoryRole})
                  </span>
                </div>
              )}
              <div className="flex justify-between text-[11px] font-mono">
                <span className="text-[#66666e]">Credential ID:</span>
                <span className="font-bold text-[#111111] font-mono">{activeCert.credentialId}</span>
              </div>
            </div>

            {/* Practical Tasks from PDF */}
            {activeCert.practicalTasks && activeCert.practicalTasks.length > 0 && (
              <div className="mb-4">
                <div className="text-[11px] font-heading font-bold uppercase tracking-wider text-[#111111] mb-1.5">
                  Verified Curriculum & Tasks:
                </div>
                <div className="space-y-1 max-h-32 overflow-y-auto">
                  {activeCert.practicalTasks.map((t, idx) => (
                    <div key={idx} className="p-1.5 bg-white border border-[#c4c4c8] text-[10.5px] text-[#222226] flex items-start gap-1.5">
                      <span className="font-mono font-bold text-blue-700">✓</span>
                      <span>{t}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Actions */}
            <div className="flex items-center justify-end gap-2 pt-3 border-t border-black/10">
              <button
                onClick={() => setActiveCert(null)}
                className="px-4 py-1.5 text-xs font-heading font-bold uppercase tracking-wider border-2 border-[#111111] hover:bg-black/5 transition-colors"
              >
                Close
              </button>
              <a
                href={activeCert.verificationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-1.5 text-xs font-heading font-bold uppercase tracking-wider bg-[#111111] text-white hover:bg-black/80 flex items-center gap-1.5 transition-colors"
              >
                <span>Open Verification / PDF</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>

          </div>
        </div>
      )}

    </section>
  );
};
