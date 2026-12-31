import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Check,
  Copy,
  Edit3,
  ExternalLink,
  Plus,
  Share2,
  Sparkles,
  AlertCircle,
} from 'lucide-react';
import { ENVELOPE_THEMES, LetterData } from '../types/letter';
import { copyToClipboard, generateShareLink } from '../utils/generateLink';
import { Envelope } from './Envelope';
import { WishpostMascot } from './WishpostMascot';
import { Confetti } from './Confetti';

interface SharePanelProps {
  letter: LetterData;
  onEdit: () => void;
  onCreateAnother: () => void;
}

export const SharePanel: React.FC<SharePanelProps> = ({
  letter,
  onEdit,
  onCreateAnother,
}) => {
  const [sealed, setSealed] = useState(false);
  const [shareUrl, setShareUrl] = useState('');
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'failed'>('idle');
  const [linkError, setLinkError] = useState<string | null>(null);
  const [showConfetti, setShowConfetti] = useState(false);

  const envTheme = ENVELOPE_THEMES[letter.envelope];
  const supportsNativeShare =
    typeof navigator !== 'undefined' && typeof navigator.share === 'function';

  useEffect(() => {
    const timer = window.setTimeout(() => setSealed(true), 450);
    return () => window.clearTimeout(timer);
  }, []);

  const handleGenerate = () => {
    try {
      setLinkError(null);
      const result = generateShareLink(letter);
      setShareUrl(result.url);
      setShowConfetti(true);
    } catch (err) {
      setLinkError(
        err instanceof Error
          ? err.message
          : 'Oops! We could not generate a link for this letter. Try shortening your wish slightly.',
      );
    }
  };

  const handleCopy = async () => {
    if (!shareUrl) return;
    const ok = await copyToClipboard(shareUrl);
    if (ok) {
      setCopyStatus('copied');
      setTimeout(() => setCopyStatus('idle'), 2800);
    } else {
      setCopyStatus('failed');
    }
  };

  const handleNativeShare = async () => {
    if (!shareUrl || !supportsNativeShare) {
      await handleCopy();
      return;
    }
    try {
      await navigator.share({
        title: `A Wishpost for ${letter.recipient}`,
        text: `${letter.sender} sent you a little New Year wish on Wishpost!`,
        url: shareUrl,
      });
    } catch {
      // User dismissed share sheet; no error needed
    }
  };

  return (
    <div
      className="min-h-[calc(100vh-88px)] py-10 sm:py-16 px-4 sm:px-6 relative overflow-x-clip"
      style={{ backgroundColor: envTheme.pageBg }}
    >
      <Confetti active={showConfetti} />

      <div className="max-w-3xl mx-auto text-center relative z-10">
        {/* Celebrating mascot */}
        <motion.div
          initial={{ scale: 0.7, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, ease: [0.34, 1.56, 0.64, 1] }}
          className="flex justify-center mb-1"
        >
          <WishpostMascot
            pose="celebrating"
            size={128}
            label="Wishpost mascot celebrating your sealed letter"
          />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="font-display font-bold text-4xl sm:text-5xl md:text-6xl text-ink leading-[1.04]"
        >
          LOOK WHAT YOU MADE!
        </motion.h1>

        <p className="mt-2.5 text-lg sm:text-xl font-medium text-ink/80">
          One little letter. A whole lot of love.
        </p>

        {/* Animated Sealing Envelope */}
        <motion.div
          initial={{ opacity: 0, y: 28, scale: 0.92 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="relative flex justify-center my-12"
        >
          {/* Tiny animated sparkles when sealed */}
          {sealed && (
            <>
              <motion.span
                aria-hidden="true"
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: [0, 1, 0.8], scale: [0, 1.25, 1] }}
                transition={{ duration: 0.6 }}
                className="absolute -top-4 left-[18%] sm:left-[26%] text-butter text-3xl select-none"
              >
                ✦
              </motion.span>
              <motion.span
                aria-hidden="true"
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: [0, 1, 0.8], scale: [0, 1.2, 1] }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="absolute top-6 right-[16%] sm:right-[24%] text-coral text-2xl select-none"
              >
                ♡
              </motion.span>
            </>
          )}

          <Envelope
            theme={letter.envelope}
            seal={letter.seal}
            paper={letter.paper}
            recipient={letter.recipient}
            sender={letter.sender}
            title={letter.title}
            previewMessage={letter.previewMessage}
            state={sealed ? 'closed' : 'opening'}
            size="md"
          />
        </motion.div>

        {/* Generate or Share Card */}
        <div className="rounded-[32px] border-[3px] border-ink bg-paper shadow-card-lg p-6 sm:p-8 max-w-2xl mx-auto">
          {!shareUrl ? (
            <div className="space-y-4">
              <p className="font-hand text-2xl font-bold text-burgundy">
                Sealed for {letter.recipient} with a little {letter.seal}!
              </p>

              <button
                type="button"
                onClick={handleGenerate}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-coral hover:bg-coral-deep text-paper font-display font-bold text-lg border-[3px] border-ink shadow-[0_6px_0_#24222D] hover:shadow-[0_8px_0_#24222D] active:translate-y-[3px] active:shadow-[0_2px_0_#24222D] transition-all"
              >
                <Sparkles className="w-5 h-5" />
                Generate my Wishpost link
              </button>

              {linkError && (
                <p className="text-sm font-semibold text-coral-deep flex items-center justify-center gap-1.5">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  {linkError}
                </p>
              )}

              <div className="pt-2">
                <button
                  type="button"
                  onClick={onEdit}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink-soft hover:text-ink transition-colors"
                >
                  <Edit3 className="w-4 h-4" />
                  Edit your wish
                </button>
              </div>
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-5"
            >
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-mint border-2 border-ink font-display font-bold text-sm text-ink shadow-[0_3px_0_#24222D]">
                <Check className="w-4 h-4 stroke-[3]" />
                Yay! Your little wish is ready to fly.
              </div>

              {/* Generated URL box */}
              <div className="flex flex-col sm:flex-row gap-2.5">
                <input
                  type="text"
                  readOnly
                  value={shareUrl}
                  aria-label="Shareable Wishpost link"
                  onFocus={(e) => e.currentTarget.select()}
                  className="flex-1 rounded-2xl border-2 border-ink bg-cream px-4 py-3 text-sm font-medium text-ink focus:outline-none truncate"
                />
                <button
                  type="button"
                  onClick={handleCopy}
                  className={`inline-flex items-center justify-center gap-2 px-6 py-3 rounded-2xl border-2 border-ink font-display font-bold text-sm shadow-[0_4px_0_#24222D] active:translate-y-[2px] active:shadow-none transition-all shrink-0 ${
                    copyStatus === 'copied'
                      ? 'bg-mint text-ink'
                      : 'bg-butter hover:bg-butter-deep text-ink'
                  }`}
                >
                  {copyStatus === 'copied' ? (
                    <>
                      <Check className="w-4 h-4 stroke-[3]" />
                      Copied!
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      Copy link
                    </>
                  )}
                </button>
              </div>

              {copyStatus === 'failed' && (
                <p className="text-xs font-semibold text-coral-deep flex items-center justify-center gap-1.5">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  Couldn&apos;t copy automatically — please select the link above and copy it manually.
                </p>
              )}

              <p className="text-xs text-ink-soft leading-relaxed">
                Tip: Anyone with this link can read your wish — no account needed. (Your letter is
                stored directly inside the link for easy sharing, not encrypted.)
              </p>

              {/* Actions */}
              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <a
                  href={shareUrl}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-lavender hover:bg-lavender-deep border-2 border-ink font-display font-bold text-sm text-ink shadow-[0_3px_0_#24222D] transition-all"
                >
                  <ExternalLink className="w-4 h-4" />
                  Preview your letter
                </a>

                {supportsNativeShare && (
                  <button
                    type="button"
                    onClick={handleNativeShare}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-sky hover:bg-sky-deep border-2 border-ink font-display font-bold text-sm text-ink shadow-[0_3px_0_#24222D] transition-all"
                  >
                    <Share2 className="w-4 h-4" />
                    Share
                  </button>
                )}

                <button
                  type="button"
                  onClick={onEdit}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-cream hover:bg-cream-deep border-2 border-ink font-semibold text-sm text-ink transition-colors"
                >
                  <Edit3 className="w-4 h-4" />
                  Edit your wish
                </button>

                <button
                  type="button"
                  onClick={onCreateAnother}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-paper hover:bg-pink-soft border-2 border-ink font-semibold text-sm text-ink transition-colors"
                >
                  <Plus className="w-4 h-4" />
                  Create another
                </button>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
};
