import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { WaxSeal } from './WaxSeal';

const FEATURES = [
  {
    title: 'Personalised letters.',
    description:
      'Choose classic, vintage, or minimal stationery. Add a heartfelt title, keep your line breaks, and sign it your way.',
    sticker: 'Handwritten vibes',
    stickerColor: 'bg-butter',
    cardBg: 'bg-paper',
    rotate: '-rotate-1',
    visual: (
      <div className="w-full rounded-2xl border-2 border-ink paper-vintage p-4 shadow-sm text-left">
        <p className="font-hand text-xl font-bold text-ink">Dear Sam,</p>
        <p className="text-xs text-ink-soft mt-1 leading-relaxed">
          Here&apos;s to warm tea, loud laughter, and brand-new beginnings in 2027!
        </p>
        <p className="font-hand text-base text-burgundy text-right mt-2">With love, Alex</p>
      </div>
    ),
  },
  {
    title: 'Adorable custom envelopes.',
    description:
      'Mix and match Cloud Cream, Berry Pop, Sky Dream, or Lavender Haze with glossy Heart, Star, or Flower wax seals.',
    sticker: 'So cute!',
    stickerColor: 'bg-mint',
    cardBg: 'bg-sky-soft',
    rotate: 'rotate-1',
    visual: (
      <div className="flex flex-col items-center justify-center gap-3 py-1">
        <div className="flex items-center gap-2">
          {['#FFF7E9', '#F6C8D0', '#B7DFEF', '#D1CEF5'].map((c) => (
            <span
              key={c}
              className="w-9 h-7 rounded-lg border-2 border-ink shadow-[0_3px_0_rgba(36,34,45,0.16)]"
              style={{ backgroundColor: c }}
            />
          ))}
        </div>
        <div className="flex items-center justify-center gap-2">
          <WaxSeal style="heart" size={40} interactive />
          <WaxSeal style="star" size={40} interactive />
          <WaxSeal style="flower" size={40} interactive />
        </div>
      </div>
    ),
  },
  {
    title: 'Satisfying opening animations.',
    description:
      'When they tap your link, the wax seal pops, the flap folds open in 3D, and your letter slides out with soft confetti.',
    sticker: 'Tap to unfold',
    stickerColor: 'bg-lavender',
    cardBg: 'bg-cream',
    rotate: '-rotate-1',
    visual: (
      <div className="relative w-full h-24 rounded-2xl border-2 border-ink bg-lavender-soft flex items-center justify-center overflow-hidden">
        <div className="w-28 h-16 rounded-xl bg-cream border-2 border-ink relative shadow-sm flex items-center justify-center">
          <div className="absolute -top-3 w-16 h-8 bg-paper border-2 border-ink rounded-md -rotate-3" />
          <span className="relative z-10 mt-3 text-xs font-display font-bold text-burgundy">
            Open me ♡
          </span>
        </div>
        <span className="absolute top-2 left-4 text-coral text-sm">✦</span>
        <span className="absolute bottom-2 right-5 text-burgundy text-sm">♡</span>
      </div>
    ),
  },
];

export const FeatureShowcase: React.FC = () => {
  return (
    <section
      id="the-idea"
      className="relative bg-pink bg-dots-light pt-20 sm:pt-28 pb-24 sm:pb-32 overflow-x-clip"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-block px-4 py-1.5 rounded-full bg-paper border-2 border-ink font-display font-bold text-xs tracking-[0.12em] uppercase shadow-[0_3px_0_#24222D] mb-4">
            The idea
          </span>
          <h2 className="font-display font-bold text-4xl sm:text-5xl md:text-[54px] leading-[1.06] text-ink">
            Not your usual New Year message.
          </h2>
          <p className="mt-4 text-base sm:text-lg font-medium text-ink/80">
            Because a thoughtful wish deserves more than a hurried text at midnight.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7 sm:gap-8">
          {FEATURES.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -6, rotate: 0 }}
              className={`relative rounded-[32px] border-[3px] border-ink ${feature.cardBg} ${feature.rotate} p-6 sm:p-7 shadow-[0_10px_0_rgba(36,34,45,0.12)] flex flex-col justify-between transition-transform`}
            >
              <span
                className={`absolute -top-3.5 right-5 px-3 py-1 rounded-full ${feature.stickerColor} border-2 border-ink font-hand font-bold text-lg leading-none text-ink shadow-[0_3px_0_#24222D] rotate-3`}
              >
                {feature.sticker}
              </span>

              <div>
                <div className="mb-6 mt-2 min-h-[112px] flex items-center justify-center">
                  {feature.visual}
                </div>
                <h3 className="font-display font-bold text-2xl text-ink leading-snug">
                  {feature.title}
                </h3>
                <p className="mt-2.5 text-ink-soft font-medium text-sm sm:text-base leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Playful bottom ribbon */}
        <div className="mt-14 flex flex-col sm:flex-row items-center justify-center gap-4 text-center">
          <span className="font-hand text-2xl sm:text-3xl font-bold text-burgundy">
            Write it. Seal it. Send a little happiness.
          </span>
          <Link
            to="/create"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-paper hover:bg-butter border-[2.5px] border-ink font-display font-bold text-base text-ink shadow-[0_4px_0_#24222D] transition-all"
          >
            Try it now
            <ArrowUpRight className="w-4 h-4 stroke-[2.6]" />
          </Link>
        </div>
      </div>
    </section>
  );
};
