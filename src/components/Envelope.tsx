import React from 'react';
import { motion } from 'framer-motion';
import {
  ENVELOPE_THEMES,
  EnvelopeTheme,
  PAPER_STYLES,
  PaperStyle,
  WaxSealStyle,
} from '../types/letter';
import { WaxSeal } from './WaxSeal';

export type EnvelopeState = 'closed' | 'opening' | 'opened';

interface EnvelopeProps {
  theme: EnvelopeTheme;
  seal: WaxSealStyle;
  paper?: PaperStyle;
  recipient?: string;
  sender?: string;
  title?: string;
  previewMessage?: string;
  state?: EnvelopeState;
  size?: 'sm' | 'md' | 'lg';
  onSealClick?: () => void;
  showStamp?: boolean;
  className?: string;
}

const SIZE_CLASSES = {
  sm: 'w-full max-w-[280px] aspect-[3/2]',
  md: 'w-full max-w-[370px] aspect-[3/2]',
  lg: 'w-full max-w-[460px] aspect-[3/2]',
} as const;

export const Envelope: React.FC<EnvelopeProps> = ({
  theme,
  seal,
  paper = 'classic',
  recipient = '',
  sender = '',
  title = '',
  previewMessage = '',
  state = 'closed',
  size = 'md',
  onSealClick,
  showStamp = true,
  className = '',
}) => {
  const env = ENVELOPE_THEMES[theme];
  const paperCfg = PAPER_STYLES[paper];
  const isOpeningOrOpened = state === 'opening' || state === 'opened';
  const isOpened = state === 'opened';

  const sealSize = size === 'sm' ? 46 : size === 'md' ? 58 : 70;

  return (
    <motion.div
      className={`relative perspective-1200 select-none ${SIZE_CLASSES[size]} ${className}`}
      animate={
        isOpened
          ? { y: 46, scale: 0.96 }
          : state === 'opening'
            ? { y: 18, scale: 1.01 }
            : { y: 0, scale: 1 }
      }
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Ambient soft shadow underneath */}
      <div
        className="absolute -bottom-5 left-[8%] right-[8%] h-8 rounded-full blur-xl opacity-20 pointer-events-none"
        style={{ backgroundColor: '#24222D' }}
      />

      {/* Main Envelope Body (Back Wall + Inner Lining) */}
      <div
        className="relative w-full h-full rounded-[22px] border-[3px] shadow-card-lg"
        style={{
          backgroundColor: env.inner,
          borderColor: env.border,
        }}
      >
        {/* Subtle inner V-lining pattern */}
        <div
          className="absolute inset-0 rounded-[19px] overflow-hidden opacity-45 pointer-events-none"
          style={{
            backgroundImage:
              'radial-gradient(rgba(255,254,250,0.65) 1.5px, transparent 1.5px)',
            backgroundSize: '18px 18px',
          }}
        />

        {/* Internal Letter Sheet that slides out */}
        <motion.div
          className={`absolute left-[6%] right-[6%] top-[8%] bottom-[8%] rounded-2xl border-[2.5px] border-ink shadow-card px-5 py-4 flex flex-col justify-between overflow-hidden ${paperCfg.className}`}
          style={{ zIndex: isOpened ? 25 : 10 }}
          initial={false}
          animate={
            isOpened
              ? { y: size === 'sm' ? -115 : size === 'md' ? -145 : -190, rotate: -1, scale: 1.03 }
              : state === 'opening'
                ? { y: -38, rotate: 0, scale: 1 }
                : { y: 6, rotate: 0, scale: 0.96 }
          }
          transition={{
            duration: 0.85,
            delay: isOpened ? 0.25 : 0.1,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <div>
            <div className="flex items-center justify-between gap-2 mb-1.5">
              <span
                className="text-[10px] sm:text-xs font-bold tracking-[0.18em] uppercase"
                style={{ color: paperCfg.accentColor }}
              >
                A little letter
              </span>
              <span style={{ color: paperCfg.accentColor }} className="text-sm leading-none">
                ♡
              </span>
            </div>
            <p className="font-hand text-xl sm:text-2xl font-bold text-ink truncate">
              Dear {recipient.trim() || 'someone special'},
            </p>
            {title.trim() && (
              <p
                className="font-display text-xs sm:text-sm font-semibold mt-1 truncate"
                style={{ color: paperCfg.accentColor }}
              >
                {title}
              </p>
            )}
            {/* Decorative stationery preview lines */}
            <div className="mt-2.5 space-y-2 opacity-60">
              <div className="h-1.5 rounded-full bg-ink/15 w-11/12" />
              <div className="h-1.5 rounded-full bg-ink/15 w-4/5" />
              <div className="h-1.5 rounded-full bg-ink/15 w-2/3" />
            </div>
          </div>
          {sender.trim() && (
            <p className="font-hand text-base sm:text-lg text-ink-soft text-right truncate">
              — {sender}
            </p>
          )}
        </motion.div>

        {/* Left Triangular Flap */}
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="absolute inset-0 w-full h-full pointer-events-none rounded-[19px] overflow-hidden"
          style={{ zIndex: 20 }}
        >
          <polygon
            points="0,0 50,52 0,100"
            fill={env.flapLeft}
            stroke={env.border}
            strokeOpacity="0.22"
            strokeWidth="0.9"
            strokeLinejoin="round"
          />
        </svg>

        {/* Right Triangular Flap */}
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="absolute inset-0 w-full h-full pointer-events-none rounded-[19px] overflow-hidden"
          style={{ zIndex: 20 }}
        >
          <polygon
            points="100,0 50,52 100,100"
            fill={env.flapRight}
            stroke={env.border}
            strokeOpacity="0.22"
            strokeWidth="0.9"
            strokeLinejoin="round"
          />
        </svg>

        {/* Bottom Triangular Flap */}
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="absolute inset-0 w-full h-full pointer-events-none rounded-[19px] overflow-hidden"
          style={{ zIndex: 22 }}
        >
          <polygon
            points="0,100 50,47 100,100"
            fill={env.flapBottom}
            stroke={env.border}
            strokeOpacity="0.26"
            strokeWidth="0.95"
            strokeLinejoin="round"
          />
        </svg>

        {/* Cute Postage Stamp & Address Tag on closed envelope front */}
        <div
          className="absolute inset-0 pointer-events-none flex flex-col justify-between p-3.5 sm:p-4"
          style={{ zIndex: 35 }}
        >
          <div className="flex justify-end items-start">
            {showStamp && size !== 'sm' && (
              <div className="w-10 h-11 rounded-[6px] bg-paper border-[1.8px] border-dashed border-ink/45 flex flex-col items-center justify-center rotate-3 shadow-[0_2px_6px_rgba(36,34,45,0.12)] ring-2 ring-paper">
                <span className="text-[11px] font-display font-bold text-burgundy leading-none">2027</span>
                <span className="text-[9px] leading-none text-coral mt-0.5">♡</span>
              </div>
            )}
          </div>

          <div className="flex flex-col items-center text-center gap-1.5 mb-0.5">
            {previewMessage.trim() && (
              <span className="font-hand text-xs sm:text-sm font-semibold text-ink/90 bg-paper/95 px-3 py-0.5 rounded-full border border-ink/20 max-w-[86%] truncate shadow-sm">
                {previewMessage}
              </span>
            )}
            <div className="bg-paper px-4 py-1 rounded-full border-[1.8px] border-ink/80 shadow-[0_2px_0_rgba(36,34,45,0.12)] max-w-[85%]">
              <p className="text-[9px] uppercase tracking-[0.14em] font-bold text-ink-soft leading-none">
                For
              </p>
              <p className="font-display text-xs sm:text-sm font-bold text-ink truncate leading-tight">
                {recipient.trim() || 'Your Favourite Person'}
              </p>
            </div>
          </div>
        </div>

        {/* 3D Rotating Top Flap */}
        <motion.div
          className="absolute inset-x-0 top-0 h-[49%] preserve-3d pointer-events-none"
          style={{
            transformOrigin: 'top center',
            zIndex: isOpeningOrOpened ? 5 : 30,
          }}
          initial={false}
          animate={{ rotateX: isOpeningOrOpened ? 176 : 0 }}
          transition={{ duration: 0.65, ease: [0.4, 0, 0.2, 1] }}
        >
          {/* Front face of top flap */}
          <svg
            viewBox="0 0 100 52"
            preserveAspectRatio="none"
            className="w-full h-full backface-hidden overflow-visible"
          >
            <path
              d="M0.6,2.5 C0.6,1.2 1.8,0.5 3,0.5 L97,0.5 C98.2,0.5 99.4,1.2 99.4,2.5 L52.2,49.5 C51,50.8 49,50.8 47.8,49.5 Z"
              fill={env.flapTop}
              stroke={env.border}
              strokeOpacity="0.32"
              strokeWidth="1"
              strokeLinejoin="round"
            />
          </svg>
          {/* Back face of top flap (seen when opened) */}
          <svg
            viewBox="0 0 100 52"
            preserveAspectRatio="none"
            className="w-full h-full absolute inset-0 backface-hidden overflow-visible"
            style={{ transform: 'rotateX(180deg)' }}
          >
            <path
              d="M0.6,2.5 C0.6,1.2 1.8,0.5 3,0.5 L97,0.5 C98.2,0.5 99.4,1.2 99.4,2.5 L52.2,49.5 C51,50.8 49,50.8 47.8,49.5 Z"
              fill={env.inner}
              stroke={env.border}
              strokeOpacity="0.32"
              strokeWidth="1"
              strokeLinejoin="round"
            />
          </svg>
        </motion.div>

        {/* Wax Seal Button on exact dead-center of top flap apex */}
        {/* Keep static centering wrapper separate from Framer Motion transform */}
        <div
          className="absolute left-1/2 top-[47%] -translate-x-1/2 -translate-y-1/2"
          style={{ zIndex: 40 }}
        >
          <motion.div
            initial={false}
            animate={
              isOpeningOrOpened
                ? { scale: 0, opacity: 0, rotate: -25, y: -12 }
                : { scale: 1, opacity: 1, rotate: 0, y: 0 }
            }
            transition={{ duration: 0.35, ease: [0.34, 1.56, 0.64, 1] }}
          >
            {onSealClick ? (
              <button
                type="button"
                onClick={onSealClick}
                aria-label="Break wax seal and open envelope"
                className="rounded-full focus:outline-none focus-visible:ring-4 focus-visible:ring-butter"
              >
                <WaxSeal style={seal} size={sealSize} interactive />
              </button>
            ) : (
              <WaxSeal style={seal} size={sealSize} />
            )}
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};
