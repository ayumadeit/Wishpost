import React, { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Download,
  Heart,
  RotateCcw,
  Volume2,
  VolumeX,
  Check,
} from 'lucide-react';
import { ENVELOPE_THEMES } from '../types/letter';
import { decodeLetter, extractLetterFromHash } from '../utils/decodeLetter';
import { downloadLetterAsImage } from '../utils/downloadLetter';
import { playChime, playPaperRustle, playSealPop } from '../utils/sound';
import { Envelope, EnvelopeState } from '../components/Envelope';
import { LetterPaper } from '../components/LetterPaper';
import { Confetti } from '../components/Confetti';
import { WishpostMascot } from '../components/WishpostMascot';

type Stage = 'closed' | 'opening' | 'opened' | 'reading';

interface LetterProps {
  /** Compressed payload extracted from `#letter=...` in App initialization. */
  hashEncoded?: string | null;
}

function clearHashIfPresent(): void {
  if (typeof window !== 'undefined' && window.location.hash) {
    window.history.replaceState(null, '', window.location.pathname + window.location.search);
    window.dispatchEvent(new HashChangeEvent('hashchange'));
  }
}

export const Letter: React.FC<LetterProps> = ({ hashEncoded }) => {
  const [searchParams] = useSearchParams();
  const rawQueryData = searchParams.get('data');
  const rawHash =
    hashEncoded !== undefined
      ? hashEncoded
      : typeof window !== 'undefined'
        ? extractLetterFromHash(window.location.hash).encoded
        : null;

  const rawData = rawHash ?? rawQueryData;

  const decoded = useMemo(() => decodeLetter(rawData), [rawData]);

  const [stage, setStage] = useState<Stage>('closed');
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [confettiKey, setConfettiKey] = useState(0);
  const [downloading, setDownloading] = useState(false);
  const [downloaded, setDownloaded] = useState(false);

  // Error / Missing / Corrupted state
  if (!decoded.ok) {
    const errorCopy = {
      missing: "It looks like this link didn't include a letter. Maybe someone forgot the magic tail of the URL?",
      oversized: 'Whoa, this letter is a tiny bit too big to open from a link.',
      corrupted: "This link got a little crumpled on the way here and couldn't be opened.",
      unsupported_version: 'This letter was created with a newer or unsupported version of Wishpost.',
      invalid: "We couldn't find all the pieces of this little letter.",
    }[decoded.reason];

    return (
      <div className="min-h-screen bg-lavender bg-dots-light flex flex-col items-center justify-center px-4 py-12 text-center">
        <div className="max-w-lg w-full rounded-[36px] border-[3px] border-ink bg-paper shadow-card-lg p-8 sm:p-10">
          <WishpostMascot
            pose="oops"
            size={165}
            label="Wishpost mascot looking puzzled"
          />
          <h1 className="mt-2 font-display font-bold text-3xl sm:text-4xl text-ink leading-tight">
            Oopsie! This little letter got lost.
          </h1>
          <p className="mt-3 text-base font-medium text-ink-soft leading-relaxed">
            {errorCopy}
          </p>
          <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              to="/"
              onClick={clearHashIfPresent}
              className="w-full sm:w-auto inline-flex items-center justify-center px-7 py-3.5 rounded-full bg-butter hover:bg-butter-deep border-[2.5px] border-ink font-display font-bold text-base text-ink shadow-[0_4px_0_#24222D] transition-all"
            >
              Back to Wishpost
            </Link>
            <Link
              to="/create"
              onClick={clearHashIfPresent}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-7 py-3.5 rounded-full bg-coral hover:bg-coral-deep border-[2.5px] border-ink font-display font-bold text-base text-paper shadow-[0_4px_0_#24222D] transition-all"
            >
              Write a Wishpost
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const letter = decoded.data;
  const envTheme = ENVELOPE_THEMES[letter.envelope];

  const envelopeState: EnvelopeState =
    stage === 'closed' ? 'closed' : stage === 'opening' ? 'opening' : 'opened';

  const handleOpenEnvelope = () => {
    if (stage !== 'closed') return;
    playSealPop(soundEnabled);
    setStage('opening');
    window.setTimeout(() => {
      playPaperRustle(soundEnabled);
      setStage('opened');
    }, 520);
  };

  const handleReadLetter = () => {
    playChime(soundEnabled);
    setConfettiKey((k) => k + 1);
    setStage('reading');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReplay = () => {
    setDownloaded(false);
    setStage('closed');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDownload = async () => {
    try {
      setDownloading(true);
      await downloadLetterAsImage(letter);
      setDownloaded(true);
      window.setTimeout(() => setDownloaded(false), 2600);
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div
      className="min-h-screen w-full relative overflow-x-clip flex flex-col transition-colors duration-500"
      style={{ backgroundColor: envTheme.pageBg }}
    >
      {/* Subtle background texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-dots-light opacity-75"
      />

      {/* Confetti celebration on letter reveal */}
      <Confetti key={confettiKey} active={stage === 'reading' && confettiKey > 0} />

      {/* Minimal Top Bar */}
      <header className="relative z-40 w-full px-4 sm:px-6 pt-5 pb-2">
        <div className="max-w-5xl mx-auto flex items-center justify-between gap-3">
          <Link
            to="/"
            onClick={clearHashIfPresent}
            className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-paper/90 border-2 border-ink font-display font-bold text-base text-ink shadow-[0_3px_0_#24222D]"
          >
            wishpost<span className="text-coral">.</span>
          </Link>

          <button
            type="button"
            onClick={() => setSoundEnabled((prev) => !prev)}
            aria-label={soundEnabled ? 'Mute sound effects' : 'Enable sound effects'}
            aria-pressed={soundEnabled}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-paper/90 border-2 border-ink text-xs font-bold text-ink shadow-[0_3px_0_#24222D] hover:bg-butter transition-colors"
          >
            {soundEnabled ? (
              <>
                <Volume2 className="w-4 h-4 text-burgundy" />
                Sound on
              </>
            ) : (
              <>
                <VolumeX className="w-4 h-4 text-ink-soft" />
                Sound off
              </>
            )}
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-20 flex-1 flex flex-col items-center justify-center px-4 sm:px-6 py-8 sm:py-12">
        <AnimatePresence mode="wait">
          {stage !== 'reading' ? (
            <motion.section
              key="envelope-stage"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -24, scale: 0.96 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="w-full max-w-2xl mx-auto flex flex-col items-center text-center"
            >
              {/* Eyebrow */}
              <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-paper border-2 border-ink font-display font-bold text-xs tracking-[0.14em] uppercase text-burgundy shadow-[0_3px_0_#24222D] mb-5">
                You&apos;ve got mail!
              </span>

              <h1 className="font-display font-bold text-4xl sm:text-5xl md:text-[56px] leading-[1.05] text-ink">
                A little surprise for{' '}
                <span className="font-hand text-[48px] sm:text-[64px] md:text-[72px] text-burgundy inline-block -rotate-1">
                  {letter.recipient}.
                </span>
              </h1>

              <p className="mt-3 text-base sm:text-lg font-medium text-ink/80 max-w-md">
                Someone took a moment to write you something special.
              </p>

              {/* Interactive Layered 3D Envelope */}
              <div className="mt-16 sm:mt-20 mb-14 flex items-center justify-center w-full min-h-[260px] sm:min-h-[330px]">
                <Envelope
                  theme={letter.envelope}
                  seal={letter.seal}
                  paper={letter.paper}
                  recipient={letter.recipient}
                  sender={letter.sender}
                  title={letter.title}
                  previewMessage={letter.previewMessage}
                  state={envelopeState}
                  size="lg"
                  onSealClick={stage === 'closed' ? handleOpenEnvelope : undefined}
                />
              </div>

              {/* Action CTA */}
              <div className="min-h-[96px] flex flex-col items-center justify-start gap-3">
                {stage === 'closed' && (
                  <>
                    <button
                      type="button"
                      onClick={handleOpenEnvelope}
                      className="inline-flex items-center justify-center gap-2 px-9 py-4 rounded-full bg-coral hover:bg-coral-deep text-paper font-display font-bold text-lg sm:text-xl border-[3px] border-ink shadow-[0_6px_0_#24222D] hover:shadow-[0_8px_0_#24222D] active:translate-y-[3px] active:shadow-[0_2px_0_#24222D] transition-all"
                    >
                      Open your letter
                      <Heart className="w-5 h-5 fill-current" />
                    </button>
                    <p className="font-hand text-2xl font-bold text-ink/75">
                      Go on, it&apos;s yours.
                    </p>
                  </>
                )}

                {stage === 'opening' && (
                  <p className="font-hand text-3xl font-bold text-burgundy animate-pulse">
                    Unfolding your wish...
                  </p>
                )}

                {stage === 'opened' && (
                  <motion.div
                    initial={{ opacity: 0, y: 12, scale: 0.92 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.4, ease: [0.34, 1.56, 0.64, 1] }}
                    className="flex flex-col items-center gap-2.5"
                  >
                    <button
                      type="button"
                      onClick={handleReadLetter}
                      className="inline-flex items-center justify-center gap-2 px-9 py-4 rounded-full bg-butter hover:bg-butter-deep text-ink font-display font-bold text-lg sm:text-xl border-[3px] border-ink shadow-[0_6px_0_#24222D] hover:shadow-[0_8px_0_#24222D] active:translate-y-[3px] active:shadow-[0_2px_0_#24222D] transition-all"
                    >
                      Read your letter ✦
                    </button>
                    <p className="text-sm font-semibold text-ink/70">
                      Ready when you are.
                    </p>
                  </motion.div>
                )}
              </div>
            </motion.section>
          ) : (
            <motion.section
              key="letter-stage"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4 }}
              className="w-full max-w-3xl mx-auto"
            >
              {/* The Letter Sheet */}
              <LetterPaper letter={letter} animate />

              {/* Emotional Footer & Actions */}
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35, duration: 0.5 }}
                className="mt-10 text-center flex flex-col items-center gap-5"
              >
                <div>
                  <p className="font-display font-bold text-xl sm:text-2xl text-ink">
                    Someone just made your day a little sweeter.
                  </p>
                  <p className="font-hand text-2xl font-bold text-burgundy mt-1">
                    Delivered with love. — Wishpost
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3 w-full sm:w-auto">
                  <button
                    type="button"
                    onClick={handleReplay}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-paper hover:bg-cream border-[2.5px] border-ink font-display font-bold text-sm sm:text-base text-ink shadow-[0_4px_0_#24222D] transition-all"
                  >
                    <RotateCcw className="w-4 h-4" />
                    Read again
                  </button>

                  <button
                    type="button"
                    onClick={handleDownload}
                    disabled={downloading}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-mint hover:bg-mint-deep border-[2.5px] border-ink font-display font-bold text-sm sm:text-base text-ink shadow-[0_4px_0_#24222D] transition-all disabled:opacity-60"
                  >
                    {downloaded ? (
                      <>
                        <Check className="w-4 h-4 stroke-[3]" />
                        Saved!
                      </>
                    ) : (
                      <>
                        <Download className="w-4 h-4" />
                        {downloading ? 'Saving...' : 'Save as image'}
                      </>
                    )}
                  </button>

                  <Link
                    to="/create"
                    onClick={clearHashIfPresent}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-coral hover:bg-coral-deep border-[2.5px] border-ink font-display font-bold text-sm sm:text-base text-paper shadow-[0_4px_0_#24222D] transition-all"
                  >
                    Create your own Wishpost
                    <ArrowUpRight className="w-4 h-4 stroke-[2.6]" />
                  </Link>
                </div>

                <WishpostMascot
                  pose="delivering"
                  size={92}
                  label="Wishpost mascot delivering happiness"
                  className="mt-2"
                />
              </motion.div>
            </motion.section>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
};
