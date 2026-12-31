import React from 'react';
import { motion } from 'framer-motion';
import { LetterData, PAPER_STYLES } from '../types/letter';
import { WaxSeal } from './WaxSeal';

interface LetterPaperProps {
  letter: LetterData;
  animate?: boolean;
  className?: string;
}

export const LetterPaper: React.FC<LetterPaperProps> = ({
  letter,
  animate = true,
  className = '',
}) => {
  const paper = PAPER_STYLES[letter.paper];

  const paragraphs = letter.message.split('\n');

  const content = (
    <article
      className={`relative w-full max-w-2xl mx-auto rounded-[28px] sm:rounded-[34px] border-[3px] border-ink shadow-card-lg p-6 sm:p-10 md:p-12 ${paper.className} ${className}`}
    >
      {/* Decorative inner frame */}
      <div
        className={`pointer-events-none absolute inset-3 sm:inset-4 rounded-[20px] sm:rounded-[24px] border-2 ${
          letter.paper === 'classic' ? 'border-dashed' : 'border-solid'
        }`}
        style={{ borderColor: paper.borderColor }}
      />

      {/* Corner doodles */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-5 left-6 text-base sm:text-lg opacity-70"
        style={{ color: paper.accentColor }}
      >
        {letter.paper === 'vintage' ? '✦' : letter.paper === 'minimal' ? '·' : '♡'}
      </span>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-5 right-6 text-base sm:text-lg opacity-70"
        style={{ color: paper.accentColor }}
      >
        {letter.paper === 'vintage' ? '✦' : letter.paper === 'minimal' ? '·' : '♡'}
      </span>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-5 left-6 text-base sm:text-lg opacity-70"
        style={{ color: paper.accentColor }}
      >
        {letter.paper === 'classic' ? '✦' : '♡'}
      </span>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-5 right-6 text-base sm:text-lg opacity-70"
        style={{ color: paper.accentColor }}
      >
        {letter.paper === 'classic' ? '✦' : '♡'}
      </span>

      {/* Letter Content */}
      <div className="relative z-10 flex flex-col">
        <header className="text-center mb-6 sm:mb-8">
          <p
            className="text-[11px] sm:text-xs font-bold tracking-[0.2em] uppercase"
            style={{ color: paper.accentColor }}
          >
            A little letter for you
          </p>
          <div className="mt-2 flex items-center justify-center gap-2 opacity-60">
            <span className="h-[2px] w-8 rounded-full" style={{ backgroundColor: paper.borderColor }} />
            <span className="text-xs" style={{ color: paper.accentColor }}>♡</span>
            <span className="h-[2px] w-8 rounded-full" style={{ backgroundColor: paper.borderColor }} />
          </div>
        </header>

        {/* Recipient Greeting */}
        <p className="font-hand text-3xl sm:text-4xl font-bold text-ink mb-4">
          Dear {letter.recipient},
        </p>

        {/* Optional Letter Title */}
        {letter.title.trim() && (
          <h2
            className="font-display text-xl sm:text-2xl md:text-[26px] font-bold mb-5 leading-snug"
            style={{ color: paper.accentColor }}
          >
            {letter.title}
          </h2>
        )}

        {/* User Message — safely rendered as plain text with preserved paragraph breaks */}
        <div className="text-base sm:text-[18px] leading-[1.85] text-ink font-medium whitespace-pre-wrap break-words space-y-1">
          {paragraphs.map((line, index) => (
            <p key={index} className={line.trim() === '' ? 'h-4' : ''}>
              {line}
            </p>
          ))}
        </div>

        {/* Sign-off */}
        <footer className="mt-10 sm:mt-12 pt-4 flex items-end justify-between gap-4">
          <div>
            <p className="font-hand text-2xl sm:text-3xl font-semibold text-ink-soft leading-none">
              {letter.signOff?.trim() || 'With love,'}
            </p>
            <p className="font-display text-2xl sm:text-3xl font-bold text-ink mt-1.5 break-words">
              {letter.sender}
            </p>
          </div>
          <div className="shrink-0">
            <WaxSeal style={letter.seal} size={52} />
          </div>
        </footer>
      </div>
    </article>
  );

  if (!animate) return content;

  return (
    <motion.div
      initial={{ opacity: 0, y: 26, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
    >
      {content}
    </motion.div>
  );
};
