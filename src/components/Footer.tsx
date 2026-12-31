import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Github, Linkedin } from 'lucide-react';
import { WishpostMascot } from './WishpostMascot';

export const Footer: React.FC = () => {
  return (
    <footer className="relative bg-burgundy scallop-top-burgundy text-cream pt-16 sm:pt-24 pb-10 overflow-x-clip">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center flex flex-col items-center">
        <div className="relative mb-2">
          <WishpostMascot
            pose="goodbye"
            size={180}
            label="Wishpost mascot waving goodbye"
          />
        </div>

        <h2 className="font-display font-bold text-4xl sm:text-5xl md:text-6xl leading-[1.06] text-paper max-w-2xl">
          Go make someone&apos;s day a little{' '}
          <span className="font-hand text-butter text-[48px] sm:text-[64px] md:text-[74px] inline-block -rotate-2">
            sweeter.
          </span>
        </h2>

        <p className="mt-4 text-cream/85 font-medium text-base sm:text-lg max-w-md">
          Every wish deserves a little envelope.
        </p>

        <Link
          to="/create"
          className="mt-8 inline-flex items-center gap-2 px-8 py-4 rounded-full bg-butter hover:bg-butter-deep text-ink font-display font-bold text-lg sm:text-xl border-[3px] border-ink shadow-[0_6px_0_#24222D] hover:shadow-[0_8px_0_#24222D] active:translate-y-[3px] active:shadow-[0_2px_0_#24222D] transition-all"
        >
          Create a Wishpost
          <ArrowUpRight className="w-5 h-5 stroke-[2.8]" />
        </Link>

        {/* Creator & Repo links */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <a
            href="https://www.linkedin.com/in/ayush-linked"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-paper/95 hover:bg-paper text-ink font-display font-bold text-sm border-2 border-ink shadow-[0_4px_0_#24222D] hover:shadow-[0_5px_0_#24222D] active:translate-y-[2px] active:shadow-none transition-all"
          >
            <Linkedin className="w-4 h-4 text-[#0A66C2]" />
            Creator&apos;s LinkedIn
          </a>
          <a
            href="https://github.com/ayumadeit/Wishpost"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-cream/15 hover:bg-cream/25 text-paper font-display font-bold text-sm border-2 border-cream/50 hover:border-cream transition-all"
          >
            <Github className="w-4 h-4" />
            GitHub Repo
          </a>
        </div>

        <div className="mt-12 pt-6 border-t border-cream/20 w-full flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-cream/80 font-medium">
          <span className="font-display font-bold text-lg text-paper">
            wishpost<span className="text-butter">.</span>
          </span>
          <span>Made with a little love. © 2027 Wishpost.</span>
          <span className="font-hand text-xl text-butter">
            Write it. Seal it. Send a little happiness.
          </span>
        </div>
      </div>
    </footer>
  );
};
