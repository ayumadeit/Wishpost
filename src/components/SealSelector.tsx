import React from 'react';
import { Check } from 'lucide-react';
import { SEAL_STYLES, WaxSealStyle } from '../types/letter';
import { WaxSeal } from './WaxSeal';

interface SealSelectorProps {
  value: WaxSealStyle;
  onChange: (seal: WaxSealStyle) => void;
}

const SEAL_ORDER: WaxSealStyle[] = ['heart', 'star', 'flower'];

export const SealSelector: React.FC<SealSelectorProps> = ({ value, onChange }) => {
  return (
    <fieldset className="space-y-3">
      <legend className="font-display font-bold text-lg text-ink">
        Wax seal
      </legend>
      <div className="grid grid-cols-3 gap-3">
        {SEAL_ORDER.map((id) => {
          const seal = SEAL_STYLES[id];
          const selected = value === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => onChange(id)}
              aria-pressed={selected}
              className={`relative rounded-2xl border-[2.5px] p-3 text-center transition-all flex flex-col items-center gap-1.5 ${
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
              <WaxSeal style={id} size={46} />
              <span className="font-display font-semibold text-xs sm:text-sm text-ink leading-tight">
                {seal.label}
              </span>
            </button>
          );
        })}
      </div>
    </fieldset>
  );
};
