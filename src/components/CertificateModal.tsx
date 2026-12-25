import React from 'react';
import { Certificate } from '../types';
import { UI_COPY } from '../data/profile';
import { CertificateVisualCard } from './CertificateVisualCard';
import { IssuerLogo } from './IssuerLogo';
import { ExternalLink, ShieldCheck, X, FileCheck2 } from 'lucide-react';
import { useAccessibleModal } from '../hooks/useAccessibleModal';

interface CertificateModalProps {
  certificate: Certificate | null;
  onClose: () => void;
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

export const CertificateModal: React.FC<CertificateModalProps> = ({ certificate, onClose }) => {
  const { modalRef } = useAccessibleModal({ isOpen: Boolean(certificate), onClose });

  if (!certificate) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-3 sm:p-6 backdrop-blur-xs overflow-y-auto"
    >
      <div
        ref={modalRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="cert-modal-title"
        tabIndex={-1}
        onClick={(e) => e.stopPropagation()}
        className="bg-[#f5f5f7] border-2 border-[#111111] max-w-xl w-full max-h-[90vh] overflow-y-auto p-5 sm:p-6 relative shadow-2xl my-auto outline-none focus-visible:ring-2 focus-visible:ring-white"
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-3 right-3 min-w-[44px] min-h-[44px] flex items-center justify-center text-[#111111] hover:bg-black/10 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]"
          aria-label={UI_COPY.certifications.modalClose}
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-start gap-3 mb-4 pr-12">
          <div className="w-10 h-10 bg-white border border-[#c4c4c8] flex items-center justify-center shrink-0 shadow-xs">
            <IssuerLogo issuer={getIssuerType(certificate)} size={22} />
          </div>
          <div className="min-w-0">
            <span
              className={`text-xs font-mono uppercase tracking-wider font-bold flex items-center gap-1 ${
                certificate.isDirectlyVerifiable ? 'text-emerald-800' : 'text-[#3f3f46]'
              }`}
            >
              {certificate.isDirectlyVerifiable ? (
                <>
                  <ShieldCheck className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>
                    {certificate.type} · {UI_COPY.certifications.verifiedLabel}
                  </span>
                </>
              ) : (
                <>
                  <FileCheck2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{certificate.type}</span>
                </>
              )}
            </span>
            <h4
              id="cert-modal-title"
              className="font-heading font-extrabold text-base sm:text-lg text-[#111111] tracking-tight leading-snug mt-0.5"
            >
              {certificate.title}
            </h4>
          </div>
        </div>

        <div className="mb-4">
          <CertificateVisualCard cert={certificate} compact={false} />
        </div>

        <div className="space-y-2 my-4 bg-white p-3.5 border border-[#c4c4c8] text-xs font-mono">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-black/5 pb-1.5">
            <span className="text-[#4a4a52]">{UI_COPY.certifications.modalIssuerLabel}</span>
            <span className="font-bold text-[#111111] flex items-center gap-1.5">
              <IssuerLogo issuer={getIssuerType(certificate)} size={14} />
              {certificate.issuer}
            </span>
          </div>
          <div className="flex flex-wrap justify-between gap-2 border-b border-black/5 pb-1.5">
            <span className="text-[#4a4a52]">{UI_COPY.certifications.modalTypeLabel}</span>
            <span className="font-bold text-[#111111]">{certificate.type}</span>
          </div>
          <div className="flex flex-wrap justify-between gap-2 border-b border-black/5 pb-1.5">
            <span className="text-[#4a4a52]">{UI_COPY.certifications.modalDateLabel}</span>
            <span className="font-bold text-[#111111]">{certificate.date}</span>
          </div>
          {certificate.validThrough && (
            <div className="flex flex-wrap justify-between gap-2 border-b border-black/5 pb-1.5">
              <span className="text-[#4a4a52]">{UI_COPY.certifications.modalValidLabel}</span>
              <span className="font-bold text-emerald-800">{certificate.validThrough}</span>
            </div>
          )}
          <div className="flex flex-wrap justify-between gap-2">
            <span className="text-[#4a4a52]">{UI_COPY.certifications.modalIdLabel}</span>
            <span className="font-bold text-[#111111] break-all">{certificate.credentialId}</span>
          </div>
        </div>

        {certificate.practicalTasks.length > 0 && (
          <div className="mb-4">
            <div className="text-xs font-heading font-bold uppercase tracking-wider text-[#111111] mb-2">
              {UI_COPY.certifications.modalTasksHeading}
            </div>
            <ul className="space-y-1.5 max-h-40 overflow-y-auto">
              {certificate.practicalTasks.map((task) => (
                <li
                  key={task}
                  className="p-2 bg-white border border-[#c4c4c8] text-xs text-[#222226] flex items-start gap-2"
                >
                  <span className="font-mono font-bold text-blue-800 shrink-0" aria-hidden="true">
                    ✓
                  </span>
                  <span>{task}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-end gap-2.5 pt-3 border-t border-black/10">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] px-4 py-2 text-xs font-heading font-bold uppercase tracking-wider border-2 border-[#111111] hover:bg-black/5 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]"
          >
            {UI_COPY.certifications.modalClose}
          </button>
          <a
            href={certificate.verificationUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] px-4 py-2 text-xs font-heading font-bold uppercase tracking-wider bg-[#111111] text-white hover:bg-black/80 flex items-center gap-1.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]"
          >
            <span>
              {certificate.isDirectlyVerifiable
                ? UI_COPY.certifications.openProofButton
                : UI_COPY.certifications.openPortalButton}
            </span>
            <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
};

export default CertificateModal;
