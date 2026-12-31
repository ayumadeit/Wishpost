import React, { useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { Home } from './pages/Home';
import { Create } from './pages/Create';
import { Preview } from './pages/Preview';
import { Letter } from './pages/Letter';
import { NotFound } from './pages/NotFound';
import { extractLetterFromHash } from './utils/decodeLetter';

export const App: React.FC = () => {
  const [hashLetter, setHashLetter] = useState<{
    found: boolean;
    encoded: string | null;
  }>(() =>
    typeof window !== 'undefined'
      ? extractLetterFromHash(window.location.hash)
      : { found: false, encoded: null },
  );

  useEffect(() => {
    const syncHash = () => {
      setHashLetter(extractLetterFromHash(window.location.hash));
    };

    window.addEventListener('hashchange', syncHash);
    return () => window.removeEventListener('hashchange', syncHash);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        {hashLetter.found ? (
          <Letter hashEncoded={hashLetter.encoded} />
        ) : (
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/create" element={<Create />} />
            <Route path="/preview" element={<Preview />} />
            <Route path="/letter" element={<Letter />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        )}
      </BrowserRouter>
    </MotionConfig>
  );
};

export default App;
