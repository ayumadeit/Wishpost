import React from 'react';
import { Check } from 'lucide-react';
import { PAPER_STYLES, PaperStyle } from '../types/letter';

interface PaperSelectorProps {
  value: PaperStyle;
  onChange: (paper: PaperStyle) => void;
}

const PAPER_ORDER: PaperStyle[] = ['classic', 'vintage', 'minimal'];

export const PaperSelector: React.FC<PaperSelectorProps> = ({ value, onChange }) => {
  return (
    <fieldset className="space-y-3">
      <legend className="font-display font-bold text-lg text-ink">
        Paper style
      </legend>
      <div className="grid grid-cols-3 gap-3">
        {PAPER_ORDER.map((id) => {
          const paper = PAPER_STYLES[id];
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
              <div
                className={`w-12 h-14 rounded-lg border-2 border-ink p-1.5 flex flex-col justify-start gap-1.5 ${paper.className}`}
                aria-hidden="true"
              >
                <span
                  className="block h-1 w-5 rounded-full opacity-70"
                  style={{ backgroundColor: paper.accentColor }}
                />
                <span className="block h-1 w-full rounded-full bg-ink/15" />
                <span className="block h-1 w-4/5 rounded-full bg-ink/15" />
                <span className="block h-1 w-3/5 rounded-full bg-ink/15" />
              </div>
              <span className="font-display font-semibold text-xs sm:text-sm text-ink leading-tight">
                {paper.label}
              </span>
            </button>
          );
        })}
      </div>
    </fieldset>
  );
};
