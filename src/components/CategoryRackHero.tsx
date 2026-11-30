import React, { useId } from 'react';
import { CategoryItem, ProductItem } from '../data/catalog';

interface CategoryRackHeroProps {
  category: CategoryItem;
  size?: 'hero' | 'mini';
  className?: string;
}

const WALL_PALETTES = {
  'concrete-grey': {
    top: '#52534f',
    mid: '#434440',
    bottom: '#2d2e2b',
  },
  'olive-green': {
    top: '#505f2f',
    mid: '#3f4a22',
    bottom: '#293115',
  },
  'dark-green-grey': {
    top: '#3e473a',
    mid: '#31392e',
    bottom: '#1f241d',
  },
} as const;

interface HangingGarmentProps {
  type: CategoryItem['garmentType'];
  product: ProductItem;
  railType: CategoryItem['railType'];
  x: number;
  shadowId: string;
}

const HangingGarment: React.FC<HangingGarmentProps> = ({
  type,
  product,
  railType,
  x,
  shadowId,
}) => {
  const hangerColor = railType === 'wood' ? '#9e7c56' : '#8a8d8a';
  const hookStroke = '#b8bab6';
  const outline = product.isDark ? 'rgba(0,0,0,0.65)' : 'rgba(25,25,22,0.35)';

  return (
    <g transform={`translate(${x}, 0)`}>
      {/* Hanger Hook gripping the rail at y=28 */}
      <path
        d="M0 24 C-3 24 -4 28 -1 30 L0 37"
        fill="none"
        stroke={hookStroke}
        strokeWidth="2.1"
        strokeLinecap="round"
      />

      {type === 'cap' ? (
        /* Hanging Cap from metal peg/hook */
        <g filter={`url(#${shadowId})`} transform="translate(0, 39)">
          <circle cx="0" cy="0" r="2.6" fill="#c7c9c5" />
          <path
            d="M-24 22 C-22 2 22 2 24 22 Z"
            fill={product.hex}
            stroke={outline}
            strokeWidth="1.1"
          />
          <path
            d="M0 6 L0 22 M-12 9 L-14 22 M12 9 L14 22"
            stroke={product.stitchHex}
            strokeWidth="0.8"
            fill="none"
          />
          {/* Visor angled down */}
          <path
            d="M-24 22 C-10 18 10 18 24 22 C27 30 20 38 0 39 C-20 38 -27 30 -24 22 Z"
            fill={product.shadeHex}
            stroke={outline}
            strokeWidth="1.1"
          />
        </g>
      ) : type === 'trouser' ? (
        /* Trousers draped over clamp hanger */
        <g filter={`url(#${shadowId})`}>
          {/* Hanger triangle & clamp bar */}
          <path
            d="M0 36 L-26 49 L26 49 Z"
            fill="none"
            stroke={hangerColor}
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <rect x="-26" y="47" width="52" height="4.5" rx="1.5" fill={hangerColor} />
          {/* Draped trouser legs */}
          <path
            d="M-23 51 L23 51 L25 148 L3 148 L0 79 L-3 148 L-25 148 Z"
            fill={product.hex}
            stroke={outline}
            strokeWidth="1.1"
            strokeLinejoin="round"
          />
          <rect x="-23" y="51" width="46" height="6" fill={product.shadeHex} />
          <line x1="-13" y1="68" x2="-13" y2="145" stroke={product.stitchHex} strokeWidth="0.9" opacity="0.55" />
          <line x1="13" y1="68" x2="13" y2="145" stroke={product.stitchHex} strokeWidth="0.9" opacity="0.55" />
        </g>
      ) : (
        /* Hanger shoulders for tops/jackets/coveralls/vests */
        <g filter={`url(#${shadowId})`}>
          <path
            d="M0 36 L-27 51 C-28 53 -25 54 -22 53 L22 53 C25 54 28 53 27 51 Z"
            fill={hangerColor}
            stroke="rgba(0,0,0,0.28)"
            strokeWidth="0.7"
          />

          {(type === 'polo' || type === 'round') && (
            <g>
              <path
                d="M-12 44 L-33 53 L-43 79 L-30 84 L-24 68 L-25 142 C-10 144 10 144 25 142 L24 68 L30 84 L43 79 L33 53 L12 44 Q0 52 -12 44 Z"
                fill={product.hex}
                stroke={outline}
                strokeWidth="1.1"
                strokeLinejoin="round"
              />
              {type === 'polo' ? (
                <>
                  <path d="M-12 44 L-4 57 L-14 54 Z" fill={product.shadeHex} stroke={outline} strokeWidth="0.8" />
                  <path d="M12 44 L4 57 L14 54 Z" fill={product.shadeHex} stroke={outline} strokeWidth="0.8" />
                  <rect x="-2.5" y="52" width="5" height="20" fill={product.shadeHex} />
                </>
              ) : (
                <path d="M-12 44 Q0 55 12 44" fill="none" stroke={product.shadeHex} strokeWidth="2.5" />
              )}
              <line x1="-10" y1="68" x2="-11" y2="135" stroke="rgba(255,255,255,0.08)" strokeWidth="1.5" />
            </g>
          )}

          {type === 'shirt' && (
            <g>
              <path
                d="M-11 43 L-31 52 L-42 122 L-33 125 L-24 72 L-25 142 Q0 146 25 142 L24 72 L33 125 L42 122 L31 52 L11 43 Q0 50 -11 43 Z"
                fill={product.hex}
                stroke={outline}
                strokeWidth="1.1"
                strokeLinejoin="round"
              />
              <path d="M-11 43 L-3 54 L-13 55 Z" fill={product.shadeHex} />
              <path d="M11 43 L3 54 L13 55 Z" fill={product.shadeHex} />
              <line x1="0" y1="50" x2="0" y2="142" stroke={product.stitchHex} strokeWidth="1.1" />
              {[60, 76, 92, 108, 124].map((cy) => (
                <circle key={cy} cx="0" cy={cy} r="1.2" fill={product.buttonHex} />
              ))}
            </g>
          )}

          {type === 'chef' && (
            <g>
              <path
                d="M-11 42 L-32 52 L-42 124 L-33 127 L-24 72 L-25 143 C-8 145 8 145 25 143 L24 72 L33 127 L42 124 L32 52 L11 42 Q0 49 -11 42 Z"
                fill={product.hex}
                stroke={outline}
                strokeWidth="1.1"
                strokeLinejoin="round"
              />
              <rect x="-11" y="40" width="22" height="7" rx="1" fill={product.shadeHex} />
              <path
                d="M10 47 L6 66 L6 143"
                fill="none"
                stroke={product.pipingHex || outline}
                strokeWidth={product.pipingHex ? '2.1' : '1'}
              />
              {product.pipingHex && (
                <line x1="-11" y1="41" x2="11" y2="41" stroke={product.pipingHex} strokeWidth="1.8" />
              )}
              {[60, 76, 92, 108].map((cy) => (
                <React.Fragment key={cy}>
                  <circle cx="-5" cy={cy} r="1.3" fill={product.buttonHex} />
                  <circle cx="4" cy={cy} r="1.3" fill={product.buttonHex} />
                </React.Fragment>
              ))}
            </g>
          )}

          {type === 'coverall' && (
            <g>
              <path
                d="M-11 42 L-30 50 L-40 105 L-32 108 L-22 68 L-23 156 L-4 156 L0 112 L4 156 L23 156 L22 68 L32 108 L40 105 L30 50 L11 42 Q0 49 -11 42 Z"
                fill={product.hex}
                stroke={outline}
                strokeWidth="1.1"
                strokeLinejoin="round"
              />
              <rect x="-22" y="92" width="44" height="5" fill={product.shadeHex} />
              <line x1="0" y1="49" x2="0" y2="92" stroke={product.stitchHex} strokeWidth="1.1" />
              <rect x="-17" y="64" width="11" height="13" fill={product.shadeHex} opacity="0.65" />
              <rect x="6" y="64" width="11" height="13" fill={product.shadeHex} opacity="0.65" />
            </g>
          )}

          {type === 'vest' && (
            <g>
              <path
                d="M-13 44 L-27 51 C-23 66 -23 78 -27 88 L-26 142 L26 142 L27 88 C23 78 23 66 27 51 L13 44 L0 64 Z"
                fill={product.hex}
                stroke={outline}
                strokeWidth="1.1"
                strokeLinejoin="round"
              />
              <line x1="0" y1="64" x2="0" y2="142" stroke={product.shadeHex} strokeWidth="1.8" />
              <rect x="-21" y="78" width="15" height="15" fill={product.shadeHex} opacity="0.7" />
              <rect x="6" y="78" width="15" height="15" fill={product.shadeHex} opacity="0.7" />
              <rect x="-22" y="102" width="17" height="22" fill={product.shadeHex} opacity="0.7" />
              <rect x="5" y="102" width="17" height="22" fill={product.shadeHex} opacity="0.7" />
            </g>
          )}
        </g>
      )}
    </g>
  );
};

