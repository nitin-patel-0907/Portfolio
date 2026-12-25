import React from 'react';
import { Certificate } from '../types';
import { IssuerLogo } from './IssuerLogo';

interface CertificateVisualCardProps {
  cert: Certificate;
  compact?: boolean;
}

export const CertificateVisualCard: React.FC<CertificateVisualCardProps> = ({
  cert,
  compact = false,
}) => {
  const geminiGradId = React.useId();

  switch (cert.badgeType) {
    case 'azure':
      return (
        <div
          className={`relative bg-gradient-to-b from-[#0a192f] to-[#040d1a] border-2 border-[#0078d4] text-white rounded-md overflow-hidden flex flex-col items-center justify-between text-center shadow-md ${compact ? 'p-3 h-36 w-full' : 'p-5 h-64'}`}
        >
          <div className="w-full flex items-center justify-between px-1">
            <div className="flex items-center gap-1.5 bg-white/10 px-2 py-0.5 rounded backdrop-blur-xs">
              <IssuerLogo issuer="microsoft" size={14} />
              <span className="font-sans font-bold text-xs tracking-wide text-white">
                {cert.issuer}
              </span>
            </div>
            <div className="flex items-center gap-1 text-xs font-mono text-blue-200 font-bold">
              <span>{cert.badgeCode}</span>
            </div>
          </div>

          <div className="relative flex flex-col items-center my-auto">
            <svg
              viewBox="0 0 200 240"
              aria-hidden="true"
              className={`${compact ? 'w-16 h-20' : 'w-28 h-34'} drop-shadow-[0_4px_10px_rgba(0,120,212,0.4)]`}
            >
              <path
                d="M 100,6 L 184,36 L 184,136 C 184,190 100,230 100,230 C 100,230 16,190 16,136 L 16,36 Z"
                fill="#002456"
                stroke="#0078d4"
                strokeWidth="4"
              />
              <path
                d="M 100,18 L 172,44 L 172,132 C 172,178 100,214 100,214 C 100,214 28,178 28,132 L 28,44 Z"
                fill="#0078d4"
              />
              <text
                x="100"
                y="58"
                textAnchor="middle"
                fill="#ffffff"
                fontSize="13"
                fontWeight="bold"
                fontFamily="sans-serif"
                letterSpacing="1"
              >
                {cert.issuer}
              </text>
              <text
                x="100"
                y="74"
                textAnchor="middle"
                fill="#d6ecff"
                fontSize="10"
                fontWeight="600"
                fontFamily="sans-serif"
                letterSpacing="1.5"
              >
                {cert.type.toUpperCase()}
              </text>
              <path
                d="M 10,92 L 190,92 L 175,138 L 25,138 Z"
                fill="#ffffff"
                stroke="#002456"
                strokeWidth="2"
              />
              <text
                x="100"
                y="112"
                textAnchor="middle"
                fill="#002456"
                fontSize="14"
                fontWeight="900"
                fontFamily="sans-serif"
                letterSpacing="0.8"
              >
                {cert.cardHeading}
              </text>
              <text
                x="100"
                y="130"
                textAnchor="middle"
                fill="#002456"
                fontSize="11"
                fontWeight="800"
                fontFamily="sans-serif"
                letterSpacing="0.5"
              >
                {cert.cardSubheading}
              </text>
              <polygon
                points="100,154 106,172 125,172 109,183 115,201 100,190 85,201 91,183 75,172 94,172"
                fill="#ffffff"
              />
            </svg>
          </div>

          <div className="font-mono text-xs text-blue-100 font-bold tracking-wider truncate w-full">
            {cert.cardFooterNote}
          </div>
        </div>
      );

    case 'gemini':
      return (
        <div
          className={`relative bg-white border border-[#dadce0] rounded-md overflow-hidden flex flex-col justify-between shadow-sm text-center ${compact ? 'p-2.5 h-36 w-full' : 'p-5 h-64'}`}
        >
          <div className="flex items-center justify-between border-b border-[#f1f3f4] pb-1 gap-2">
            <div className="flex items-center gap-1.5 min-w-0">
              <IssuerLogo issuer="google" size={16} />
              <span className="font-sans font-semibold text-xs text-[#3c4043] truncate">
                {cert.issuer}
              </span>
            </div>
            {cert.cardStatusText && (
              <span className="text-xs font-mono font-bold text-[#1558b0] bg-[#e8f0fe] px-1.5 py-0.5 rounded shrink-0 leading-none">
                {cert.cardStatusText}
              </span>
            )}
          </div>

          <div className="flex flex-col items-center my-auto py-0.5">
            <svg
              viewBox="0 0 60 60"
              aria-hidden="true"
              className={`${compact ? 'w-6 h-6 mb-0.5' : 'w-10 h-10 mb-1'}`}
            >
              <defs>
                <linearGradient id={geminiGradId} x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#4285F4" />
                  <stop offset="33%" stopColor="#9B51E0" />
                  <stop offset="66%" stopColor="#EA4335" />
                  <stop offset="100%" stopColor="#FBBC04" />
                </linearGradient>
              </defs>
              <path
                d="M30 2 C30 18 34 26 50 30 C34 34 30 42 30 58 C30 42 26 34 10 30 C26 26 30 18 30 2 Z"
                fill={`url(#${geminiGradId})`}
              />
            </svg>

            <h4 className="font-sans font-extrabold text-xs sm:text-sm text-[#202124] tracking-tight leading-tight">
              {cert.cardHeading}
            </h4>
            <span className="inline-block bg-[#1558b0] text-white text-xs font-bold uppercase tracking-wider px-2 py-0.5 rounded-full mt-0.5 leading-none">
              {cert.cardSubheading}
            </span>
          </div>

          <div className="pt-1 border-t border-[#f1f3f4] flex items-center justify-between gap-2 text-xs font-mono text-[#3c4043] leading-tight">
            <span className="truncate">{cert.cardFooterNote}</span>
            <span className="font-bold text-[#1558b0] shrink-0">ID: {cert.displayId}</span>
          </div>
        </div>
      );

    case 'tata-forage':
      return (
        <div
          className={`relative bg-white border border-[#e0e0e0] rounded-md overflow-hidden flex flex-col justify-between shadow-sm ${compact ? 'p-3 h-36 w-full' : 'p-5 h-64'}`}
        >
          <div className="flex items-center justify-between border-b border-[#f0f0f0] pb-1.5">
            <div className="flex items-center gap-1.5">
              <IssuerLogo issuer="tata" size={16} />
              <span className="font-heading font-black text-xs text-[#003366] tracking-wider">
                TATA
              </span>
            </div>
            <div className="flex items-center gap-1 bg-[#f0f4f8] px-1.5 py-0.5 rounded">
              <IssuerLogo issuer="forage" size={14} />
              <span className="font-heading font-extrabold text-xs text-[#1b365d]">Forage</span>
            </div>
          </div>

          <div className="my-auto py-0.5">
            <div className="text-xs font-mono uppercase tracking-wider text-[#52525b] truncate">
              {cert.cardFooterNote}
            </div>
            <div className="font-heading font-extrabold text-xs sm:text-sm text-[#111111] leading-snug truncate">
              {cert.cardHeading}
            </div>
            <div className="text-xs text-[#3f3f46] font-mono truncate">
              {cert.cardSubheading}
              {cert.shortDate ? ` · ${cert.shortDate}` : ''}
            </div>
          </div>

          {cert.cardTasksSummary && (
            <div className="bg-[#f4f4f6] px-2 py-0.5 rounded border border-[#e4e4e7] text-xs text-[#27272a] font-mono flex items-center gap-1">
              <span className="text-blue-700 font-bold" aria-hidden="true">
                ✓
              </span>
              <span className="truncate">{cert.cardTasksSummary}</span>
            </div>
          )}
        </div>
      );

    case 'aws-forage':
      return (
        <div
          className={`relative bg-white border border-[#e0e0e0] rounded-md overflow-hidden flex flex-col justify-between shadow-sm ${compact ? 'p-3 h-36 w-full' : 'p-5 h-64'}`}
        >
          <div
            aria-hidden="true"
            className="absolute top-0 right-0 w-10 h-10 bg-[#ff9900] pointer-events-none opacity-90"
            style={{ clipPath: 'polygon(100% 0, 0 0, 100% 100%)' }}
          />

          <div className="flex items-center justify-between border-b border-[#f0f0f0] pb-1.5">
            <div className="flex items-center gap-1.5">
              <IssuerLogo issuer="aws" size={18} />
              <span className="text-[#232f3e] font-extrabold text-xs font-sans">AWS</span>
            </div>
            <div className="flex items-center gap-1 bg-[#fff8e7] px-1.5 py-0.5 rounded pr-3">
              <IssuerLogo issuer="forage" size={13} />
              <span className="font-heading font-extrabold text-xs text-[#1b365d]">Forage</span>
            </div>
          </div>

          <div className="my-auto py-0.5">
            <div className="text-xs font-mono uppercase tracking-wider text-[#52525b] truncate">
              {cert.cardFooterNote}
            </div>
            <div className="font-heading font-extrabold text-xs sm:text-sm text-[#111111] leading-snug truncate">
              {cert.cardHeading}
            </div>
            <div className="text-xs text-[#3f3f46] font-mono truncate">
              {cert.cardSubheading}
              {cert.shortDate ? ` · ${cert.shortDate}` : ''}
            </div>
          </div>

          {cert.cardTasksSummary && (
            <div className="bg-[#fff9ef] px-2 py-0.5 rounded border border-[#ffe0b2] text-xs text-[#5d4037] font-mono flex items-center gap-1">
              <span className="text-amber-700 font-bold" aria-hidden="true">
                ✓
              </span>
              <span className="truncate">{cert.cardTasksSummary}</span>
            </div>
          )}
        </div>
      );

    case 'hackerrank':
      return (
        <div
          className={`relative bg-[#fcfcfc] border-2 border-[#16843c]/50 rounded-md overflow-hidden flex flex-col justify-between text-center shadow-sm ${compact ? 'p-3 h-36 w-full' : 'p-5 h-64'}`}
        >
          <div className="flex items-center justify-between border-b border-[#e8f5e9] pb-1.5">
            <div className="flex items-center gap-1.5">
              <IssuerLogo issuer="hackerrank" size={16} />
              <span className="font-sans font-bold text-xs text-[#0e6b2f]">{cert.issuer}</span>
            </div>
            {cert.cardStatusText && (
              <span className="text-xs font-mono font-bold text-[#0e6b2f] bg-[#e8f5e9] px-1.5 py-0.5 rounded shrink-0">
                {cert.cardStatusText}
              </span>
            )}
          </div>

          <div className="flex flex-col items-center my-auto py-0.5">
            <div className="font-serif italic text-xs text-[#3f3f46] leading-tight">
              {cert.cardSubheading}
            </div>
            <div className="bg-[#111111] text-white font-mono font-bold text-xs px-3 py-0.5 rounded my-1 tracking-wider">
              {cert.cardHeading}
            </div>
            {cert.shortDate && (
              <div className="text-xs font-mono text-[#3f3f46] leading-tight">{cert.shortDate}</div>
            )}
          </div>

          <div className="pt-1 border-t border-[#e0e0e0] flex items-center justify-between gap-2 text-xs font-mono text-[#3f3f46]">
            <span className="truncate">ID: {cert.displayId}</span>
            <span className="font-bold text-[#0e6b2f] shrink-0">{cert.cardFooterNote}</span>
          </div>
        </div>
      );

    case 'tcsion':
      return (
        <div
          className={`relative bg-white border border-[#c4c4c8] rounded-md overflow-hidden flex flex-col justify-between shadow-sm ${compact ? 'p-0 h-36 w-full' : 'p-0 h-64'}`}
        >
          <div className="bg-gradient-to-r from-[#004a80] via-[#0066a4] to-[#004a80] text-white px-3 py-2 flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <IssuerLogo issuer="tcs" size={16} />
              <span className="font-heading font-black text-xs tracking-wider">
                tcs <span className="text-cyan-200 font-normal">iON</span>
              </span>
            </div>
            <div className="font-heading font-bold text-xs tracking-widest uppercase bg-white/20 px-1.5 py-0.5 rounded shrink-0">
              TATA
            </div>
          </div>

          <div className="px-2 py-1 text-center my-auto">
            <div className="font-serif font-bold text-xs text-[#111111] leading-tight">
              {cert.cardFooterNote}
            </div>
            <div className="font-heading font-extrabold text-xs sm:text-sm text-[#004a80] mt-0.5 leading-tight truncate">
              {cert.cardHeading}
            </div>
            <div className="text-xs text-[#3f3f46] font-mono truncate">{cert.cardSubheading}</div>
          </div>

          <div className="px-3 py-1 bg-[#f4f7fa] border-t border-[#e2e8f0] flex items-center justify-between gap-2 text-xs font-mono text-[#334155]">
            <span className="truncate">ID: {cert.displayId}</span>
            {cert.cardStatusText && (
              <span className="font-bold text-[#004a80] shrink-0">{cert.cardStatusText}</span>
            )}
          </div>
        </div>
      );

    default:
      return null;
  }
};
