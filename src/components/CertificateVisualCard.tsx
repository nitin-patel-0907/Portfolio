import React from 'react';
import { Certificate } from '../types';
import { IssuerLogo } from './IssuerLogo';

interface CertificateVisualCardProps {
  cert: Certificate;
  compact?: boolean;
}

export const CertificateVisualCard: React.FC<CertificateVisualCardProps> = ({ cert, compact = false }) => {
  const geminiGradId = React.useId();

  switch (cert.badgeType) {
    case 'azure':
      return (
        <div className={`relative bg-gradient-to-b from-[#0a192f] to-[#040d1a] border-2 border-[#0078d4] text-white rounded-md overflow-hidden flex flex-col items-center justify-between text-center shadow-md ${compact ? 'p-3 h-36 w-full' : 'p-5 h-64'}`}>
          {/* Top Logo Bar */}
          <div className="w-full flex items-center justify-between px-1">
            <div className="flex items-center gap-1.5 bg-white/10 px-2 py-0.5 rounded backdrop-blur-xs">
              <IssuerLogo issuer="microsoft" size={14} />
              <span className="font-sans font-bold text-[10px] tracking-wide text-white">Microsoft</span>
            </div>
            <div className="flex items-center gap-1 text-[9.5px] font-mono text-blue-300 font-bold">
              <span>AZ-900</span>
            </div>
          </div>

          {/* Azure Badge Shield */}
          <div className="relative flex flex-col items-center my-auto">
            <svg viewBox="0 0 200 240" className={`${compact ? 'w-16 h-20' : 'w-28 h-34'} drop-shadow-[0_4px_10px_rgba(0,120,212,0.4)]`}>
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
              <text x="100" y="58" textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="bold" fontFamily="sans-serif" letterSpacing="1">
                Microsoft
              </text>
              <text x="100" y="74" textAnchor="middle" fill="#b9d9eb" fontSize="9.5" fontWeight="600" fontFamily="sans-serif" letterSpacing="1.5">
                CERTIFIED
              </text>
              <path
                d="M 10,92 L 190,92 L 175,138 L 25,138 Z"
                fill="#ffffff"
                stroke="#002456"
                strokeWidth="2"
              />
              <text x="100" y="112" textAnchor="middle" fill="#002456" fontSize="14" fontWeight="900" fontFamily="sans-serif" letterSpacing="0.8">
                AZURE
              </text>
              <text x="100" y="130" textAnchor="middle" fill="#002456" fontSize="11" fontWeight="800" fontFamily="sans-serif" letterSpacing="0.5">
                FUNDAMENTALS
              </text>
              <polygon
                points="100,154 106,172 125,172 109,183 115,201 100,190 85,201 91,183 75,172 94,172"
                fill="#ffffff"
              />
            </svg>
          </div>

          <div className="font-mono text-[9.5px] text-blue-200 font-bold tracking-wider">
            Verified Cloud Credential
          </div>
        </div>
      );

    case 'gemini':
      return (
        <div className={`relative bg-white border border-[#dadce0] rounded-md overflow-hidden flex flex-col justify-between shadow-sm text-center ${compact ? 'p-3 h-36 w-full' : 'p-5 h-64'}`}>
          <div className="flex items-center justify-between border-b border-[#f1f3f4] pb-1.5">
            <div className="flex items-center gap-1.5">
              <IssuerLogo issuer="google" size={16} />
              <span className="font-sans font-semibold text-[11px] text-[#5f6368]">Google for Education</span>
            </div>
            <span className="text-[9px] font-mono font-bold text-[#1a73e8] bg-[#e8f0fe] px-1.5 py-0.5 rounded">
              Verified
            </span>
          </div>

          <div className="flex flex-col items-center my-auto py-1">
            <svg viewBox="0 0 60 60" className={`${compact ? 'w-7 h-7' : 'w-10 h-10'} mb-1`}>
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
              Gemini Certified Student
            </h4>
            <span className="inline-block bg-[#1a73e8] text-white text-[8.5px] font-bold uppercase tracking-widest px-2 py-0.2 rounded-full my-0.5">
              University
            </span>
          </div>

          <div className="pt-1.5 border-t border-[#f1f3f4] flex items-center justify-between text-[8.5px] font-mono text-[#5f6368]">
            <span>Valid: 2025–2028</span>
            <span className="font-bold text-[#1a73e8]">ID: 170010882</span>
          </div>
        </div>
      );

    case 'tata-forage':
      return (
        <div className={`relative bg-white border border-[#e0e0e0] rounded-md overflow-hidden flex flex-col justify-between shadow-sm ${compact ? 'p-3 h-36 w-full' : 'p-5 h-64'}`}>
          <div className="flex items-center justify-between border-b border-[#f0f0f0] pb-1.5">
            <div className="flex items-center gap-1.5">
              <IssuerLogo issuer="tata" size={16} />
              <span className="font-heading font-black text-xs text-[#003366] tracking-wider">TATA</span>
            </div>
            <div className="flex items-center gap-1 bg-[#f0f4f8] px-1.5 py-0.5 rounded">
              <IssuerLogo issuer="forage" size={14} />
              <span className="font-heading font-extrabold text-[10px] text-[#1b365d]">Forage</span>
            </div>
          </div>

          <div className="my-auto py-1">
            <div className="text-[8.5px] font-mono uppercase tracking-wider text-[#757575]">
              Certificate of Completion
            </div>
            <div className="font-heading font-extrabold text-xs sm:text-sm text-[#111111] leading-snug my-0.5">
              GenAI Powered Data Analytics
            </div>
            <div className="text-[8.5px] text-[#555555] font-mono">
              Job Simulation • Dec 25, 2025
            </div>
          </div>

          <div className="bg-[#f9f9fb] p-1.5 rounded border border-[#eee] text-[8px] text-[#444] font-mono flex items-center gap-1">
            <span className="text-blue-600 font-bold">✓</span>
            <span className="truncate">Risk profiling & AI delinquency prediction</span>
          </div>
        </div>
      );

    case 'aws-forage':
      return (
        <div className={`relative bg-white border border-[#e0e0e0] rounded-md overflow-hidden flex flex-col justify-between shadow-sm ${compact ? 'p-3 h-36 w-full' : 'p-5 h-64'}`}>
          <div className="absolute top-0 right-0 w-12 h-12 bg-[#ff9900] pointer-events-none opacity-90" style={{ clipPath: 'polygon(100% 0, 0 0, 100% 100%)' }} />

          <div className="flex items-center justify-between border-b border-[#f0f0f0] pb-1.5">
            <div className="flex items-center gap-1.5">
              <IssuerLogo issuer="aws" size={18} />
              <span className="text-[#232f3e] font-extrabold text-[11px] font-sans">AWS</span>
            </div>
            <div className="flex items-center gap-1 bg-[#fff8e7] px-1.5 py-0.5 rounded pr-3">
              <IssuerLogo issuer="forage" size={13} />
              <span className="font-heading font-extrabold text-[10px] text-[#1b365d]">Forage</span>
            </div>
          </div>

          <div className="my-auto py-1">
            <div className="text-[8.5px] font-mono uppercase tracking-wider text-[#757575]">
              Certificate of Completion
            </div>
            <div className="font-heading font-extrabold text-xs sm:text-sm text-[#111111] leading-snug my-0.5">
              Solutions Architecture
            </div>
            <div className="text-[8.5px] text-[#555555] font-mono">
              Practical Simulation • Dec 25, 2025
            </div>
          </div>

          <div className="bg-[#fff9ef] p-1.5 rounded border border-[#ffe0b2] text-[8px] text-[#6d4c41] font-mono flex items-center gap-1">
            <span className="text-amber-600 font-bold">✓</span>
            <span className="truncate">Designing scalable hosting architecture</span>
          </div>
        </div>
      );

    case 'hackerrank':
      return (
        <div className={`relative bg-[#fcfcfc] border-2 border-[#1ba94c]/40 rounded-md overflow-hidden flex flex-col justify-between text-center shadow-sm ${compact ? 'p-3 h-36 w-full' : 'p-5 h-64'}`}>
          <div className="flex items-center justify-between border-b border-[#e8f5e9] pb-1.5">
            <div className="flex items-center gap-1.5">
              <IssuerLogo issuer="hackerrank" size={16} />
              <span className="font-sans font-bold text-[11px] text-[#1ba94c]">HackerRank</span>
            </div>
            <span className="text-[8.5px] font-mono font-bold text-[#1ba94c] bg-[#e8f5e9] px-1.5 py-0.5 rounded">
              Verified
            </span>
          </div>

          <div className="flex flex-col items-center my-auto py-1">
            <div className="font-serif italic text-[9.5px] text-[#555]">
              Certificate of Accomplishment
            </div>
            <div className="bg-[#111111] text-white font-mono font-bold text-[10px] px-3 py-0.5 rounded my-1 tracking-wider">
              Python (Basic)
            </div>
            <div className="text-[8.5px] font-mono text-[#666]">
              Earned: 25 Dec, 2025
            </div>
          </div>

          <div className="pt-1.5 border-t border-[#e0e0e0] flex items-center justify-between text-[8px] font-mono text-[#555]">
            <span>ID: F6C84DC743F9</span>
            <span className="font-bold text-[#1ba94c]">Passed Assessment</span>
          </div>
        </div>
      );

    case 'tcsion':
      return (
        <div className={`relative bg-white border border-[#c4c4c8] rounded-md overflow-hidden flex flex-col justify-between shadow-sm ${compact ? 'p-0 h-36 w-full' : 'p-0 h-64'}`}>
          <div className="bg-gradient-to-r from-[#004a80] via-[#0066a4] to-[#004a80] text-white px-3 py-2 flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <IssuerLogo issuer="tcs" size={16} />
              <span className="font-heading font-black text-[11px] tracking-wider">
                tcs <span className="text-cyan-300 font-normal">iON</span>
              </span>
            </div>
            <div className="font-heading font-bold text-[9px] tracking-widest uppercase bg-white/20 px-1.5 py-0.5 rounded">
              TATA
            </div>
          </div>

          <div className="p-2 text-center my-auto">
            <div className="font-serif font-bold text-[9.5px] text-[#111111]">
              Certificate of Achievement
            </div>
            <div className="font-heading font-extrabold text-xs text-[#004a80] mt-0.5">
              TCS iON Career Edge
            </div>
            <div className="text-[8.5px] text-[#555] font-mono">
              Young Professional (IT Primer)
            </div>
          </div>

          <div className="px-3 py-1.5 bg-[#f4f7fa] border-t border-[#e2e8f0] flex items-center justify-between text-[8px] font-mono text-[#475569]">
            <span className="truncate">ID: 240640-29679426...</span>
            <span className="font-bold text-[#0066a4] shrink-0">✓ Verified</span>
          </div>
        </div>
      );

    default:
      return null;
  }
};
