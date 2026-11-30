import React, { useId } from 'react';

interface CamoLogoProps {
  variant?: 'default' | 'light';
  className?: string;
}

export const CamoLogo: React.FC<CamoLogoProps> = ({
  variant = 'default',
  className = '',
}) => {
  const uid = useId().replace(/:/g, '');
  const patternId = `camo-stencil-${variant}-${uid}`;
  const filterId = `stencil-rough-${uid}`;
  const strokeColor = variant === 'light' ? '#efece4' : '#1b1d17';

  return (
    <svg
      viewBox="0 0 256 44"
      className={`h-8 sm:h-9 w-auto select-none ${className}`}
      role="img"
      aria-label="UNIFORM STEP"
      style={{ direction: 'ltr' }}
    >
      <defs>
        {/* Olive / Khaki / Black Camouflage Paint Pattern */}
        <pattern
          id={patternId}
          width="64"
          height="44"
          patternUnits="userSpaceOnUse"
        >
          <rect
            width="64"
            height="44"
            fill={variant === 'light' ? '#95a16e' : '#4a5a2a'}
          />
          {/* Khaki tan shapes */}
          <path
            d="M-4 6 C10 1, 20 14, 34 7 C44 2, 54 10, 68 5 L68 20 C52 24, 42 15, 28 21 C15 26, 4 17, -4 22 Z"
            fill={variant === 'light' ? '#c5bd93' : '#9c9268'}
          />
          {/* Deep olive shapes */}
          <path
            d="M6 26 C18 20, 30 34, 44 25 C54 19, 60 28, 68 32 L68 46 L-4 46 L-4 32 Z"
            fill={variant === 'light' ? '#586634' : '#3f4a22'}
          />
          {/* Charcoal black camo patches */}
          <ellipse
            cx="17"
            cy="15"
            rx="8.5"
            ry="4.2"
            transform="rotate(-14 17 15)"
            fill="#1f211c"
          />
          <ellipse
            cx="47"
            cy="33"
            rx="9"
            ry="4.5"
            transform="rotate(11 47 33)"
            fill="#1b1d18"
          />
          <circle cx="52" cy="11" r="3.5" fill="#2c331a" />
        </pattern>

        {/* Slightly rough distressed stencil edge filter */}
        <filter id={filterId} x="-4%" y="-10%" width="108%" height="120%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.16"
            numOctaves="2"
            result="noise"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="noise"
            scale="1.15"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      </defs>

      <g filter={`url(#${filterId})`}>
        <text
          x="128"
          y="33"
          textAnchor="middle"
          fill={`url(#${patternId})`}
          stroke={strokeColor}
          strokeWidth="1.3"
          paintOrder="stroke fill"
          style={{
            fontFamily: "'Oswald', 'Cairo', sans-serif",
            fontWeight: 700,
            fontSize: '33px',
            letterSpacing: '0.07em',
          }}
        >
          UNIFORM STEP
        </text>
      </g>
    </svg>
  );
};
