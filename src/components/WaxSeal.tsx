import React from 'react';
import { SEAL_STYLES, WaxSealStyle } from '../types/letter';

interface WaxSealProps {
  style?: WaxSealStyle;
  size?: number;
  className?: string;
  interactive?: boolean;
}

export const WaxSeal: React.FC<WaxSealProps> = ({
  style = 'heart',
  size = 56,
  className = '',
  interactive = false,
}) => {
  const cfg = SEAL_STYLES[style];
  const uid = React.useId().replace(/:/g, '');

  return (
    <div
      className={`inline-flex items-center justify-center select-none ${
        interactive ? 'transition-transform duration-200 hover:scale-110 hover:rotate-6 cursor-pointer' : ''
      } ${className}`}
      style={{ width: size, height: size }}
      aria-label={`${cfg.label} wax seal`}
    >
      <svg viewBox="0 0 80 80" fill="none" className="w-full h-full drop-shadow-[0_4px_6px_rgba(36,34,45,0.28)]">
        <defs>
          <radialGradient id={`wax-${uid}`} cx="36%" cy="30%" r="68%">
            <stop offset="0%" stopColor={cfg.colorLight} />
            <stop offset="60%" stopColor={cfg.color} />
            <stop offset="100%" stopColor={cfg.colorDark} />
          </radialGradient>
        </defs>

        {/* Slightly organic scalloped wax puddle */}
        <path
          d="M40 6 C47 5 53 9 59 12 C66 15 71 21 73 28 C75 35 76 42 73 50 C70 57 65 65 57 69 C50 73 41 75 33 73 C25 71 17 67 12 60 C7 53 6 44 7 35 C8 26 12 18 19 13 C26 8 33 7 40 6 Z"
          fill={`url(#wax-${uid})`}
          stroke="#24222D"
          strokeWidth="3"
          strokeLinejoin="round"
        />

        {/* Pressed inner wax rim */}
        <circle
          cx="40"
          cy="40"
          r="24"
          fill="none"
          stroke={cfg.iconColor}
          strokeWidth="1.8"
          strokeOpacity="0.4"
        />

        {/* Glossy highlight */}
        <ellipse
          cx="28"
          cy="24"
          rx="8"
          ry="4.2"
          transform="rotate(-28 28 24)"
          fill="#FFFFFF"
          opacity="0.32"
        />

        {/* Motif icon */}
        {style === 'heart' && (
          <path
            d="M40 53 C27 44 25 34.5 32.2 31.2 C36 29.5 38.7 31.8 40 34.2 C41.3 31.8 44 29.5 47.8 31.2 C55 34.5 53 44 40 53 Z"
            fill={cfg.iconColor}
          />
        )}

        {style === 'star' && (
          <path
            d="M40 25 L44.3 34.2 L54.4 35.4 L47 42.3 L48.9 52.3 L40 47.3 L31.1 52.3 L33 42.3 L25.6 35.4 L35.7 34.2 Z"
            fill={cfg.iconColor}
            strokeLinejoin="round"
          />
        )}

        {style === 'flower' && (
          <g fill={cfg.iconColor}>
            <circle cx="40" cy="30" r="6.5" />
            <circle cx="49.5" cy="37" r="6.5" />
            <circle cx="45.8" cy="48" r="6.5" />
            <circle cx="34.2" cy="48" r="6.5" />
            <circle cx="30.5" cy="37" r="6.5" />
            <circle cx="40" cy="40" r="5" fill={cfg.colorDark} />
          </g>
        )}
      </svg>
    </div>
  );
};
