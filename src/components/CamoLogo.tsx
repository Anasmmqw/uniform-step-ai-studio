import React from 'react';

interface CamoLogoProps {
  variant?: 'default' | 'light';
  className?: string;
}

export const CamoLogo: React.FC<CamoLogoProps> = ({
  variant = 'default',
  className = '',
}) => {
  const patternId = variant === 'light' ? 'camo-pattern-light' : 'camo-pattern-dark';
  const strokeColor = variant === 'light' ? '#efece4' : '#1e2412';

  return (
    <svg
      viewBox="0 0 245 42"
      className={`h-8 sm:h-9 w-auto select-none ${className}`}
      role="img"
      aria-label="UNIFORM STEP"
      style={{ direction: 'ltr' }}
    >
      <defs>
        <pattern
          id={patternId}
          width="48"
          height="42"
          patternUnits="userSpaceOnUse"
        >
          <rect
            width="48"
            height="42"
            fill={variant === 'light' ? '#8b9968' : '#4a5a2a'}
          />
          <path
            d="M-4 8 C6 2, 16 14, 24 8 C30 4, 38 2, 52 10 L52 24 C40 20, 32 28, 20 22 C10 17, 4 26, -4 20 Z"
            fill={variant === 'light' ? '#a6b385' : '#2f3a1c'}
          />
          <path
            d="M4 28 C12 22, 22 34, 34 26 C40 22, 46 28, 52 34 L52 44 L-4 44 Z"
            fill={variant === 'light' ? '#6e7c4c' : '#6b7a46'}
          />
          <ellipse
            cx="14"
            cy="14"
            rx="7"
            ry="4"
            transform="rotate(-12 14 14)"
            fill={variant === 'light' ? '#cfd8b8' : '#3a4622'}
          />
          <ellipse
            cx="37"
            cy="33"
            rx="8"
            ry="4.5"
            transform="rotate(14 37 33)"
            fill={variant === 'light' ? '#566438' : '#252e15'}
          />
        </pattern>
      </defs>
      <text
        x="122.5"
        y="31"
        textAnchor="middle"
        fill={`url(#${patternId})`}
        stroke={strokeColor}
        strokeWidth="1.25"
        paintOrder="stroke fill"
        style={{
          fontFamily: "'Oswald', 'Cairo', sans-serif",
          fontWeight: 700,
          fontSize: '31px',
          letterSpacing: '0.07em',
        }}
      >
        UNIFORM STEP
      </text>
    </svg>
  );
};
