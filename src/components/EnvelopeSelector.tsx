import React from 'react';
import { Check } from 'lucide-react';
import { ENVELOPE_THEMES, EnvelopeTheme } from '../types/letter';

interface EnvelopeSelectorProps {
  value: EnvelopeTheme;
  onChange: (theme: EnvelopeTheme) => void;
}

const THEME_ORDER: EnvelopeTheme[] = ['cream', 'berry', 'sky', 'lavender'];

export const EnvelopeSelector: React.FC<EnvelopeSelectorProps> = ({ value, onChange }) => {
  return (
    <fieldset className="space-y-3">
      <legend className="font-display font-bold text-lg text-ink">
        Envelope colour
      </legend>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {THEME_ORDER.map((id) => {
          const theme = ENVELOPE_THEMES[id];
          const selected = value === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => onChange(id)}
              aria-pressed={selected}
              className={`relative rounded-2xl border-[2.5px] p-3 text-center transition-all flex flex-col items-center gap-2 ${
                selected
                  ? 'border-ink bg-butter/40 shadow-[0_4px_0_#24222D] -translate-y-0.5'
                  : 'border-ink/25 bg-paper hover:border-ink/60 hover:-translate-y-0.5'
              }`}
            >
              {selected && (
                <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-burgundy text-paper border-2 border-ink flex items-center justify-center">
                  <Check className="w-3.5 h-3.5 stroke-[3]" />
                </span>
              )}
              {/* Miniature envelope SVG */}
              <svg viewBox="0 0 72 48" className="w-14 h-10" aria-hidden="true">
                <rect x="2" y="2" width="68" height="44" rx="8" fill={theme.body} stroke="#24222D" strokeWidth="2.8" />
                <polygon points="4,4 36,28 68,4" fill={theme.flapTop} stroke="#24222D" strokeWidth="2.4" strokeLinejoin="round" />
                <circle cx="36" cy="27" r="6" fill="#87394A" stroke="#24222D" strokeWidth="2" />
              </svg>
              <span className="font-display font-semibold text-xs sm:text-sm text-ink leading-tight">
                {theme.label}
              </span>
            </button>
          );
        })}
      </div>
    </fieldset>
  );
};
