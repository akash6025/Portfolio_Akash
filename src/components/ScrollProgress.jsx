import { motion, useScroll, useSpring } from 'framer-motion';

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{
        scaleX,
        background:
          'linear-gradient(90deg, rgb(var(--accent-1)), rgb(var(--accent-2)))',
      }}
      className="fixed top-0 left-0 right-0 h-[2px] origin-left z-[60] pointer-events-none shadow-[0_0_12px_rgba(34,211,238,0.6)]"
      aria-hidden="true"
    />
  );
}
