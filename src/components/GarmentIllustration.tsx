import React, { useId } from 'react';
import { GarmentType, GenderTab } from '../data/catalog';

interface GarmentIllustrationProps {
  type: GarmentType;
  hex: string;
  shadeHex: string;
  stitchHex: string;
  buttonHex: string;
  pipingHex?: string;
  isDark?: boolean;
  gender?: GenderTab;
  className?: string;
}

export const GarmentIllustration: React.FC<GarmentIllustrationProps> = ({
  type,
  hex,
  shadeHex,
  stitchHex,
  buttonHex,
  pipingHex,
  isDark = false,
  gender = 'men',
  className = 'w-full h-full',
}) => {
  const uid = useId().replace(/:/g, '');
  const gradId = `fabric-${uid}`;
  const shadowId = `shadow-${uid}`;
  const isWomen = gender === 'women';
  const outlineColor = isDark ? 'rgba(0,0,0,0.55)' : 'rgba(40,38,34,0.28)';
  const innerHighlight = isDark ? 'rgba(255,255,255,0.09)' : 'rgba(255,255,255,0.38)';

  return (
    <svg
      viewBox="0 0 240 240"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={hex} />
          <stop offset="58%" stopColor={hex} />
          <stop offset="100%" stopColor={shadeHex} />
        </linearGradient>
        <filter id={shadowId} x="-15%" y="-10%" width="130%" height="130%">
          <feDropShadow dx="0" dy="6" stdDeviation="5" floodColor="#1c2017" floodOpacity="0.14" />
        </filter>
      </defs>

      {/* Subtle flat-lay floor shadow ellipse */}
      <ellipse
        cx="120"
        cy={type === 'cap' ? 178 : 214}
        rx={type === 'cap' ? 68 : type === 'trouser' ? 54 : 66}
        ry="7"
        fill="rgba(31,35,27,0.08)"
      />

      {type === 'polo' && (
        <g filter={`url(#${shadowId})`}>
          {/* Inner back neck */}
          <path d="M95 36 Q120 48 145 36 L142 50 L98 50 Z" fill={shadeHex} stroke={outlineColor} strokeWidth="1" />
          {/* Main Polo Body & Short Sleeves */}
          <path
            d={
              isWomen
                ? 'M94 38 L60 48 L32 82 L54 98 L72 78 C73 118 76 146 72 198 C98 203 142 203 168 198 C164 146 167 118 168 78 L186 98 L208 82 L180 48 L146 38 Q120 56 94 38 Z'
                : 'M92 38 L56 48 L26 84 L50 102 L68 82 L68 198 C100 202 140 202 172 198 L172 82 L190 102 L214 84 L184 48 L148 38 Q120 56 92 38 Z'
            }
            fill={`url(#${gradId})`}
            stroke={outlineColor}
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          {/* Subtle torso side drape */}
          <path
            d="M72 82 C75 128 75 162 72 196"
            fill="none"
            stroke={innerHighlight}
            strokeWidth="2"
          />
          {/* Sleeve cuff ribbing */}
          <path d="M29 81 L52 99" stroke={stitchHex} strokeWidth="1.3" strokeDasharray="3 2" />
          <path d="M211 81 L188 99" stroke={stitchHex} strokeWidth="1.3" strokeDasharray="3 2" />
          {/* Collar left & right flaps */}
          <path
            d="M93 38 L108 66 L85 58 L89 41 Z"
            fill={hex}
            stroke={outlineColor}
            strokeWidth="1.3"
            strokeLinejoin="round"
          />
          <path
            d="M147 38 L132 66 L155 58 L151 41 Z"
            fill={shadeHex}
            stroke={outlineColor}
            strokeWidth="1.3"
            strokeLinejoin="round"
          />
          {/* Placket */}
          <rect
            x="114"
            y="53"
            width="12"
            height="43"
            rx="1.5"
            fill={hex}
            stroke={outlineColor}
            strokeWidth="1.1"
          />
          <line x1="117" y1="56" x2="117" y2="93" stroke={stitchHex} strokeWidth="0.9" strokeDasharray="2.5 2" />
          {/* Two Polo Buttons */}
          <circle cx="120" cy="64" r="2.7" fill={buttonHex} stroke={innerHighlight} strokeWidth="0.7" />
          <circle cx="120" cy="80" r="2.7" fill={buttonHex} stroke={innerHighlight} strokeWidth="0.7" />
          {/* Bottom hem stitching */}
          <path
            d={isWomen ? 'M73 191 Q120 196 167 191' : 'M69 191 Q120 195 171 191'}
            fill="none"
            stroke={stitchHex}
            strokeWidth="1.2"
            strokeDasharray="3.5 2.5"
          />
        </g>
      )}

      {type === 'round' && (
        <g filter={`url(#${shadowId})`}>
          {/* Back neck inside */}
          <path d="M90 38 Q120 55 150 38 L148 54 Q120 68 92 54 Z" fill={shadeHex} stroke={outlineColor} strokeWidth="1.1" />
          {/* Main Round-neck T-shirt */}
          <path
            d={
              isWomen
                ? 'M90 38 L58 48 L29 84 L52 100 L70 80 C72 118 76 146 72 199 C100 203 140 203 168 199 C164 146 168 118 170 80 L188 100 L211 84 L182 48 L150 38 Q120 62 90 38 Z'
                : 'M88 38 L54 48 L25 85 L49 103 L67 82 L67 199 C100 203 140 203 173 199 L173 82 L191 103 L215 85 L186 48 L152 38 Q120 61 88 38 Z'
            }
            fill={`url(#${gradId})`}
            stroke={outlineColor}
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          {/* Ribbed crew collar band */}
          <path
            d="M88 38 Q120 63 152 38 Q149 46 145 49 Q120 70 95 49 Q91 46 88 38 Z"
            fill={shadeHex}
            stroke={outlineColor}
            strokeWidth="1.2"
          />
          {/* Shoulder & armhole seams */}
          <path d="M68 50 C70 64 70 74 67 82" fill="none" stroke={stitchHex} strokeWidth="1.1" strokeDasharray="3 2" />
          <path d="M172 50 C170 64 170 74 173 82" fill="none" stroke={stitchHex} strokeWidth="1.1" strokeDasharray="3 2" />
          {/* Sleeve & bottom double-needle seams */}
          <path d="M29 82 L52 99" stroke={stitchHex} strokeWidth="1.2" strokeDasharray="3 2" />
          <path d="M211 82 L188 99" stroke={stitchHex} strokeWidth="1.2" strokeDasharray="3 2" />
          <path d="M68 192 Q120 196 172 192" fill="none" stroke={stitchHex} strokeWidth="1.2" strokeDasharray="3.5 2.5" />
          {/* Subtle fabric fold highlight */}
          <path d="M98 76 C95 114 96 154 94 185" fill="none" stroke={innerHighlight} strokeWidth="2.2" strokeLinecap="round" />
        </g>
      )}

      {type === 'shirt' && (
        <g filter={`url(#${shadowId})`}>
          {/* Inside collar stand */}
          <path d="M96 34 Q120 45 144 34 L142 50 L98 50 Z" fill={shadeHex} stroke={outlineColor} strokeWidth="1" />
          {/* Long sleeve formal shirt silhouette */}
          <path
            d={
              isWomen
                ? 'M95 36 L64 46 L31 152 L47 159 L70 84 C72 122 76 150 72 196 Q120 206 168 196 C164 150 168 122 170 84 L193 159 L209 152 L176 46 L145 36 Q120 52 95 36 Z'
                : 'M94 36 L60 46 L27 154 L45 161 L69 83 L69 196 Q120 207 171 196 L171 83 L195 161 L213 154 L180 46 L146 36 Q120 52 94 36 Z'
            }
            fill={`url(#${gradId})`}
            stroke={outlineColor}
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          {/* Left & Right Cuffs */}
          <path d="M31 143 L47 150 L44 161 L27 154 Z" fill={shadeHex} stroke={outlineColor} strokeWidth="1.1" />
          <path d="M209 143 L193 150 L196 161 L213 154 Z" fill={shadeHex} stroke={outlineColor} strokeWidth="1.1" />
          {/* Center Button Placket */}
          <rect x="115" y="48" width="10" height="151" fill={hex} stroke={outlineColor} strokeWidth="1" />
          <line x1="117" y1="50" x2="117" y2="196" stroke={stitchHex} strokeWidth="0.8" strokeDasharray="2.5 2" />
          {/* Collar wings */}
          <path d="M94 36 L114 55 L93 64 L85 43 Z" fill={hex} stroke={outlineColor} strokeWidth="1.2" strokeLinejoin="round" />
          <path d="M146 36 L126 55 L147 64 L155 43 Z" fill={shadeHex} stroke={outlineColor} strokeWidth="1.2" strokeLinejoin="round" />
          {/* Chest pocket */}
          <path
            d="M135 83 L159 83 L159 107 L147 113 L135 107 Z"
            fill={hex}
            stroke={outlineColor}
            strokeWidth="1.1"
          />
          <line x1="135" y1="89" x2="159" y2="89" stroke={stitchHex} strokeWidth="1" />
          {/* Buttons along placket */}
          {[58, 82, 106, 130, 154, 178].map((cy) => (
            <circle key={cy} cx="120" cy={cy} r="2.3" fill={buttonHex} stroke={outlineColor} strokeWidth="0.6" />
          ))}
        </g>
      )}

      {type === 'cap' && (
        <g filter={`url(#${shadowId})`}>
          {/* Cap Crown (6-panel dome) */}
          <path
            d="M46 132 C46 74 78 52 120 52 C162 52 194 74 194 132 C175 138 148 140 120 140 C92 140 65 138 46 132 Z"
            fill={`url(#${gradId})`}
            stroke={outlineColor}
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          {/* Crown Panel Seams */}
          <path d="M120 52 C118 82 117 110 117 139" fill="none" stroke={stitchHex} strokeWidth="1.2" strokeDasharray="3 2" />
          <path d="M120 52 C92 64 78 96 74 136" fill="none" stroke={stitchHex} strokeWidth="1.1" strokeDasharray="3 2" />
          <path d="M120 52 C148 64 162 96 166 136" fill="none" stroke={stitchHex} strokeWidth="1.1" strokeDasharray="3 2" />
          {/* Top button */}
          <ellipse cx="120" cy="51" rx="6" ry="3.2" fill={shadeHex} stroke={outlineColor} strokeWidth="1.1" />
          {/* Stitched Eyelets */}
          <circle cx="94" cy="76" r="2.3" fill={shadeHex} stroke={stitchHex} strokeWidth="1" />
          <circle cx="146" cy="76" r="2.3" fill={shadeHex} stroke={stitchHex} strokeWidth="1" />
          {/* Structured Curved Visor / Brim */}
          <path
            d="M46 132 C68 122 172 122 194 132 C202 147 190 165 154 169 C130 172 110 172 86 169 C50 165 38 147 46 132 Z"
            fill={shadeHex}
            stroke={outlineColor}
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          {/* Visor Concentric Stitch Lines */}
          <path d="M51 139 C85 130 155 130 189 139" fill="none" stroke={stitchHex} strokeWidth="1" strokeDasharray="3 2" />
          <path d="M56 151 C90 162 150 162 184 151" fill="none" stroke={stitchHex} strokeWidth="1" strokeDasharray="3 2" />
          <path d="M68 161 C98 168 142 168 172 161" fill="none" stroke={innerHighlight} strokeWidth="1.3" />
        </g>
      )}

      {type === 'chef' && (
        <g filter={`url(#${shadowId})`}>
          {/* Mandarin Stand Collar */}
          <path
            d="M94 34 L146 34 L148 48 Q120 55 92 48 Z"
            fill={shadeHex}
            stroke={outlineColor}
            strokeWidth="1.3"
          />
          {/* Double-breasted Chef Jacket Body */}
          <path
            d={
              isWomen
                ? 'M92 46 L59 54 L28 156 L46 162 L69 88 C71 124 75 150 71 196 C100 201 140 201 169 196 C165 150 169 124 171 88 L194 162 L212 156 L181 54 L148 46 Q120 56 92 46 Z'
                : 'M92 46 L56 54 L25 157 L44 164 L68 88 L68 197 C100 201 140 201 172 197 L172 88 L196 164 L215 157 L184 54 L148 46 Q120 56 92 46 Z'
            }
            fill={`url(#${gradId})`}
            stroke={outlineColor}
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          {/* Crossover Double-Breasted Panel Line */}
          <path
            d="M145 48 L138 82 L138 198"
            fill="none"
            stroke={pipingHex || outlineColor}
            strokeWidth={pipingHex ? '2.8' : '1.4'}
          />
          {/* Piping accents if أبيض بيبايب */}
          {pipingHex && (
            <>
              <path d="M94 36 L146 36" stroke={pipingHex} strokeWidth="2.6" />
              <path d="M92 47 Q120 55 148 47" stroke={pipingHex} strokeWidth="2.2" fill="none" />
              <path d="M28 148 L45 155" stroke={pipingHex} strokeWidth="2.4" />
              <path d="M212 148 L195 155" stroke={pipingHex} strokeWidth="2.4" />
            </>
          )}
          {/* Turned French Cuffs */}
          <path d="M29 144 L47 151 L44 164 L25 157 Z" fill={shadeHex} stroke={outlineColor} strokeWidth="1.1" />
          <path d="M211 144 L193 151 L196 164 L215 157 Z" fill={shadeHex} stroke={outlineColor} strokeWidth="1.1" />
          {/* Thermometer / Pen Pocket on left sleeve */}
          <path d="M180 94 L192 98 L188 122 L176 118 Z" fill={shadeHex} stroke={outlineColor} strokeWidth="1" />
          {/* Double row of 5 Chef Stud Buttons */}
          {[72, 97, 122, 147, 172].map((cy) => (
            <React.Fragment key={cy}>
              <circle cx="105" cy={cy} r="3" fill={buttonHex} stroke={innerHighlight} strokeWidth="0.7" />
              <circle cx="131" cy={cy} r="3" fill={buttonHex} stroke={innerHighlight} strokeWidth="0.7" />
            </React.Fragment>
          ))}
        </g>
      )}

      {type === 'coverall' && (
        <g filter={`url(#${shadowId})`}>
          {/* Full Coverall Silhouette */}
          <path
            d="M95 24 L65 32 L34 114 L50 120 L74 66 L74 116 L71 212 L106 212 L117 138 L123 138 L134 212 L169 212 L166 116 L166 66 L190 120 L206 114 L175 32 L145 24 Q120 36 95 24 Z"
            fill={`url(#${gradId})`}
            stroke={outlineColor}
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          {/* Work Collar */}
          <path d="M95 24 L115 41 L94 46 L86 30 Z" fill={hex} stroke={outlineColor} strokeWidth="1.2" />
          <path d="M145 24 L125 41 L146 46 L154 30 Z" fill={shadeHex} stroke={outlineColor} strokeWidth="1.2" />
          {/* Concealed Center Zipper Placket */}
          <rect x="116" y="38" width="8" height="82" fill={shadeHex} stroke={outlineColor} strokeWidth="1" />
          {/* Waistband & Belt Loops */}
          <rect x="74" y="106" width="92" height="10" fill={shadeHex} stroke={outlineColor} strokeWidth="1.1" />
          {[82, 102, 136, 156].map((lx) => (
            <rect key={lx} x={lx} y="105" width="4" height="12" fill={hex} stroke={outlineColor} strokeWidth="0.8" />
          ))}
          {/* Two Utility Chest Pockets with Flaps */}
          <rect x="82" y="57" width="24" height="26" rx="1.5" fill={hex} stroke={outlineColor} strokeWidth="1.1" />
          <path d="M81 57 L107 57 L107 65 L94 69 L81 65 Z" fill={shadeHex} stroke={outlineColor} strokeWidth="1" />
          <circle cx="94" cy="65" r="1.8" fill={buttonHex} />

          <rect x="134" y="57" width="24" height="26" rx="1.5" fill={hex} stroke={outlineColor} strokeWidth="1.1" />
          <path d="M133 57 L159 57 L159 65 L146 69 L133 65 Z" fill={shadeHex} stroke={outlineColor} strokeWidth="1" />
          <circle cx="146" cy="65" r="1.8" fill={buttonHex} />
          {/* Hip pockets & Knee reinforcement seams */}
          <path d="M74 125 L92 142" stroke={stitchHex} strokeWidth="1.1" />
          <path d="M166 125 L148 142" stroke={stitchHex} strokeWidth="1.1" />
          <line x1="74" y1="168" x2="111" y2="168" stroke={stitchHex} strokeWidth="1.1" strokeDasharray="3 2" />
          <line x1="129" y1="168" x2="166" y2="168" stroke={stitchHex} strokeWidth="1.1" strokeDasharray="3 2" />
        </g>
      )}

      {type === 'vest' && (
        <g filter={`url(#${shadowId})`}>
          {/* Inner back collar */}
          <path d="M92 38 Q120 48 148 38 L145 58 L95 58 Z" fill={shadeHex} stroke={outlineColor} strokeWidth="1.1" />
          {/* Sleeveless Utility Vest Body */}
          <path
            d={
              isWomen
                ? 'M92 38 L68 46 C78 72 78 96 67 110 C70 144 74 166 70 198 L170 198 C166 166 170 144 173 110 C162 96 162 72 172 46 L148 38 L120 74 Z'
                : 'M90 38 L64 46 C74 74 74 96 63 112 L63 198 L177 198 L177 112 C166 96 166 74 176 46 L150 38 L120 72 Z'
            }
            fill={`url(#${gradId})`}
            stroke={outlineColor}
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          {/* Center Zipper & Storm Placket */}
          <rect x="116" y="70" width="8" height="128" fill={shadeHex} stroke={outlineColor} strokeWidth="1.1" />
          <line x1="120" y1="72" x2="120" y2="196" stroke={stitchHex} strokeWidth="1" strokeDasharray="2 2" />
          {/* Upper Chest Utility Pockets */}
          <rect x="75" y="92" width="32" height="28" rx="1.5" fill={hex} stroke={outlineColor} strokeWidth="1.1" />
          <path d="M74 92 L108 92 L108 100 L91 104 L74 100 Z" fill={shadeHex} stroke={outlineColor} strokeWidth="1" />
          <circle cx="91" cy="100" r="2" fill={buttonHex} />

          <rect x="133" y="92" width="32" height="28" rx="1.5" fill={hex} stroke={outlineColor} strokeWidth="1.1" />
          <path d="M132 92 L166 92 L166 100 L149 104 L132 100 Z" fill={shadeHex} stroke={outlineColor} strokeWidth="1" />
          <circle cx="149" cy="100" r="2" fill={buttonHex} />
          {/* Lower Cargo Pockets */}
          <rect x="73" y="136" width="36" height="42" rx="2" fill={hex} stroke={outlineColor} strokeWidth="1.1" />
          <path d="M72 136 L110 136 L110 146 L91 151 L72 146 Z" fill={shadeHex} stroke={outlineColor} strokeWidth="1" />
          <circle cx="91" cy="146" r="2" fill={buttonHex} />

          <rect x="131" y="136" width="36" height="42" rx="2" fill={hex} stroke={outlineColor} strokeWidth="1.1" />
          <path d="M130 136 L168 136 L168 146 L149 151 L130 146 Z" fill={shadeHex} stroke={outlineColor} strokeWidth="1" />
          <circle cx="149" cy="146" r="2" fill={buttonHex} />
          {/* Armhole topstitching */}
          <path d="M67 49 C78 75 78 96 67 111" fill="none" stroke={stitchHex} strokeWidth="1.1" strokeDasharray="3 2" />
          <path d="M173 49 C162 75 162 96 173 111" fill="none" stroke={stitchHex} strokeWidth="1.1" strokeDasharray="3 2" />
        </g>
      )}

      {type === 'trouser' && (
        <g filter={`url(#${shadowId})`}>
          {/* Trousers Silhouette */}
          <path
            d={
              isWomen
                ? 'M78 32 L162 32 C168 62 170 86 167 110 L158 206 L128 206 L120 96 L112 206 L82 206 L73 110 C70 86 72 62 78 32 Z'
                : 'M75 32 L165 32 L170 92 L162 206 L128 206 L120 96 L112 206 L78 206 L70 92 Z'
            }
            fill={`url(#${gradId})`}
            stroke={outlineColor}
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          {/* Waistband */}
          <path d="M75 32 L165 32 L166 46 L74 46 Z" fill={shadeHex} stroke={outlineColor} strokeWidth="1.2" />
          {/* Belt loops */}
          {[83, 102, 136, 155].map((lx) => (
            <rect key={lx} x={lx} y="31" width="4.5" height="16" rx="0.8" fill={hex} stroke={outlineColor} strokeWidth="0.9" />
          ))}
          {/* Waist Button & Fly Stitching */}
          <circle cx="120" cy="39" r="3.2" fill={buttonHex} stroke={innerHighlight} strokeWidth="0.7" />
          <path d="M120 46 L120 82 Q120 89 113 91" fill="none" stroke={stitchHex} strokeWidth="1.2" strokeDasharray="3 2" />
          {/* Slanted Side Pockets */}
          <path d="M74 52 L92 80" fill="none" stroke={stitchHex} strokeWidth="1.2" />
          <path d="M166 52 L148 80" fill="none" stroke={stitchHex} strokeWidth="1.2" />
          {/* Crisp Center Leg Creases */}
          <line x1="96" y1="98" x2="94" y2="201" stroke={innerHighlight} strokeWidth="1.6" />
          <line x1="144" y1="98" x2="146" y2="201" stroke={innerHighlight} strokeWidth="1.6" />
          {/* Leg Bottom Hems */}
          <line x1="79" y1="199" x2="111" y2="199" stroke={stitchHex} strokeWidth="1.1" strokeDasharray="3 2" />
          <line x1="129" y1="199" x2="161" y2="199" stroke={stitchHex} strokeWidth="1.1" strokeDasharray="3 2" />
        </g>
      )}
    </svg>
  );
};
