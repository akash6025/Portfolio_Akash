import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

function ScrollWord({ word, progress, range }) {
  const opacity = useTransform(progress, range, [0.2, 1]);
  return (
    <span className="relative inline-block mr-[0.26em]">
      <motion.span style={{ opacity }} className="text-chalk">
        {word}
      </motion.span>
    </span>
  );
}

export default function ScrollLitText({ text, className = '' }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 85%', 'end 45%'],
  });

  const words = text.split(' ');

  return (
    <p ref={ref} className={`leading-[1.22] ${className}`}>
      {words.map((word, idx) => {
        const start = idx / words.length;
        const end = Math.min(1, start + 1.4 / words.length);
        return (
          <ScrollWord
            key={`${word}-${idx}`}
            word={word}
            progress={scrollYProgress}
            range={[start, end]}
          />
        );
      })}
    </p>
  );
}