export const CategoryRackHero: React.FC<CategoryRackHeroProps> = ({
  category,
  size = 'hero',
  className = '',
}) => {
  const uid = useId().replace(/:/g, '');
  const wallGradId = `wall-grad-${uid}`;
  const noiseId = `wall-noise-${uid}`;
  const shadowId = `garment-shadow-${uid}`;
  const wall = WALL_PALETTES[category.wallVariant];

  // 8 garments spaced evenly across 1080px SVG canvas (slightly tucked away from far right where text sits)
  const positions = [90, 205, 320, 435, 550, 665, 780, 895];
  const isMini = size === 'mini';

  return (
    <div
      className={`relative w-full overflow-hidden select-none ${
        isMini ? 'h-[190px] sm:h-[210px] rounded-xl shadow-sm' : 'h-[200px] sm:h-[220px]'
      } ${className}`}
    >
      {/* Textured Wall + Rail + 8 Hanging Garments SVG Scene */}
      <svg
        viewBox="0 0 1040 220"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 w-full h-full"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={wallGradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={wall.top} />
            <stop offset="55%" stopColor={wall.mid} />
            <stop offset="100%" stopColor={wall.bottom} />
          </linearGradient>

          <filter id={noiseId} x="0%" y="0%" width="100%" height="100%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.72"
              numOctaves="3"
              stitchTiles="stitch"
              result="grain"
            />
            <feColorMatrix
              type="matrix"
              values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.14 0"
            />
          </filter>

          <filter id={shadowId} x="-25%" y="-15%" width="150%" height="150%">
            <feDropShadow
              dx="3"
              dy="8"
              stdDeviation="4.5"
              floodColor="#0c0e09"
              floodOpacity="0.45"
            />
          </filter>
        </defs>

        {/* Wall backdrop */}
        <rect width="1040" height="220" fill={`url(#${wallGradId})`} />
        <rect width="1040" height="220" filter={`url(#${noiseId})`} />

        {/* Subtle wall vertical concrete seams */}
        <line x1="260" y1="0" x2="260" y2="220" stroke="rgba(0,0,0,0.09)" strokeWidth="1" />
        <line x1="580" y1="0" x2="580" y2="220" stroke="rgba(0,0,0,0.09)" strokeWidth="1" />
        <line x1="880" y1="0" x2="880" y2="220" stroke="rgba(0,0,0,0.09)" strokeWidth="1" />

        {/* Overhead rail brackets */}
        <rect x="42" y="10" width="8" height="18" rx="1" fill="#1e201b" />
        <rect x="985" y="10" width="8" height="18" rx="1" fill="#1e201b" />

        {/* Horizontal wooden or metal rail */}
        <rect
          x="18"
          y="25"
          width="1004"
          height="5.5"
          rx="2.5"
          fill={category.railType === 'wood' ? '#8c6945' : '#6c706b'}
        />
        <rect
          x="18"
          y="25"
          width="1004"
          height="1.6"
          rx="1"
          fill={category.railType === 'wood' ? '#b8946d' : '#a8aca7'}
          opacity="0.7"
        />

        {/* 8 Hanging Garments in Category's Exact Product Colors */}
        {[...category.products]
          .filter((p) => p.visible !== false)
          .sort((a, b) => (a.sortOrder ?? 999) - (b.sortOrder ?? 999))
          .slice(0, 8)
          .map((product, idx) => (
            <HangingGarment
              key={product.id}
              type={category.garmentType}
              product={product}
              railType={category.railType}
              x={positions[idx] ?? 90 + idx * 115}
              shadowId={shadowId}
            />
          ))}
      </svg>

      {/* Dark Gradient Overlay for Crisp White Typography */}
      <div
        className="absolute inset-0 bg-gradient-to-t from-black/82 via-black/38 to-black/15"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-l from-black/72 via-black/25 to-transparent"
        aria-hidden="true"
      />

      {/* Lower-Right Bold White Title & Small Grey Subtitle */}
      <div className="relative h-full max-w-7xl mx-auto px-5 sm:px-8 pb-5 sm:pb-6 flex flex-col justify-end items-start text-right">
        <h2
          className={`font-extrabold text-white leading-tight tracking-tight drop-shadow-sm ${
            isMini ? 'text-2xl sm:text-3xl' : 'text-3xl sm:text-4xl lg:text-[42px]'
          }`}
        >
          {category.nameAr}
        </h2>
        <p className="mt-1 text-xs sm:text-sm text-[#d4d2cb] line-clamp-1 max-w-xl">
          {category.shortSubtitleAr}
        </p>
      </div>
    </div>
  );
};
