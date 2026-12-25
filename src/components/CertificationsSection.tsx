import React from 'react';
import { SectionHeader } from './SectionHeader';
import { CERTIFICATIONS_DATA } from '../data/certifications';
import { UI_COPY } from '../data/profile';
import { Certificate } from '../types';
import { CertificateVisualCard } from './CertificateVisualCard';
import { IssuerLogo } from './IssuerLogo';
import { ExternalLink } from 'lucide-react';

interface CertificationsSectionProps {
  onSelectCertificate: (certificate: Certificate) => void;
}

function getIssuerType(cert: Certificate) {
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
}

export const CertificationsSection: React.FC<CertificationsSectionProps> = ({
  onSelectCertificate,
}) => {
  const azureCert =
    CERTIFICATIONS_DATA.find((c) => c.badgeType === 'azure') ?? CERTIFICATIONS_DATA[0];
  const otherCerts = CERTIFICATIONS_DATA.filter((c) => c.id !== azureCert.id);

  return (
    <section id="certifications" className="py-20 sm:py-28 bg-[#d7d7d7] border-b border-[#c8c8cc]">
      <div className="max-w-7xl mx-auto px-6 sm:px-10">
        <SectionHeader
          title={UI_COPY.certifications.title}
          subtitle={UI_COPY.certifications.subtitle}
          showDivider={true}
        />

        {/* 1. TOP FEATURED: Microsoft Certified Azure Fundamentals (AZ-900) */}
        <div className="mt-8 sm:mt-10">
          <div className="bg-[#f5f5f7] border-2 border-[#111111] grid grid-cols-1 lg:grid-cols-12 overflow-hidden shadow-[4px_4px_0px_#111111] hover:shadow-[6px_6px_0px_#111111] transition-all">
            <div className="lg:col-span-4 bg-[#0a192f] p-5 sm:p-6 flex flex-col items-center justify-center border-b-2 lg:border-b-0 lg:border-r-2 border-[#111111]">
              <CertificateVisualCard cert={azureCert} compact={true} />
            </div>

            <div className="lg:col-span-8 p-5 sm:p-6 lg:p-7 flex flex-col justify-between min-w-0">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <IssuerLogo issuer="microsoft" size={16} />
                    <span className="font-mono text-xs font-bold uppercase tracking-wider text-blue-800">
                      // {azureCert.type} · {UI_COPY.certifications.featuredBadge}
                    </span>
                  </div>
                  <span className="font-mono text-xs font-bold px-2.5 py-0.5 bg-[#005a9e] text-white shrink-0">
                    {azureCert.badgeCode}
                  </span>
                </div>

                <h3 className="font-heading font-extrabold text-xl sm:text-2xl text-[#111111] tracking-tight mb-2">
                  {azureCert.title}
                </h3>

                <p className="text-xs sm:text-sm text-[#3f3f46] leading-relaxed mb-4 font-normal">
                  {azureCert.description}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 mb-4">
                  {azureCert.practicalTasks.map((task, idx) => (
                    <div
                      key={task}
                      className="flex items-start gap-1.5 text-xs text-[#222228] bg-white p-2 border border-[#c4c4c8]"
                    >
                      <span className="text-blue-800 font-bold font-mono shrink-0">
                        0{idx + 1}.
                      </span>
                      <span className="leading-tight">{task}</span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-1.5 mb-4">
                  {azureCert.skills.map((skill) => (
                    <span
                      key={skill}
                      className="font-mono text-xs font-semibold px-2 py-0.5 bg-[#e8e8eb] border border-[#c4c4c8] text-[#111111]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-3 border-t border-black/10">
                <div className="text-xs font-mono text-[#3f3f46] flex items-start sm:items-center gap-1.5 min-w-0">
                  <IssuerLogo issuer="microsoft" size={14} className="mt-0.5 sm:mt-0 shrink-0" />
                  <span className="break-all">
                    ID: <strong className="text-[#111111]">{azureCert.credentialId}</strong>
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 w-full sm:w-auto shrink-0">
                  <button
                    type="button"
                    onClick={() => onSelectCertificate(azureCert)}
                    className="flex-1 sm:flex-none min-h-[44px] py-2 px-4 font-heading text-xs font-bold uppercase tracking-wider border-2 border-[#111111] bg-white text-[#111111] hover:bg-[#111111] hover:text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]"
                  >
                    {UI_COPY.certifications.featuredDetailsButton}
                  </button>
                  <a
                    href={azureCert.verificationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 sm:flex-none min-h-[44px] py-2 px-4 font-heading text-xs font-bold uppercase tracking-wider border-2 border-[#111111] bg-[#111111] text-white hover:bg-transparent hover:text-[#111111] transition-colors flex items-center justify-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]"
                  >
                    <span>{azureCert.verifyLabel}</span>
                    <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 2. OTHER CREDENTIALS */}
        <div className="mt-10 sm:mt-12">
          <div className="flex items-center gap-3 mb-6">
            <h3 className="font-heading font-extrabold text-xs sm:text-sm tracking-[0.2em] uppercase text-[#111111]">
              {UI_COPY.certifications.otherHeading}
            </h3>
            <div className="flex-1 h-[1.5px] bg-[#111111]/20 hidden sm:block" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {otherCerts.map((cert) => {
              const issuerType = getIssuerType(cert);

              return (
                <div
                  key={cert.id}
                  className="bg-[#f5f5f7] border-2 border-[#111111] flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[4px_4px_0px_#111111] relative group overflow-hidden"
                >
                  <div className="p-2.5 bg-white border-b-2 border-[#111111] flex items-center justify-center">
                    <div className="w-full">
                      <CertificateVisualCard cert={cert} compact={true} />
                    </div>
                  </div>

                  <div className="p-4 flex flex-col justify-between flex-1">
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <div className="flex items-center gap-1.5 min-w-0">
                          <IssuerLogo issuer={issuerType} size={15} className="shrink-0" />
                          <span className="font-mono text-xs font-bold uppercase tracking-wide text-blue-800 truncate">
                            {cert.issuer}
                          </span>
                        </div>
                        <span className="font-mono text-xs font-semibold px-2 py-0.5 bg-black/5 text-[#27272a] border border-black/15 shrink-0">
                          {cert.type}
                        </span>
                      </div>

                      <h4 className="font-heading font-extrabold text-sm text-[#111111] tracking-tight leading-snug mb-1.5 min-h-[2.5rem]">
                        {cert.title}
                      </h4>

                      <p className="text-xs font-mono text-[#3f3f46] mb-2.5">{cert.date}</p>

                      <div className="flex flex-wrap gap-1 mb-3">
                        {cert.skills.slice(0, 3).map((skill) => (
                          <span
                            key={skill}
                            className="text-xs font-medium bg-[#e8e8eb] text-[#27272a] px-2 py-0.5"
                          >
                            {skill}
                          </span>
                        ))}
                        {cert.skills.length > 3 && (
                          <span className="text-xs text-[#3f3f46] font-mono px-1 py-0.5">
                            +{cert.skills.length - 3}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-2 pt-2.5 border-t border-black/10 mt-auto">
                      <button
                        type="button"
                        onClick={() => onSelectCertificate(cert)}
                        className="min-h-[44px] px-2 font-heading text-xs font-bold uppercase tracking-wider text-[#111111] hover:text-blue-800 inline-flex items-center gap-1 transition-colors text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]"
                      >
                        <span>{UI_COPY.certifications.detailsButton}</span>
                      </button>

                      <a
                        href={cert.verificationUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="min-h-[44px] py-1.5 px-3 text-xs font-heading font-bold uppercase tracking-wider text-[#111111] hover:bg-[#111111] hover:text-white border border-[#111111] flex items-center gap-1.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]"
                      >
                        <span>{cert.verifyLabel}</span>
                        <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
