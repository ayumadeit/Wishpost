import React from 'react';
import { ArrowUpRight, AlertCircle } from 'lucide-react';
import { LETTER_LIMITS, LetterData, PAPER_STYLES } from '../types/letter';
import { EnvelopeSelector } from './EnvelopeSelector';
import { PaperSelector } from './PaperSelector';
import { SealSelector } from './SealSelector';

interface WishFormProps {
  data: LetterData;
  errors: Partial<Record<keyof LetterData, string>>;
  touched: Partial<Record<keyof LetterData, boolean>>;
  isComplete: boolean;
  onChange: <K extends keyof LetterData>(field: K, value: LetterData[K]) => void;
  onBlur: (field: keyof LetterData) => void;
  onSubmit: (e: React.FormEvent) => void;
}

export const WishForm: React.FC<WishFormProps> = ({
  data,
  errors,
  touched,
  isComplete,
  onChange,
  onBlur,
  onSubmit,
}) => {
  const messageLength = data.message.length;
  const nearLimit = messageLength >= LETTER_LIMITS.message - 80;
  const overLimit = messageLength > LETTER_LIMITS.message;
  const selectedPaper = PAPER_STYLES[data.paper];

  const fieldClasses = (hasError: boolean) =>
    `w-full rounded-2xl border-[2.5px] bg-paper px-4 py-3 text-base font-medium text-ink placeholder:text-ink-soft/60 transition-colors focus:outline-none ${
      hasError
        ? 'border-coral-deep focus:border-coral-deep'
        : 'border-ink/30 focus:border-ink focus:bg-white'
    }`;

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="rounded-[32px] border-[3px] border-ink bg-paper shadow-card-lg p-6 sm:p-8 space-y-6"
    >
      {/* Names Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="sender-name" className="block font-display font-bold text-sm text-ink mb-1.5">
            Sender name <span className="text-coral">*</span>
          </label>
          <input
            id="sender-name"
            type="text"
            value={data.sender}
            maxLength={LETTER_LIMITS.sender}
            placeholder="Your name"
            onChange={(e) => onChange('sender', e.target.value)}
            onBlur={() => onBlur('sender')}
            aria-invalid={Boolean(touched.sender && errors.sender)}
            className={fieldClasses(Boolean(touched.sender && errors.sender))}
          />
          {touched.sender && errors.sender && (
            <p className="mt-1.5 text-xs font-semibold text-coral-deep flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              {errors.sender}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="recipient-name" className="block font-display font-bold text-sm text-ink mb-1.5">
            Recipient name <span className="text-coral">*</span>
          </label>
          <input
            id="recipient-name"
            type="text"
            value={data.recipient}
            maxLength={LETTER_LIMITS.recipient}
            placeholder="Who is this little letter for?"
            onChange={(e) => onChange('recipient', e.target.value)}
            onBlur={() => onBlur('recipient')}
            aria-invalid={Boolean(touched.recipient && errors.recipient)}
            className={fieldClasses(Boolean(touched.recipient && errors.recipient))}
          />
          {touched.recipient && errors.recipient && (
            <p className="mt-1.5 text-xs font-semibold text-coral-deep flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              {errors.recipient}
            </p>
          )}
        </div>
      </div>

      {/* Letter Title */}
      <div>
        <label htmlFor="letter-title" className="block font-display font-bold text-sm text-ink mb-1.5">
          Letter title <span className="text-ink-soft font-body font-normal">(optional)</span>
        </label>
        <input
          id="letter-title"
          type="text"
          value={data.title}
          maxLength={LETTER_LIMITS.title}
          placeholder="A little something for you..."
          onChange={(e) => onChange('title', e.target.value)}
          onBlur={() => onBlur('title')}
          className={fieldClasses(Boolean(touched.title && errors.title))}
        />
      </div>

      {/* New Year Wish (stationery textarea) */}
      <div>
        <div className="flex items-center justify-between gap-2 mb-1.5">
          <label htmlFor="letter-message" className="font-display font-bold text-sm text-ink">
            Your New Year wish <span className="text-coral">*</span>
          </label>
          <span
            className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${
              overLimit
                ? 'bg-coral text-paper'
                : nearLimit
                  ? 'bg-butter text-ink'
                  : 'bg-cream text-ink-soft'
            }`}
          >
            {messageLength} / {LETTER_LIMITS.message}
          </span>
        </div>

        <div
          className={`rounded-2xl border-[2.5px] overflow-hidden transition-colors ${
            touched.message && errors.message
              ? 'border-coral-deep'
              : 'border-ink/30 focus-within:border-ink'
          } ${selectedPaper.className}`}
        >
          <div className="px-4 pt-3 pb-1 border-b border-ink/10 flex items-center justify-between">
            <span className="font-hand text-xl font-bold text-ink-soft">
              Dear {data.recipient.trim() || 'someone special'},
            </span>
            <span className="text-xs font-semibold text-ink-soft/70 uppercase tracking-wider">
              {selectedPaper.label} paper
            </span>
          </div>
          <textarea
            id="letter-message"
            rows={7}
            value={data.message}
            maxLength={LETTER_LIMITS.message}
            placeholder="Dear someone special, here's to another year of wonderful memories, laughter and beautiful beginnings..."
            onChange={(e) => onChange('message', e.target.value)}
            onBlur={() => onBlur('message')}
            aria-invalid={Boolean(touched.message && errors.message)}
            className="w-full bg-transparent px-4 py-2 text-base font-medium text-ink placeholder:text-ink-soft/55 focus:outline-none resize-y min-h-[192px] stationery-textarea"
          />
        </div>
        {touched.message && errors.message && (
          <p className="mt-1.5 text-xs font-semibold text-coral-deep flex items-center gap-1">
            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
            {errors.message}
          </p>
        )}
      </div>

      {/* Optional Custom Sign-off */}
      <div>
        <label htmlFor="letter-signoff" className="block font-display font-bold text-sm text-ink mb-1.5">
          Sign-off{' '}
          <span className="text-ink-soft font-body font-normal">
            (optional — defaults to &ldquo;With love,&rdquo;)
          </span>
        </label>
        <input
          id="letter-signoff"
          type="text"
          value={data.signOff ?? ''}
          maxLength={LETTER_LIMITS.signOff}
          placeholder="With love,"
          onChange={(e) => onChange('signOff', e.target.value)}
          onBlur={() => onBlur('signOff')}
          className={fieldClasses(Boolean(touched.signOff && errors.signOff))}
        />
        {touched.signOff && errors.signOff && (
          <p className="mt-1.5 text-xs font-semibold text-coral-deep flex items-center gap-1">
            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
            {errors.signOff}
          </p>
        )}
      </div>

      {/* Optional Envelope Preview Message */}
      <div>
        <label htmlFor="preview-message" className="block font-display font-bold text-sm text-ink mb-1.5">
          Envelope preview note{' '}
          <span className="text-ink-soft font-body font-normal">(optional)</span>
        </label>
        <input
          id="preview-message"
          type="text"
          value={data.previewMessage ?? ''}
          maxLength={LETTER_LIMITS.previewMessage}
          placeholder="You've got a little surprise!"
          onChange={(e) => onChange('previewMessage', e.target.value)}
          onBlur={() => onBlur('previewMessage')}
          className={fieldClasses(Boolean(touched.previewMessage && errors.previewMessage))}
        />
      </div>

      <hr className="border-t-2 border-dashed border-ink/15" />

      {/* Customisation Pickers */}
      <div className="space-y-6">
        <EnvelopeSelector
          value={data.envelope}
          onChange={(val) => onChange('envelope', val)}
        />
        <PaperSelector
          value={data.paper}
          onChange={(val) => onChange('paper', val)}
        />
        <SealSelector
          value={data.seal}
          onChange={(val) => onChange('seal', val)}
        />
      </div>

      {/* Submit */}
      <div className="pt-2">
        <button
          type="submit"
          disabled={!isComplete}
          className={`w-full inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full font-display font-bold text-lg border-[3px] border-ink transition-all ${
            isComplete
              ? 'bg-coral hover:bg-coral-deep text-paper shadow-[0_6px_0_#24222D] hover:shadow-[0_8px_0_#24222D] active:translate-y-[3px] active:shadow-[0_2px_0_#24222D] cursor-pointer'
              : 'bg-cream-deep text-ink-soft/60 border-ink/30 cursor-not-allowed'
          }`}
        >
          Seal my little wish
          <ArrowUpRight className="w-5 h-5 stroke-[2.8]" />
        </button>
        {!isComplete && (
          <p className="mt-2.5 text-center text-xs font-semibold text-ink-soft">
            Add your name, recipient&apos;s name, and a little wish to unlock sealing.
          </p>
        )}
      </div>
    </form>
  );
};
