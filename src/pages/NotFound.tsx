import React from 'react';
import { Link } from 'react-router-dom';
import { WishpostMascot } from '../components/WishpostMascot';

export const NotFound: React.FC = () => {
  return (
    <div className="min-h-screen bg-sky bg-dots-light flex items-center justify-center px-4 py-12 text-center">
      <div className="max-w-md w-full rounded-[36px] border-[3px] border-ink bg-paper shadow-card-lg p-8 sm:p-10">
        <WishpostMascot
          pose="oops"
          size={160}
          label="Wishpost mascot looking for the missing page"
        />
        <p className="mt-2 font-display font-bold text-sm uppercase tracking-[0.14em] text-burgundy">
          404 — Page not found
        </p>
        <h1 className="mt-1 font-display font-bold text-3xl sm:text-4xl text-ink">
          Oopsie! This little corner is empty.
        </h1>
        <p className="mt-3 text-base font-medium text-ink-soft">
          Let&apos;s get you back to where the wishes live.
        </p>
        <Link
          to="/"
          className="mt-7 inline-flex items-center justify-center px-8 py-3.5 rounded-full bg-butter hover:bg-butter-deep border-[2.5px] border-ink font-display font-bold text-base text-ink shadow-[0_4px_0_#24222D] transition-all"
        >
          Head back home
        </Link>
      </div>
    </div>
  );
};
