import React from 'react';

interface TechIconProps {
  type: string;
  className?: string;
  size?: number;
}

export const TechIcon: React.FC<TechIconProps> = ({ type, className = 'w-10 h-10', size = 40 }) => {
  switch (type.toLowerCase()) {
    case 'python':
      return (
        <svg viewBox="0 0 128 128" width={size} height={size} className={className}>
          <path
            fill="#387EB8"
            d="M63.5 8.2c-29.5 0-27.7 12.8-27.7 12.8l.1 13.2h28.2v4H24.6s-18.4 2.1-18.4 27.6c0 25.5 16 26.5 16 26.5h9.6v-13.4s-.5-16 15.7-16h27.1s14.8.2 14.8-14.4V22.6s2.3-14.4-25.9-14.4zm-14.6 8.3c2.7 0 4.9 2.2 4.9 4.9s-2.2 4.9-4.9 4.9-4.9-2.2-4.9-4.9 2.2-4.9 4.9-4.9z"
          />
          <path
            fill="#FFE052"
            d="M64.5 119.8c29.5 0 27.7-12.8 27.7-12.8l-.1-13.2H63.9v-4h39.5s18.4-2.1 18.4-27.6c0-25.5-16-26.5-16-26.5h-9.6v13.4s.5 16-15.7 16H43.4s-14.8-.2-14.8 14.4v25.5s-2.3 14.4 25.9 14.4zm14.6-8.3c-2.7 0-4.9-2.2-4.9-4.9s2.2-4.9 4.9-4.9 4.9 2.2 4.9 4.9-2.2 4.9-4.9 4.9z"
          />
        </svg>
      );

    case 'sql':
      return (
        <svg
          viewBox="0 0 24 24"
          width={size}
          height={size}
          fill="none"
          stroke="#00758F"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
        >
          <ellipse cx="12" cy="5" rx="9" ry="3" />
          <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" />
          <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
        </svg>
      );

    case 'pandas':
      return (
        <svg viewBox="0 0 128 128" width={size} height={size} className={className}>
          <rect x="22" y="24" width="20" height="80" rx="4" fill="#150458" />
          <rect x="54" y="44" width="20" height="60" rx="4" fill="#FFD43B" />
          <rect x="86" y="24" width="20" height="80" rx="4" fill="#E70488" />
          <circle cx="64" cy="30" r="8" fill="#150458" />
        </svg>
      );

    case 'numpy':
      return (
        <svg viewBox="0 0 128 128" width={size} height={size} className={className}>
          <rect width="128" height="128" rx="16" fill="#4DABCF" />
          <path d="M32 96V32h14l32 44V32h18v64H82L50 52v44H32z" fill="#013243" />
        </svg>
      );

    case 'scikit':
    case 'scikit-learn':
      return (
        <svg viewBox="0 0 128 128" width={size} height={size} className={className}>
          <circle cx="64" cy="64" r="54" fill="#F7931E" />
          <circle cx="64" cy="64" r="28" fill="#3499CD" />
          <circle cx="64" cy="64" r="10" fill="#FFFFFF" />
        </svg>
      );

    case 'git':
      return (
        <svg viewBox="0 0 128 128" width={size} height={size} className={className}>
          <path
            fill="#F05032"
            d="M125.7 57.3L70.7 2.3c-3-3-8-3-11 0L49.3 12.7l13.9 13.9c3.2-1.1 7-.3 9.5 2.2 2.5 2.5 3.3 6.3 2.2 9.5l13.4 13.4c3.2-1.1 7-.3 9.5 2.2 3.6 3.6 3.6 9.4 0 13s-9.4 3.6-13 0c-2.7-2.7-3.4-6.8-2-9.9L81 44.2v29.4c.8.4 1.5.9 2.2 1.6 3.6 3.6 3.6 9.4 0 13s-9.4 3.6-13 0c-3.6-3.6-3.6-9.4 0-13 .9-.9 2-1.5 3.2-1.9V43.5c-1.2-.4-2.3-1-3.2-1.9-2.7-2.7-3.4-6.8-2-9.9L54.3 17.7 2.3 69.7c-3 3-3 8 0 11l55 55c3 3 8 3 11 0l57.4-57.4c3-3 3-8 0-11z"
          />
        </svg>
      );

    case 'javascript':
    case 'js':
      return (
        <svg viewBox="0 0 128 128" width={size} height={size} className={className}>
          <path fill="#F7DF1E" d="M0 0h128v128H0z" />
          <path d="M67.3 102.7c3.3 5.4 7.6 9.5 15.3 9.5 6.4 0 10.5-3.2 10.5-7.6 0-5.3-4.2-7.2-11.3-10.3l-3.9-1.7c-11.2-4.8-18.7-10.8-18.7-23.7 0-11.7 9-20.7 23.2-20.7 10.1 0 17.3 3.6 22.4 12.6l-11.7 7.5c-2.6-4.6-5.4-6.5-10.7-6.5-4.8 0-8 3.1-8 7 0 4.8 3.2 6.8 9.7 9.6l3.9 1.7c13.3 5.7 20.6 11.6 20.6 24.8 0 14.1-11.1 21.6-25.7 21.6-14.4 0-23.7-6.8-28.1-16.7l12.5-7.3zM25 101.4l12.3-7.5c2.4 4.1 4.7 7.3 9.4 7.3 4.9 0 8-2 8-9.8V49.2h15.2v42.4c0 16.4-9.6 23.8-23.4 23.8-12.7 0-19-6.4-21.5-14z" />
        </svg>
      );

    case 'html':
    case 'html5':
      return (
        <svg viewBox="0 0 128 128" width={size} height={size} className={className}>
          <path fill="#E34F26" d="M19.1 115.8L7.4 0h113.2l-11.7 115.8-44.9 12.2z" />
          <path fill="#EF652A" d="M64 117.2l36.8-10 9.8-97.2H64z" />
          <path
            fill="#ECECEC"
            d="M64 51.5H45.8l-1.3-14.3H64V23.7H30.4l3.7 41.3H64zm0 38.2l-.2.1-16.4-4.4-1-11.8H32.8l2.1 23.4 29.1 8.1z"
          />
          <path
            fill="#FFFFFF"
            d="M64 51.5h18.2l-1.7 19.5-16.5 4.5v13.9l29.1-8.1 3.8-43.3H64v13.5zm0-27.8h33.6l1.2-13.5H64v13.5z"
          />
        </svg>
      );

    case 'pytorch':
      return (
        <svg viewBox="0 0 128 128" width={size} height={size} className={className}>
          <path
            fill="#EE4C2C"
            d="M64 12c-28.7 0-52 23.3-52 52 0 18.2 9.4 34.3 23.6 43.6l-3.2-12.8c-10.2-7.5-16.8-19.6-16.8-33.2 0-22.9 18.6-41.6 41.6-41.6 15.6 0 29.2 8.6 36.4 21.4l9.6-9.6C93.4 19.8 79.7 12 64 12z"
          />
          <circle cx="88" cy="40" r="8" fill="#EE4C2C" />
        </svg>
      );

    case 'deeplearning':
      return (
        <svg
          viewBox="0 0 24 24"
          width={size}
          height={size}
          fill="none"
          stroke="#10B981"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
        >
          <circle cx="6" cy="6" r="3" />
          <circle cx="6" cy="18" r="3" />
          <circle cx="18" cy="12" r="3" />
          <path d="M8.5 7.5l7 3M8.5 16.5l7-3" />
        </svg>
      );

    case 'mlops':
      return (
        <svg
          viewBox="0 0 24 24"
          width={size}
          height={size}
          fill="none"
          stroke="#6366F1"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
        >
          <rect x="2" y="2" width="20" height="8" rx="2" />
          <rect x="2" y="14" width="20" height="8" rx="2" />
          <line x1="6" y1="6" x2="6.01" y2="6" />
          <line x1="6" y1="18" x2="6.01" y2="18" />
        </svg>
      );

    case 'fastapi':
      return (
        <svg viewBox="0 0 128 128" width={size} height={size} className={className}>
          <circle cx="64" cy="64" r="56" fill="#059669" />
          <path d="M68 28L36 72h24l-4 28 32-44H64l4-28z" fill="#FFFFFF" />
        </svg>
      );

    case 'azure':
      return (
        <svg viewBox="0 0 96 96" width={size} height={size} className={className}>
          <path d="M35.6 14L8 63.6h23.2l20.4-38.8L35.6 14z" fill="#0089D6" />
          <path
            d="M37.8 63.6L54.4 33.2 60.8 45.4 46.2 73.2 88 73.2 79.2 88.4 24.2 88.4 37.8 63.6z"
            fill="#0072C6"
          />
          <path d="M54.4 33.2l14.4-27.2 19.2 38-12.8 24.4L54.4 33.2z" fill="#0089D6" />
        </svg>
      );

    case 'react':
      return (
        <svg viewBox="0 0 128 128" width={size} height={size} className={className}>
          <g fill="#087EA4">
            <circle cx="64" cy="64" r="10.5" />
            <ellipse cx="64" cy="64" rx="52" ry="20" fill="none" stroke="#087EA4" strokeWidth="6" />
            <ellipse
              cx="64"
              cy="64"
              rx="52"
              ry="20"
              fill="none"
              stroke="#087EA4"
              strokeWidth="6"
              transform="rotate(60 64 64)"
            />
            <ellipse
              cx="64"
              cy="64"
              rx="52"
              ry="20"
              fill="none"
              stroke="#087EA4"
              strokeWidth="6"
              transform="rotate(120 64 64)"
            />
          </g>
        </svg>
      );

    default:
      return (
        <svg
          viewBox="0 0 24 24"
          width={size}
          height={size}
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className={className}
        >
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <path d="M9 9h6M9 15h6M9 12h6" />
        </svg>
      );
  }
};
