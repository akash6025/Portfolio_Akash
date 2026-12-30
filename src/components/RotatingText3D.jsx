import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const phrases = [
  'Software Engineering',
  'AI & LLM Systems',
  'Data Science & ML',
  'MLOps & Analytics',
];

export default function RotatingText3D() {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIdx((prev) => (prev + 1) % phrases.length);
    }, 2400);
    return () => clearInterval(id);
  }, []);

  return (
    <span
      className="inline-flex items-center align-middle"
      style={{ perspective: 700 }}
    >
      <AnimatePresence mode="wait">
        <motion.span
          key={phrases[idx]}
          initial={{ rotateX: -85, opacity: 0, y: 10 }}
          animate={{ rotateX: 0, opacity: 1, y: 0 }}
          exit={{ rotateX: 85, opacity: 0, y: -10 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformOrigin: 'center center' }}
          className="inline-block rounded-lg border border-signal/40 bg-signal/10 px-3 py-1 font-mono text-xs sm:text-[13px] font-semibold uppercase tracking-[0.14em] duotone-text whitespace-nowrap"
        >
          {phrases[idx]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
