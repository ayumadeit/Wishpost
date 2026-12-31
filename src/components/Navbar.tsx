import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

interface NavbarProps {
  variant?: 'floating' | 'minimal';
}

const MiniLogoMascot: React.FC = () => (
  <svg viewBox="0 0 44 44" className="w-8 h-8 sm:w-9 sm:h-9 shrink-0" aria-hidden="true">
    <rect x="3" y="8" width="38" height="28" rx="9" fill="#FFF7E9" stroke="#24222D" strokeWidth="2.8" />
    <path d="M5 12 L22 25 L39 12" fill="#F5E7CE" stroke="#24222D" strokeWidth="2.6" strokeLinejoin="round" strokeLinecap="round" />
    <circle cx="15" cy="19" r="1.8" fill="#24222D" />
    <circle cx="29" cy="19" r="1.8" fill="#24222D" />
    <ellipse cx="11.5" cy="22.5" rx="2.8" ry="1.6" fill="#F6A6B5" opacity="0.85" />
    <ellipse cx="32.5" cy="22.5" rx="2.8" ry="1.6" fill="#F6A6B5" opacity="0.85" />
    <circle cx="22" cy="26" r="6.2" fill="#87394A" stroke="#24222D" strokeWidth="2.2" />
    <path
      d="M22 29 C18.8 26.6 18.2 24.4 20.1 23.6 C21.1 23.2 21.7 23.9 22 24.5 C22.3 23.9 22.9 23.2 23.9 23.6 C25.8 24.4 25.2 26.6 22 29 Z"
      fill="#F6C8D0"
    />
  </svg>
);

export const Navbar: React.FC<NavbarProps> = ({ variant = 'floating' }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const handleSectionLink = (sectionId: string) => {
    setMobileOpen(false);
    if (location.pathname !== '/') {
      navigate(`/#${sectionId}`);
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        el?.scrollIntoView({ behavior: 'smooth' });
      }, 80);
      return;
    }
    const el = document.getElementById(sectionId);
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  if (variant === 'minimal') {
    return (
      <header className="w-full px-4 sm:px-6 pt-5 pb-3 relative z-40">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-paper/95 border-2 border-ink shadow-sticker btn-tactile"
          >
            <MiniLogoMascot />
            <span className="font-display font-bold text-xl tracking-tight text-ink">
              wishpost<span className="text-coral">.</span>
            </span>
          </Link>

          <Link
            to="/"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-paper/95 border-2 border-ink font-semibold text-sm text-ink shadow-sm hover:bg-butter transition-colors"
          >
            ← Back to home
          </Link>
        </div>
      </header>
    );
  }

  return (
    <header className="fixed top-4 inset-x-0 z-50 px-4 sm:px-6 pointer-events-none">
      <nav
        aria-label="Primary navigation"
        className="max-w-4xl mx-auto pointer-events-auto bg-paper/95 backdrop-blur-sm border-[2.5px] border-ink rounded-full px-3 sm:px-4 py-2 shadow-sticker flex items-center justify-between gap-3"
      >
        {/* Left: Logo */}
        <Link
          to="/"
          className="inline-flex items-center gap-2 pl-1 pr-2 py-0.5 rounded-full focus-visible:outline-none"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          <MiniLogoMascot />
          <span className="font-display font-bold text-xl sm:text-[22px] tracking-tight text-ink">
            wishpost<span className="text-coral">.</span>
          </span>
        </Link>

        {/* Center: Links (desktop) */}
        <div className="hidden md:flex items-center gap-1">
          <button
            type="button"
            onClick={() => handleSectionLink('how-it-works')}
            className="px-4 py-1.5 rounded-full text-sm font-semibold text-ink-soft hover:text-ink hover:bg-cream transition-colors"
          >
            How it works
          </button>
          <button
            type="button"
            onClick={() => handleSectionLink('the-idea')}
            className="px-4 py-1.5 rounded-full text-sm font-semibold text-ink-soft hover:text-ink hover:bg-cream transition-colors"
          >
            The idea
          </button>
          <a
            href="https://www.linkedin.com/in/ayush-linked"
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-1.5 rounded-full text-sm font-semibold text-ink-soft hover:text-ink hover:bg-cream transition-colors"
          >
            Creator
          </a>
        </div>

        {/* Right: CTA + Mobile menu toggle */}
        <div className="flex items-center gap-2">
          <Link
            to="/create"
            className="hidden sm:inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-butter hover:bg-butter-deep border-2 border-ink font-display font-semibold text-sm text-ink shadow-[0_3px_0_#24222D] hover:shadow-[0_4px_0_#24222D] active:translate-y-[2px] active:shadow-none transition-all"
          >
            Create a wish
            <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full bg-cream border-2 border-ink text-ink"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="md:hidden pointer-events-auto max-w-sm mx-auto mt-3 bg-paper border-[2.5px] border-ink rounded-[28px] p-4 shadow-card-lg flex flex-col gap-2"
          >
            <button
              type="button"
              onClick={() => handleSectionLink('how-it-works')}
              className="w-full text-left px-4 py-3 rounded-2xl font-semibold text-ink hover:bg-cream transition-colors"
            >
              How it works
            </button>
            <button
              type="button"
              onClick={() => handleSectionLink('the-idea')}
              className="w-full text-left px-4 py-3 rounded-2xl font-semibold text-ink hover:bg-cream transition-colors"
            >
              The idea
            </button>
            <a
              href="https://www.linkedin.com/in/ayush-linked"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="w-full text-left px-4 py-3 rounded-2xl font-semibold text-ink hover:bg-cream transition-colors"
            >
              Creator
            </a>
            <Link
              to="/create"
              onClick={() => setMobileOpen(false)}
              className="mt-1 w-full inline-flex items-center justify-center gap-1.5 px-5 py-3 rounded-full bg-butter border-2 border-ink font-display font-bold text-ink shadow-[0_4px_0_#24222D]"
            >
              Create a wish
              <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
