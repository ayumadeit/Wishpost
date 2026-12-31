import React, { useState } from 'react';
import { Eye, Mail } from 'lucide-react';
import { ENVELOPE_THEMES, LetterData } from '../types/letter';
import { Envelope } from './Envelope';
import { LetterPaper } from './LetterPaper';
import { WishpostMascot } from './WishpostMascot';

interface LivePreviewProps {
  data: LetterData;
}

export const LivePreview: React.FC<LivePreviewProps> = ({ data }) => {
  const [mode, setMode] = useState<'envelope' | 'letter'>('envelope');
  const envTheme = ENVELOPE_THEMES[data.envelope];

  return (
    <div className="lg:sticky lg:top-8 space-y-4">
      <div
        className="rounded-[36px] border-[3px] border-ink shadow-card-lg p-6 sm:p-8 flex flex-col items-center justify-between min-h-[430px] relative overflow-hidden transition-colors duration-300"
        style={{ backgroundColor: envTheme.pageBg }}
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-dots-light opacity-70 pointer-events-none"
        />

        {/* Top Bar Toggle */}
        <div className="relative z-10 w-full flex items-center justify-between gap-2 mb-6">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-paper/95 border-2 border-ink font-display font-bold text-xs text-ink shadow-[0_2px_0_#24222D]">
            Live preview
          </span>
          <div className="inline-flex rounded-full bg-paper/95 border-2 border-ink p-1 gap-1 shadow-[0_2px_0_#24222D]">
            <button
              type="button"
              onClick={() => setMode('envelope')}
              className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold transition-colors ${
                mode === 'envelope' ? 'bg-butter text-ink' : 'text-ink-soft hover:text-ink'
              }`}
            >
              <Mail className="w-3.5 h-3.5" />
              Envelope
            </button>
            <button
              type="button"
              onClick={() => setMode('letter')}
              className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold transition-colors ${
                mode === 'letter' ? 'bg-butter text-ink' : 'text-ink-soft hover:text-ink'
              }`}
            >
              <Eye className="w-3.5 h-3.5" />
              Letter
            </button>
          </div>
        </div>

        {/* Center Preview */}
        <div className="relative z-10 w-full flex items-center justify-center py-6">
          {mode === 'envelope' ? (
            <Envelope
              theme={data.envelope}
              seal={data.seal}
              paper={data.paper}
              recipient={data.recipient}
              sender={data.sender}
              title={data.title}
              previewMessage={data.previewMessage}
              state="closed"
              size="md"
            />
          ) : (
            <div className="w-full max-w-md scale-[0.94] sm:scale-100 origin-center">
              <LetterPaper
                animate={false}
                letter={{
                  ...data,
                  recipient: data.recipient.trim() || 'Someone Special',
                  sender: data.sender.trim() || 'Your Name',
                  message:
                    data.message.trim() ||
                    "Your New Year wish will appear right here, formatted just the way you write it.",
                }}
              />
            </div>
          )}
        </div>

        {/* Helper caption + mini mascot */}
        <div className="relative z-10 w-full flex items-center justify-between gap-3 pt-4">
          <p className="font-hand text-xl font-bold text-ink leading-tight">
            {mode === 'envelope'
              ? 'Looks adorable already!'
              : 'Your words on warm paper.'}
          </p>
          <WishpostMascot
            pose="holding"
            size={68}
            animate={false}
            label="Wishpost mascot holding your draft letter"
          />
        </div>
      </div>
    </div>
  );
};
