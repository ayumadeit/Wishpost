import React, { useMemo } from 'react';
import { motion } from 'framer-motion';

interface ConfettiProps {
  active: boolean;
}

const COLORS = ['#FF826C', '#FFE17B', '#F6C8D0', '#B8E5D3', '#C9C5F2', '#A9D5E8', '#87394A'];
const SHAPES = ['circle', 'pill', 'heart', 'star'] as const;

export const Confetti: React.FC<ConfettiProps> = ({ active }) => {
  const pieces = useMemo(() => {
    return Array.from({ length: 34 }, (_, i) => {
      const angle = (i / 34) * 360 + (i % 3) * 7;
      const spreadX = Math.cos((angle * Math.PI) / 180) * (90 + (i % 5) * 48);
      const peakY = -(110 + (i % 4) * 55);
      return {
        id: i,
        color: COLORS[i % COLORS.length],
        shape: SHAPES[i % SHAPES.length],
        size: 8 + (i % 4) * 3,
        left: 20 + ((i * 19) % 60),
        delay: (i % 6) * 0.06,
        duration: 2.3 + (i % 4) * 0.35,
        spreadX,
        peakY,
        rotate: (i % 2 === 0 ? 1 : -1) * (160 + (i % 5) * 45),
      };
    });
  }, []);

  if (!active) return null;

  return (
    <div
      className="fixed inset-0 pointer-events-none overflow-hidden z-50"
      aria-hidden="true"
    >
      {pieces.map((p) => (
        <motion.span
          key={p.id}
          className="absolute top-[28%] inline-flex items-center justify-center"
          style={{ left: `${p.left}%`, color: p.color }}
          initial={{ opacity: 0, x: 0, y: 0, scale: 0.4, rotate: 0 }}
          animate={{
            opacity: [0, 1, 1, 0],
            x: [0, p.spreadX * 0.65, p.spreadX],
            y: [0, p.peakY, p.peakY + 340],
            scale: [0.4, 1.1, 0.9],
            rotate: [0, p.rotate * 0.5, p.rotate],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          {p.shape === 'heart' ? (
            <span style={{ fontSize: p.size + 4 }}>♡</span>
          ) : p.shape === 'star' ? (
            <span style={{ fontSize: p.size + 4 }}>✦</span>
          ) : p.shape === 'pill' ? (
            <span
              className="block rounded-full border border-ink/15"
              style={{ width: p.size * 1.4, height: p.size * 0.65, backgroundColor: p.color }}
            />
          ) : (
            <span
              className="block rounded-full border border-ink/15"
              style={{ width: p.size, height: p.size, backgroundColor: p.color }}
            />
          )}
        </motion.span>
      ))}
    </div>
  );
};
