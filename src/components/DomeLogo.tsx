import React from 'react';

interface DomeLogoProps {
  variant?: 'light' | 'dark';
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export const DomeLogo: React.FC<DomeLogoProps> = ({
  variant = 'light',
  className = '',
  size = 'md',
}) => {
  const sizes = {
    sm: 'h-9',
    md: 'h-12',
    lg: 'h-16',
  };

  const wordColor = variant === 'light' ? '#111915' : '#FAF8F3';
  const aromaColor = variant === 'light' ? '#0B4D21' : '#DFC080';
  const crescentColor = variant === 'light' ? '#08170E' : '#04140C';

  return (
    <div
      dir="ltr"
      className={`inline-flex items-center select-none ${sizes[size]} ${className}`}
      aria-label="Dome Aroma"
    >
      <svg
        viewBox="0 0 360 155"
        className="h-full w-auto overflow-visible"
        role="img"
        aria-label="Dome Aroma Logo"
      >
        <defs>
          <radialGradient id={`domeGrad-${variant}`} cx="44%" cy="32%" r="68%">
            <stop offset="0%" stopColor="#4BC852" />
            <stop offset="45%" stopColor="#168329" />
            <stop offset="85%" stopColor="#084C17" />
            <stop offset="100%" stopColor="#042E0D" />
          </radialGradient>
        </defs>

        {/* D */}
        <text
          x="16"
          y="96"
          fill={wordColor}
          fontFamily="Georgia, 'Times New Roman', serif"
          fontWeight="700"
          fontSize="102"
          letterSpacing="-2"
        >
          D
        </text>

        {/* Sculpted Green Dome (replaces 'o') */}
        <g transform="translate(94, 29)">
          <path
            d="M 2 64 C 2 24, 26 2, 54 2 C 82 2, 106 24, 106 64 Q 54 55 2 64 Z"
            fill={`url(#domeGrad-${variant})`}
          />
          {/* Subtle inner dome horizon crescent matching original emblem */}
          <path
            d="M 14 55 Q 54 39 94 55 Q 54 47 14 55 Z"
            fill={crescentColor}
            opacity="0.88"
          />
          {/* Specular satin rim for depth on dark mode */}
          {variant === 'dark' && (
            <path
              d="M 2 64 C 2 24, 26 2, 54 2 C 82 2, 106 24, 106 64"
              fill="none"
              stroke="#C5A25D"
              strokeWidth="1.2"
              opacity="0.45"
            />
          )}
        </g>

        {/* me */}
        <text
          x="202"
          y="96"
          fill={wordColor}
          fontFamily="Georgia, 'Times New Roman', serif"
          fontWeight="700"
          fontSize="94"
          letterSpacing="-2"
        >
          me
        </text>

        {/* Aroma italic serif */}
        <text
          x="184"
          y="142"
          textAnchor="middle"
          fill={aromaColor}
          fontFamily="Georgia, 'Times New Roman', serif"
          fontStyle="italic"
          fontWeight="700"
          fontSize="44"
          letterSpacing="1.5"
        >
          Aroma
        </text>
      </svg>
    </div>
  );
};

export const DomeMark: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 110 72" className={className} aria-hidden="true">
    <defs>
      <radialGradient id="domeMarkGrad" cx="42%" cy="30%" r="70%">
        <stop offset="0%" stopColor="#4BC852" />
        <stop offset="50%" stopColor="#168329" />
        <stop offset="100%" stopColor="#04330F" />
      </radialGradient>
    </defs>
    <path
      d="M 3 66 C 3 25, 27 3, 55 3 C 83 3, 107 25, 107 66 Q 55 57 3 66 Z"
      fill="url(#domeMarkGrad)"
    />
    <path
      d="M 15 57 Q 55 41 95 57 Q 55 49 15 57 Z"
      fill="#06190C"
      opacity="0.85"
    />
  </svg>
);
