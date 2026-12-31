import React, { useMemo, useState } from 'react';
import { Navbar } from '../components/Navbar';
import { WishForm } from '../components/WishForm';
import { LivePreview } from '../components/LivePreview';
import { SharePanel } from '../components/SharePanel';
import { DEFAULT_LETTER_FORM, LetterData } from '../types/letter';
import { validateLetterData } from '../utils/validation';

export const Create: React.FC = () => {
  const [formData, setFormData] = useState<LetterData>(DEFAULT_LETTER_FORM);
  const [touched, setTouched] = useState<Partial<Record<keyof LetterData, boolean>>>({});
  const [step, setStep] = useState<'edit' | 'seal'>('edit');

  const validation = useMemo(() => validateLetterData(formData), [formData]);

  const isMandatoryComplete =
    formData.sender.trim().length > 0 &&
    formData.recipient.trim().length > 0 &&
    formData.message.trim().length > 0 &&
    validation.isValid;

  const handleChange = <K extends keyof LetterData>(field: K, value: LetterData[K]) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleBlur = (field: keyof LetterData) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTouched({
      sender: true,
      recipient: true,
      title: true,
      message: true,
      previewMessage: true,
    });
    if (!validation.isValid) return;
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setStep('seal');
  };

  const handleCreateAnother = () => {
    setFormData(DEFAULT_LETTER_FORM);
    setTouched({});
    setStep('edit');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-cream bg-grid-stationery">
      <Navbar variant="minimal" />

      {step === 'seal' ? (
        <main className="flex-1">
          <SharePanel
            letter={formData}
            onEdit={() => {
              setStep('edit');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onCreateAnother={handleCreateAnother}
          />
        </main>
      ) : (
        <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 pt-4 pb-20">
          {/* Editor Header */}
          <div className="text-center lg:text-left mb-8 sm:mb-10">
            <span className="inline-block px-3.5 py-1 rounded-full bg-butter border-2 border-ink font-display font-bold text-xs tracking-[0.1em] uppercase shadow-[0_3px_0_#24222D] mb-3">
              Letter studio
            </span>
            <h1 className="font-display font-bold text-3xl sm:text-5xl text-ink leading-[1.06]">
              Okay, let&apos;s make something lovely.
            </h1>
            <p className="mt-2 text-base sm:text-lg font-medium text-ink-soft">
              Who&apos;s getting a little surprise?
            </p>
          </div>

          {/* Two-Column Desktop / Stacked Mobile */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7">
              <WishForm
                data={formData}
                errors={validation.errors}
                touched={touched}
                isComplete={isMandatoryComplete}
                onChange={handleChange}
                onBlur={handleBlur}
                onSubmit={handleSubmit}
              />
            </div>

            <div className="lg:col-span-5">
              <LivePreview data={formData} />
            </div>
          </div>
        </main>
      )}
    </div>
  );
};
