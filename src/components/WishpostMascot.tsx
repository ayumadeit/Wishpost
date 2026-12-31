import React from 'react';
import { motion } from 'framer-motion';

export type MascotPose =
  | 'waving'
  | 'holding'
  | 'celebrating'
  | 'delivering'
  | 'goodbye'
  | 'oops';

interface WishpostMascotProps {
  pose?: MascotPose;
  className?: string;
  size?: number;
  animate?: boolean;
  label?: string;
}

/**
 * Original 3D clay-style Wishpost envelope mascot.
 * Soft cream envelope body, glossy highlights, burgundy heart wax seal,
 * blushing cheeks, tiny expressive eyes, and stubby arms & legs.
 */
export const WishpostMascot: React.FC<WishpostMascotProps> = ({
  pose = 'waving',
  className = '',
  size = 240,
  animate = true,
  label = 'Wishpost envelope mascot',
}) => {
  const uniqueId = React.useId().replace(/:/g, '');

  const isCelebrating = pose === 'celebrating';
  const isHolding = pose === 'holding';
  const isDelivering = pose === 'delivering';
  const isOops = pose === 'oops';
  const isWaving = pose === 'waving' || pose === 'goodbye';

  return (
    <motion.div
      className={`inline-flex items-center justify-center select-none ${className}`}
      style={{ width: size, height: size }}
      animate={
        animate
          ? isCelebrating
            ? { y: [0, -12, 0], rotate: [0, -3, 3, 0] }
            : isDelivering
              ? { y: [0, -8, 0], rotate: [-4, 2, -4] }
              : { y: [0, -7, 0] }
          : undefined
      }
      transition={
        animate
          ? {
              duration: isCelebrating ? 2.2 : 3.8,
              repeat: Infinity,
              ease: 'easeInOut',
            }
          : undefined
      }
      role="img"
      aria-label={label}
    >
      <svg
        viewBox="0 0 260 260"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full overflow-visible"
      >
        <defs>
          {/* Soft 3D clay body gradient */}
          <linearGradient id={`bodyGrad-${uniqueId}`} x1="50" y1="70" x2="210" y2="205" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFDF8" />
            <stop offset="55%" stopColor="#FFF5E1" />
            <stop offset="100%" stopColor="#EED9B8" />
          </linearGradient>

          {/* Top flap clay gradient */}
          <linearGradient id={`flapGrad-${uniqueId}`} x1="130" y1="68" x2="130" y2="152" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFEFA" />
            <stop offset="60%" stopColor="#FAEED8" />
            <stop offset="100%" stopColor="#EAD2AD" />
          </linearGradient>

          {/* Wax seal glossy gradient */}
          <radialGradient id={`sealGrad-${uniqueId}`} cx="38%" cy="32%" r="65%">
            <stop offset="0%" stopColor="#B8556B" />
            <stop offset="58%" stopColor="#87394A" />
            <stop offset="100%" stopColor="#5D2230" />
          </radialGradient>

          {/* Ambient clay drop shadow */}
          <filter id={`softShadow-${uniqueId}`} x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="8" stdDeviation="8" floodColor="#24222D" floodOpacity="0.16" />
          </filter>

          {/* Inner specular sheen */}
          <linearGradient id={`gloss-${uniqueId}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Ground ambient shadow */}
        <ellipse
          cx="130"
          cy="228"
          rx={isDelivering ? '64' : '74'}
          ry="13"
          fill="#24222D"
          opacity="0.13"
        />

        {/* Celebrating sparkles */}
        {isCelebrating && (
          <g>
            <path d="M40 52 L44 62 L54 66 L44 70 L40 80 L36 70 L26 66 L36 62 Z" fill="#FFE17B" stroke="#24222D" strokeWidth="2.5" strokeLinejoin="round" />
            <path d="M222 46 L225 54 L233 57 L225 60 L222 68 L219 60 L211 57 L219 54 Z" fill="#FF826C" stroke="#24222D" strokeWidth="2.2" strokeLinejoin="round" />
            <circle cx="196" cy="34" r="6" fill="#B8E5D3" stroke="#24222D" strokeWidth="2.2" />
            <circle cx="68" cy="36" r="5" fill="#F6C8D0" stroke="#24222D" strokeWidth="2" />
          </g>
        )}

        {/* Delivering speed lines */}
        {isDelivering && (
          <g stroke="#24222D" strokeWidth="3.5" strokeLinecap="round" opacity="0.45">
            <line x1="16" y1="118" x2="36" y2="118" />
            <line x1="8" y1="138" x2="32" y2="138" />
            <line x1="20" y1="158" x2="38" y2="158" />
          </g>
        )}

        {/* Oops question mark */}
        {isOops && (
          <g transform="translate(194, 42) rotate(12)">
            <circle cx="0" cy="0" r="18" fill="#FFE17B" stroke="#24222D" strokeWidth="3" />
            <text x="0" y="7" textAnchor="middle" fill="#24222D" fontFamily="Fredoka, sans-serif" fontWeight="700" fontSize="22">?</text>
          </g>
        )}

        {/* Stubby Little Legs */}
        <g>
          {/* Left leg */}
          <path
            d={
              isDelivering
                ? 'M100 184 Q88 206 78 214'
                : isCelebrating
                  ? 'M102 184 Q94 206 88 216'
                  : 'M104 184 Q102 204 98 216'
            }
            stroke="#24222D"
            strokeWidth="12"
            strokeLinecap="round"
          />
          <path
            d={
              isDelivering
                ? 'M100 184 Q88 206 78 214'
                : isCelebrating
                  ? 'M102 184 Q94 206 88 216'
                  : 'M104 184 Q102 204 98 216'
            }
            stroke="#87394A"
            strokeWidth="6.5"
            strokeLinecap="round"
          />
          {/* Left foot shoe */}
          <ellipse
            cx={isDelivering ? '75' : isCelebrating ? '85' : '94'}
            cy={isDelivering ? '215' : '218'}
            rx="11"
            ry="6.5"
            fill="#87394A"
            stroke="#24222D"
            strokeWidth="3"
          />

          {/* Right leg */}
          <path
            d={
              isDelivering
                ? 'M158 184 Q170 202 178 212'
                : isCelebrating
                  ? 'M158 184 Q166 206 172 216'
                  : 'M156 184 Q158 204 162 216'
            }
            stroke="#24222D"
            strokeWidth="12"
            strokeLinecap="round"
          />
          <path
            d={
              isDelivering
                ? 'M158 184 Q170 202 178 212'
                : isCelebrating
                  ? 'M158 184 Q166 206 172 216'
                  : 'M156 184 Q158 204 162 216'
            }
            stroke="#87394A"
            strokeWidth="6.5"
            strokeLinecap="round"
          />
          {/* Right foot shoe */}
          <ellipse
            cx={isDelivering ? '181' : isCelebrating ? '175' : '166'}
            cy={isDelivering ? '213' : '218'}
            rx="11"
            ry="6.5"
            fill="#87394A"
            stroke="#24222D"
            strokeWidth="3"
          />
        </g>

        {/* Left Arm */}
        <motion.g
          style={{ transformOrigin: '54px 140px' }}
          animate={
            animate && isWaving
              ? { rotate: [0, -18, 6, -14, 0] }
              : animate && isCelebrating
                ? { rotate: [0, -10, 0] }
                : undefined
          }
          transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
        >
          <path
            d={
              isCelebrating
                ? 'M56 138 Q30 112 36 88'
                : isWaving
                  ? 'M56 138 Q26 124 28 96'
                  : isHolding
                    ? 'M56 140 Q38 152 64 160'
                    : isOops
                      ? 'M56 138 Q32 156 38 172'
                      : 'M56 140 Q34 150 38 164'
            }
            stroke="#24222D"
            strokeWidth="12"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d={
              isCelebrating
                ? 'M56 138 Q30 112 36 88'
                : isWaving
                  ? 'M56 138 Q26 124 28 96'
                  : isHolding
                    ? 'M56 140 Q38 152 64 160'
                    : isOops
                      ? 'M56 138 Q32 156 38 172'
                      : 'M56 140 Q34 150 38 164'
            }
            stroke="#FFF5E1"
            strokeWidth="6.5"
            strokeLinecap="round"
            fill="none"
          />
          <circle
            cx={isCelebrating ? '36' : isWaving ? '28' : isHolding ? '66' : '38'}
            cy={isCelebrating ? '86' : isWaving ? '94' : isHolding ? '160' : isOops ? '173' : '165'}
            r="8.5"
            fill="#FFF5E1"
            stroke="#24222D"
            strokeWidth="3"
          />
        </motion.g>

        {/* Right Arm */}
        <motion.g
          style={{ transformOrigin: '206px 140px' }}
          animate={
            animate && pose === 'goodbye'
              ? { rotate: [0, 18, -6, 14, 0] }
              : animate && isCelebrating
                ? { rotate: [0, 10, 0] }
                : undefined
          }
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <path
            d={
              isCelebrating
                ? 'M204 138 Q230 112 224 88'
                : pose === 'goodbye'
                  ? 'M204 138 Q234 124 232 96'
                  : isHolding
                    ? 'M204 140 Q222 152 196 160'
                    : isDelivering
                      ? 'M204 138 Q228 126 232 110'
                      : isOops
                        ? 'M204 138 Q228 156 222 172'
                        : 'M204 140 Q226 150 222 166'
            }
            stroke="#24222D"
            strokeWidth="12"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d={
              isCelebrating
                ? 'M204 138 Q230 112 224 88'
                : pose === 'goodbye'
                  ? 'M204 138 Q234 124 232 96'
                  : isHolding
                    ? 'M204 140 Q222 152 196 160'
                    : isDelivering
                      ? 'M204 138 Q228 126 232 110'
                      : isOops
                        ? 'M204 138 Q228 156 222 172'
                        : 'M204 140 Q226 150 222 166'
            }
            stroke="#FFF5E1"
            strokeWidth="6.5"
            strokeLinecap="round"
            fill="none"
          />
          <circle
            cx={isCelebrating ? '224' : pose === 'goodbye' ? '232' : isHolding ? '194' : isDelivering ? '232' : '222'}
            cy={isCelebrating ? '86' : pose === 'goodbye' ? '94' : isHolding ? '160' : isDelivering ? '108' : isOops ? '173' : '167'}
            r="8.5"
            fill="#FFF5E1"
            stroke="#24222D"
            strokeWidth="3"
          />
        </motion.g>

        {/* Main 3D Envelope Body */}
        <g filter={`url(#softShadow-${uniqueId})`} transform={isDelivering ? 'rotate(-6 130 132)' : undefined}>
          {/* Outer rounded clay rectangle */}
          <rect
            x="48"
            y="74"
            width="164"
            height="118"
            rx="26"
            fill={`url(#bodyGrad-${uniqueId})`}
            stroke="#24222D"
            strokeWidth="4"
          />

          {/* Subtle bottom fold lines */}
          <path
            d="M57 180 L114 134"
            stroke="#E5CFA8"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <path
            d="M203 180 L146 134"
            stroke="#E5CFA8"
            strokeWidth="3.5"
            strokeLinecap="round"
          />

          {/* Top Flap */}
          <path
            d="M52 94 C52 80 62 74 74 74 L186 74 C198 74 208 80 208 94 L145 144 C136 151 124 151 115 144 Z"
            fill={`url(#flapGrad-${uniqueId})`}
            stroke="#24222D"
            strokeWidth="4"
            strokeLinejoin="round"
          />

          {/* Glossy clay highlight along the top flap */}
          <path
            d="M72 83 L188 83 C192 83 195 85 196 89 L144 128 C136 134 124 134 116 128 L64 89 C65 85 68 83 72 83 Z"
            fill={`url(#gloss-${uniqueId})`}
            opacity="0.7"
          />

          {/* Cute Expressive Face */}
          <g>
            {/* Left blush cheek */}
            <ellipse cx="89" cy="116" rx="11" ry="6.5" fill="#F6A6B5" opacity="0.78" />
            {/* Right blush cheek */}
            <ellipse cx="171" cy="116" rx="11" ry="6.5" fill="#F6A6B5" opacity="0.78" />

            {/* Eyes */}
            {isCelebrating ? (
              <>
                <path d="M92 104 Q99 96 106 104" stroke="#24222D" strokeWidth="4" strokeLinecap="round" fill="none" />
                <path d="M154 104 Q161 96 168 104" stroke="#24222D" strokeWidth="4" strokeLinecap="round" fill="none" />
              </>
            ) : isOops ? (
              <>
                <circle cx="99" cy="102" r="5.5" fill="#24222D" />
                <circle cx="161" cy="102" r="5.5" fill="#24222D" />
                <circle cx="97.2" cy="100" r="2" fill="#FFFEFA" />
                <circle cx="159.2" cy="100" r="2" fill="#FFFEFA" />
              </>
            ) : (
              <>
                <circle cx="99" cy="103" r="6" fill="#24222D" />
                <circle cx="161" cy="103" r="6" fill="#24222D" />
                <circle cx="97" cy="100.8" r="2.2" fill="#FFFEFA" />
                <circle cx="159" cy="100.8" r="2.2" fill="#FFFEFA" />
              </>
            )}

            {/* Smiling Mouth */}
            {isOops ? (
              <ellipse cx="130" cy="115" rx="5.5" ry="4.5" fill="#24222D" />
            ) : isCelebrating ? (
              <path
                d="M120 111 Q130 125 140 111 Z"
                fill="#E06B5D"
                stroke="#24222D"
                strokeWidth="3"
                strokeLinejoin="round"
              />
            ) : (
              <path
                d="M122 111 Q130 120 138 111"
                stroke="#24222D"
                strokeWidth="3.5"
                strokeLinecap="round"
                fill="none"
              />
            )}
          </g>

          {/* Burgundy Heart-Shaped Wax Seal */}
          <g transform="translate(130, 152)">
            <circle cx="0" cy="0" r="21" fill={`url(#sealGrad-${uniqueId})`} stroke="#24222D" strokeWidth="3.2" />
            {/* Inner ring */}
            <circle cx="0" cy="0" r="15.5" fill="none" stroke="#F6C8D0" strokeWidth="1.3" strokeOpacity="0.45" />
            {/* Gloss dot */}
            <ellipse cx="-7" cy="-8" rx="4.5" ry="2.6" transform="rotate(-28 -7 -8)" fill="#FFFFFF" opacity="0.4" />
            {/* Heart emblem */}
            <path
              d="M0 7.5 C-9 1 -10.5 -5.5 -5.2 -7.8 C-2.4 -9 -0.7 -7.2 0 -5.6 C0.7 -7.2 2.4 -9 5.2 -7.8 C10.5 -5.5 9 1 0 7.5 Z"
              fill="#F6C8D0"
            />
          </g>
        </g>

        {/* Mini letter held in front when pose === 'holding' */}
        {isHolding && (
          <g transform="translate(130, 174) rotate(-6)">
            <rect x="-34" y="-20" width="68" height="44" rx="8" fill="#FFFEFA" stroke="#24222D" strokeWidth="3" />
            <line x1="-22" y1="-6" x2="22" y2="-6" stroke="#C9C5F2" strokeWidth="3.5" strokeLinecap="round" />
            <line x1="-22" y1="5" x2="14" y2="5" stroke="#F6C8D0" strokeWidth="3.5" strokeLinecap="round" />
            <circle cx="20" cy="12" r="4" fill="#87394A" />
          </g>
        )}

        {/* Cute mini heart floating beside waving mascot */}
        {isWaving && (
          <motion.path
            d="M214 58 C207 52 206 46 210 44 C212.2 43 213.5 44.5 214 45.8 C214.5 44.5 215.8 43 218 44 C222 46 221 52 214 58 Z"
            fill="#FF826C"
            stroke="#24222D"
            strokeWidth="2.4"
            strokeLinejoin="round"
            animate={animate ? { y: [0, -6, 0], scale: [1, 1.12, 1] } : undefined}
            transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: '214px 51px' }}
          />
        )}
      </svg>
    </motion.div>
  );
};
