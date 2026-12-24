import React, { useState, useEffect } from 'react';

export type IssuerType = 'microsoft' | 'google' | 'tcs' | 'tata' | 'hackerrank' | 'forage' | 'aws' | 'azure';

interface IssuerLogoProps {
  issuer: IssuerType | string;
  className?: string;
  size?: number;
  showText?: boolean;
}

export const IssuerLogo: React.FC<IssuerLogoProps> = ({
  issuer,
  className = 'w-6 h-6',
  size = 24,
  showText = false
}) => {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [issuer]);

  const normalized = issuer.toLowerCase();

  // CDN logo sources with transparent SVG support
  const getCdnUrl = (type: string) => {
    switch (type) {
      case 'microsoft':
      case 'azure':
        return 'https://api.iconify.design/logos:microsoft-icon.svg';
      case 'google':
      case 'google for education':
      case 'gemini':
        return 'https://api.iconify.design/logos:google-icon.svg';
      case 'hackerrank':
        return 'https://api.iconify.design/simple-icons:hackerrank.svg?color=%2300EA64';
      case 'tcs':
      case 'tata':
      case 'tata consultancy services':
      case 'tcsion':
        return 'https://api.iconify.design/simple-icons:tata.svg?color=%23003366';
      case 'forage':
      case 'tata-forage':
        return 'https://cdn.simpleicons.org/forage/1B365D';
      case 'aws':
      case 'aws-forage':
      case 'amazon web services':
        return 'https://api.iconify.design/logos:aws.svg';
      default:
        return null;
    }
  };

  const cdnUrl = getCdnUrl(normalized);

  // If CDN image loads cleanly, render it; otherwise fall back to crisp inline SVG
  if (cdnUrl && !imgError) {
    return (
      <div className={`inline-flex items-center gap-2 ${className}`}>
        <img
          src={cdnUrl}
          alt={`${issuer} logo`}
          width={size}
          height={size}
          className="object-contain inline-block shrink-0"
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          style={{ width: `${size}px`, height: `${size}px` }}
        />
        {showText && <span className="font-semibold text-xs text-inherit capitalize">{issuer}</span>}
      </div>
    );
  }

  // Pure SVG Renderers as guaranteed fallback
  const renderFallbackSvg = () => {
    if (normalized.includes('microsoft') || normalized.includes('azure')) {
      return (
        <svg viewBox="0 0 23 23" width={size} height={size} className="shrink-0">
          <path fill="#f35325" d="M1 1h10v10H1z"/>
          <path fill="#81bc06" d="M12 1h10v10H12z"/>
          <path fill="#05a6f0" d="M1 12h10v10H1z"/>
          <path fill="#ffba08" d="M12 12h10v10H12z"/>
        </svg>
      );
    }

    if (normalized.includes('google') || normalized.includes('gemini')) {
      return (
        <svg viewBox="0 0 24 24" width={size} height={size} className="shrink-0">
          <path
            fill="#4285F4"
            d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
          />
          <path
            fill="#34A853"
            d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
          />
          <path
            fill="#FBBC05"
            d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
          />
          <path
            fill="#EA4335"
            d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
          />
        </svg>
      );
    }

    if (normalized.includes('hackerrank')) {
      return (
        <svg viewBox="0 0 24 24" width={size} height={size} className="shrink-0">
          <path
            fill="#00EA64"
            d="M12 0L1.6 6v12L12 24l10.4-6V6L12 0zm3.8 15.6h-2.1v-3.2h-3.4v3.2H8.2V8.4h2.1v3.2h3.4V8.4h2.1v7.2z"
          />
        </svg>
      );
    }

    if (normalized.includes('tcs') || normalized.includes('tata')) {
      return (
        <svg viewBox="0 0 24 24" width={size} height={size} className="shrink-0">
          <rect width="24" height="24" rx="4" fill="#003366" />
          <path
            d="M5 8h14v2.5h-5.5V18h-3V10.5H5V8z"
            fill="#FFFFFF"
          />
        </svg>
      );
    }

    if (normalized.includes('aws') || normalized.includes('amazon')) {
      return (
        <svg viewBox="0 0 24 24" width={size} height={size} className="shrink-0">
          <path
            fill="#FF9900"
            d="M6.8 13.5c-.7 0-1.3-.2-1.8-.7-.4-.5-.7-1.1-.7-1.9 0-.9.3-1.6.8-2.1.5-.5 1.3-.8 2.3-.8.8 0 1.5.2 2 .5v-.6c0-.5-.2-1-.5-1.3-.3-.3-.8-.5-1.4-.5-.5 0-1 .1-1.5.4-.4.2-.8.6-1 1l-1.3-1c.4-.6.9-1.1 1.6-1.5.7-.4 1.5-.6 2.4-.6 1.2 0 2.2.4 2.8 1.1.7.7 1 1.7 1 3v4.6h-1.8v-1.1c-.5.9-1.5 1.5-2.8 1.6zm.5-1.6c.5 0 1-.2 1.4-.5.4-.4.6-.8.6-1.4v-.8c-.4-.3-1-.5-1.7-.5-.6 0-1.1.2-1.4.5-.3.3-.5.7-.5 1.2 0 .5.1.9.4 1.2.4.2.8.3 1.2.3z"
          />
          <path
            fill="#232F3E"
            d="M18.8 17.5c-3.7 2.3-8.8 2.5-12.7.7-.3-.1-.5-.5-.3-.8.2-.3.6-.3.9-.2 3.5 1.6 8.2 1.4 11.6-.7.4-.2.8.1.9.4.1.4-.1.6-.4.6z"
          />
        </svg>
      );
    }

    if (normalized.includes('forage')) {
      return (
        <svg viewBox="0 0 24 24" width={size} height={size} className="shrink-0">
          <path
            fill="#1B365D"
            d="M4 4h16v3.5H8v3h10v3.5H8V20H4V4z"
          />
        </svg>
      );
    }

    return (
      <div
        className="rounded-sm bg-[#111111] text-white font-mono font-bold flex items-center justify-center text-[10px] shrink-0"
        style={{ width: `${size}px`, height: `${size}px` }}
      >
        {issuer.slice(0, 2).toUpperCase()}
      </div>
    );
  };

  return (
    <div className={`inline-flex items-center gap-2 ${className}`}>
      {renderFallbackSvg()}
      {showText && <span className="font-semibold text-xs text-inherit capitalize">{issuer}</span>}
    </div>
  );
};
