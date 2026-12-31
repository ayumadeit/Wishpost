import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import { WishpostMascot } from './WishpostMascot';

const MiniEnvelopeSticker: React.FC<{ color: string; className?: string }> = ({
  color,
  className = '',
}) => (
  <svg viewBox="0 0 64 46" className={className} aria-hidden="true">
    <rect x="3" y="3" width="58" height="40" rx="9" fill={color} stroke="#24222D" strokeWidth="3" />
    <path d="M5 7 L32 27 L59 7" fill="none" stroke="#24222D" strokeWidth="3" strokeLinejoin="round" />
    <circle cx="32" cy="26" r="5.5" fill="#87394A" stroke="#24222D" strokeWidth="2" />
  </svg>
);

export const Hero: React.FC = () => {
  return (
    <section className="relative bg-lavender bg-dots-light pt-28 sm:pt-32 md:pt-36 pb-24 sm:pb-32 overflow-x-clip">
      {/* Decorative soft background blobs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 w-72 h-72 rounded-full bg-lavender-soft opacity-60 blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 -right-24 w-80 h-80 rounded-full bg-sky/40 blur-2xl"
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Eyebrow Pill */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex justify-center mb-6 sm:mb-8"
        >
          <span className="inline-flex items-center gap-2 px-4 sm:px-5 py-2 rounded-full bg-paper border-2 border-ink text-[11px] sm:text-xs font-bold tracking-[0.14em] uppercase text-ink shadow-[0_4px_0_rgba(36,34,45,0.14)]">
            <Sparkles className="w-3.5 h-3.5 text-coral shrink-0" />
            The internet&apos;s little love letter machine
          </span>
        </motion.div>

        {/* Main Editorial Composition */}
        <div className="relative grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-4">
          {/* Typography Column */}
          <div className="lg:col-span-7 text-center lg:text-left relative z-20">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="font-display font-bold text-[38px] sm:text-[64px] md:text-[76px] lg:text-[82px] leading-[1.0] tracking-[-0.025em] text-ink"
            >
              Make someone&apos;s{' '}
              <span className="inline-block text-burgundy">NEW YEAR</span>{' '}
              a little more{' '}
              <span className="relative inline-block mt-1">
                <span className="relative z-10 inline-block px-3 sm:px-4 py-0.5 sm:py-1 rounded-2xl bg-butter border-[3px] border-ink shadow-[0_6px_0_#24222D] -rotate-2 font-hand text-[46px] sm:text-[74px] md:text-[86px] lg:text-[90px] leading-[0.9] text-ink">
                  magical.
                </span>
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.12 }}
              className="mt-7 sm:mt-8 text-base sm:text-lg md:text-xl text-ink/85 font-medium max-w-xl mx-auto lg:mx-0 leading-relaxed"
            >
              Write a little wish, tuck it inside an adorable envelope and send it to someone who
              deserves a smile.
            </motion.p>

            {/* Primary CTA */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.22 }}
              className="mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
            >
              <Link
                to="/create"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-coral hover:bg-coral-deep text-paper font-display font-bold text-lg sm:text-xl border-[3px] border-ink shadow-[0_6px_0_#24222D] hover:shadow-[0_8px_0_#24222D] active:translate-y-[3px] active:shadow-[0_2px_0_#24222D] transition-all"
              >
                Create your Wishpost
                <ArrowUpRight className="w-5 h-5 stroke-[2.8]" />
              </Link>
              <span className="font-hand text-2xl font-bold text-burgundy -rotate-2 hidden sm:inline-block">
                Carefully sealed, just for you!
              </span>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.34 }}
              className="mt-4 text-sm font-semibold text-ink/70"
            >
              No accounts. No apps. Just a little love.
            </motion.p>
          </div>

          {/* Mascot & Floating Stickers Column */}
          <div className="lg:col-span-5 relative flex items-center justify-center lg:-ml-10 mt-6 lg:mt-0 min-h-[310px] sm:min-h-[380px]">
            {/* Soft white halo behind mascot */}
            <div
              aria-hidden="true"
              className="absolute w-64 h-64 sm:w-80 sm:h-80 rounded-full bg-paper/55 border-2 border-dashed border-ink/20"
            />

            {/* Floating Sticker: Made with love */}
            <div className="absolute -top-2 left-2 sm:left-4 z-30 animate-float-slow -rotate-6">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-pink border-2 border-ink font-display font-semibold text-xs sm:text-sm text-ink shadow-[0_4px_0_#24222D]">
                Made with love <span className="text-burgundy">♡</span>
              </span>
            </div>

            {/* Floating Sticker: Open me! */}
            <div className="absolute top-10 -right-1 sm:right-2 z-30 animate-float-delayed rotate-6">
              <span className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-butter border-2 border-ink font-display font-bold text-xs sm:text-sm text-ink shadow-[0_4px_0_#24222D]">
                Open me!
              </span>
            </div>

            {/* Floating Sticker: Happy New Year! */}
            <div className="absolute bottom-6 left-0 sm:left-2 z-30 animate-float-delayed rotate-[-5deg]">
              <span className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-mint border-2 border-ink font-display font-semibold text-xs sm:text-sm text-ink shadow-[0_4px_0_#24222D]">
                Happy New Year! ✦
              </span>
            </div>

            {/* Floating Sticker: A little surprise */}
            <div className="absolute -bottom-1 right-2 sm:right-6 z-30 animate-float-slow rotate-[5deg]">
              <span className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-paper border-2 border-ink font-hand font-bold text-lg sm:text-xl text-burgundy shadow-[0_4px_0_#24222D]">
                A little surprise
              </span>
            </div>

            {/* Mini floating envelopes */}
            <MiniEnvelopeSticker
              color="#FFE17B"
              className="w-11 sm:w-14 absolute top-1/2 -left-1 sm:-left-4 -translate-y-1/2 -rotate-12 animate-float-slow z-20"
            />
            <MiniEnvelopeSticker
              color="#F6C8D0"
              className="w-10 sm:w-12 absolute bottom-20 -right-1 sm:-right-3 rotate-12 animate-float-delayed z-20"
            />

            {/* Main Illustrated Mascot */}
            <motion.div
              initial={{ opacity: 0, scale: 0.85, rotate: -4 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 0.7, delay: 0.15, ease: [0.34, 1.56, 0.64, 1] }}
              className="relative z-20 scale-[0.88] sm:scale-100"
            >
              <WishpostMascot
                pose="waving"
                size={275}
                className="sm:scale-110"
                label="Cute Wishpost cream envelope mascot waving hello"
              />
            </motion.div>

            {/* Decorative tiny sparkles */}
            <span aria-hidden="true" className="absolute top-1/4 left-12 text-butter text-2xl select-none">
              ✦
            </span>
            <span aria-hidden="true" className="absolute bottom-14 right-12 text-coral text-xl select-none">
              ♡
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
