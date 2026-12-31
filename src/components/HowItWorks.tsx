import React from 'react';
import { motion } from 'framer-motion';

const StepIllustrationWrite: React.FC = () => (
  <svg viewBox="0 0 120 96" className="w-28 h-24 mx-auto" aria-hidden="true">
    <rect x="20" y="10" width="70" height="78" rx="12" fill="#FFFEFA" stroke="#24222D" strokeWidth="3" transform="rotate(-4 55 49)" />
    <line x1="34" y1="30" x2="74" y2="27" stroke="#C9C5F2" strokeWidth="4" strokeLinecap="round" />
    <line x1="35" y1="44" x2="72" y2="41" stroke="#F6C8D0" strokeWidth="4" strokeLinecap="round" />
    <line x1="36" y1="58" x2="62" y2="56" stroke="#B8E5D3" strokeWidth="4" strokeLinecap="round" />
    {/* Cute pencil */}
    <g transform="translate(82, 42) rotate(36)">
      <rect x="-7" y="-26" width="14" height="44" rx="4" fill="#FFE17B" stroke="#24222D" strokeWidth="2.8" />
      <rect x="-7" y="-26" width="14" height="10" rx="3" fill="#FF826C" stroke="#24222D" strokeWidth="2.8" />
      <polygon points="-7,18 7,18 0,30" fill="#FFF7E9" stroke="#24222D" strokeWidth="2.8" strokeLinejoin="round" />
      <polygon points="-2.5,25 2.5,25 0,30" fill="#24222D" />
    </g>
  </svg>
);

const StepIllustrationWrap: React.FC = () => (
  <svg viewBox="0 0 120 96" className="w-28 h-24 mx-auto" aria-hidden="true">
    <rect x="14" y="20" width="92" height="60" rx="14" fill="#C9C5F2" stroke="#24222D" strokeWidth="3" />
    <path d="M18 24 L60 56 L102 24" fill="#E2DFF9" stroke="#24222D" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
    <circle cx="60" cy="54" r="13" fill="#87394A" stroke="#24222D" strokeWidth="2.8" />
    <path d="M60 59.5 C53 54.5 52 50 56 48.2 C58 47.4 59.3 48.8 60 50 C60.7 48.8 62 47.4 64 48.2 C68 50 67 54.5 60 59.5 Z" fill="#F6C8D0" />
    <circle cx="24" cy="14" r="5" fill="#FFE17B" stroke="#24222D" strokeWidth="2.2" />
    <path d="M98 10 L100 16 L106 18 L100 20 L98 26 L96 20 L90 18 L96 16 Z" fill="#FF826C" stroke="#24222D" strokeWidth="2" strokeLinejoin="round" />
  </svg>
);

const StepIllustrationSend: React.FC = () => (
  <svg viewBox="0 0 120 96" className="w-28 h-24 mx-auto" aria-hidden="true">
    <path d="M14 54 Q30 68 48 60" fill="none" stroke="#24222D" strokeWidth="2.8" strokeDasharray="5 5" strokeLinecap="round" />
    <g transform="translate(64, 46) rotate(-10)">
      <path d="M-34 -8 L36 -26 L16 32 L0 10 Z" fill="#A9D5E8" stroke="#24222D" strokeWidth="3" strokeLinejoin="round" />
      <path d="M0 10 L36 -26 L-12 2 Z" fill="#D8EEF7" stroke="#24222D" strokeWidth="2.8" strokeLinejoin="round" />
    </g>
    <path d="M22 26 C16 21 15 16 19 14 C21 13 21.7 14.3 22 15.2 C22.3 14.3 23 13 25 14 C29 16 28 21 22 26 Z" fill="#FF826C" stroke="#24222D" strokeWidth="2.2" />
    <circle cx="96" cy="74" r="4.5" fill="#B8E5D3" stroke="#24222D" strokeWidth="2" />
  </svg>
);

const STEPS = [
  {
    number: '01',
    title: 'WRITE IT',
    description: 'Put your lovely thoughts into words.',
    bg: 'bg-pink-soft',
    pill: 'bg-pink',
    illustration: <StepIllustrationWrite />,
  },
  {
    number: '02',
    title: 'WRAP IT',
    description: 'Choose an envelope, a paper style and a little seal.',
    bg: 'bg-lavender-soft',
    pill: 'bg-lavender',
    illustration: <StepIllustrationWrap />,
  },
  {
    number: '03',
    title: 'SEND IT',
    description: "Copy your link and make someone's day.",
    bg: 'bg-sky-soft',
    pill: 'bg-sky',
    illustration: <StepIllustrationSend />,
  },
];

export const HowItWorks: React.FC = () => {
  return (
    <section
      id="how-it-works"
      className="relative bg-cream scallop-top-cream scallop-bottom-cream pt-16 sm:pt-24 pb-20 sm:pb-28 bg-dots-soft"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-butter border-2 border-ink font-display font-bold text-xs tracking-[0.12em] uppercase shadow-[0_3px_0_#24222D] mb-4">
            How it works
          </span>
          <h2 className="font-display font-bold text-4xl sm:text-5xl md:text-[54px] leading-[1.06] text-ink">
            Three little steps.{' '}
            <span className="font-hand text-[46px] sm:text-[60px] text-burgundy inline-block -rotate-1">
              One lovely surprise.
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {STEPS.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -6, rotate: index === 1 ? 0 : index === 0 ? -1 : 1 }}
              className={`relative rounded-[32px] border-[3px] border-ink ${step.bg} p-7 sm:p-8 shadow-[0_8px_0_rgba(36,34,45,0.12)] flex flex-col items-center text-center`}
            >
              <span
                className={`absolute -top-4 left-6 px-3.5 py-1 rounded-full ${step.pill} border-2 border-ink font-display font-bold text-sm text-ink shadow-[0_3px_0_#24222D]`}
              >
                {step.number}
              </span>

              <div className="mt-2 mb-5">{step.illustration}</div>

              <h3 className="font-display font-bold text-2xl sm:text-[26px] tracking-wide text-ink">
                {step.title}
              </h3>
              <p className="mt-2.5 text-ink-soft font-medium text-base leading-relaxed max-w-[230px]">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
