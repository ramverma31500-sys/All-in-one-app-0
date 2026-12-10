import React from 'react';

interface MyMusicIconProps {
  className?: string;
  variant?: 'badge' | 'glyph';
}

/**
 * Custom My Music emblem matching the ALL IN ONE APP lime-and-charcoal visual language.
 */
export const MyMusicIcon: React.FC<MyMusicIconProps> = ({
  className = 'h-6 w-6',
  variant = 'glyph',
}) => {
  if (variant === 'badge') {
    return (
      <svg
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="myMusicBadgeGrad" x1="6" y1="6" x2="58" y2="58" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="var(--aio-accent-200)" />
            <stop offset="55%" stopColor="var(--aio-accent-400)" />
            <stop offset="100%" stopColor="var(--aio-accent-600)" />
          </linearGradient>
        </defs>
        <rect x="4" y="4" width="56" height="56" rx="18" fill="url(#myMusicBadgeGrad)" />
        {/* Subtle vinyl groove arcs */}
        <circle cx="32" cy="32" r="21" stroke="#111311" strokeOpacity="0.12" strokeWidth="1.75" />
        <circle cx="32" cy="32" r="15.5" stroke="#111311" strokeOpacity="0.1" strokeWidth="1.5" />
        {/* Crisp beamed music note */}
        <path
          d="M27 38.5V22.5C27 21.1 27.95 19.9 29.3 19.55L41.8 16.4C43.65 15.95 45.4 17.35 45.4 19.25V34.5"
          stroke="#111311"
          strokeWidth="3.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M27 26.2L45.4 21.6"
          stroke="#111311"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <circle cx="22.5" cy="40.5" r="5" fill="#111311" />
        <circle cx="40.9" cy="36.5" r="5" fill="#111311" />
        <circle cx="22.5" cy="40.5" r="1.5" fill="var(--aio-accent-300)" />
        <circle cx="40.9" cy="36.5" r="1.5" fill="var(--aio-accent-300)" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle
        cx="12"
        cy="12"
        r="9.5"
        stroke="currentColor"
        strokeOpacity="0.28"
        strokeWidth="1.6"
      />
      <path
        d="M9.5 15.7V8.4C9.5 7.75 9.95 7.18 10.58 7.02L15.65 5.75C16.52 5.53 17.35 6.19 17.35 7.08V13.8"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M9.5 10.3L17.35 8.35"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
      <circle cx="7.4" cy="16.2" r="2.35" fill="currentColor" />
      <circle cx="15.25" cy="14.4" r="2.35" fill="currentColor" />
    </svg>
  );
};
