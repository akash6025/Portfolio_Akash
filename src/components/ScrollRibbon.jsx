import { useRef } from 'react';
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'framer-motion';

function wrap(min, max, v) {
  const range = max - min;
  return ((((v - min) % range) + range) % range) + min;
}

export default function ScrollRibbon({ items = [], baseVelocity = -1.8 }) {
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 400,
  });
  const velocityFactor = useTransform(smoothVelocity, [0, 1200], [0, 4.5], {
    clamp: false,
  });
  const directionFactor = useRef(1);

  useAnimationFrame((_, delta) => {
    let moveBy = directionFactor.current * baseVelocity * (delta / 1000);
    if (velocityFactor.get() < 0) directionFactor.current = -1;
    else if (velocityFactor.get() > 0) directionFactor.current = 1;

    moveBy += directionFactor.current * moveBy * Math.min(Math.abs(velocityFactor.get()), 4);
    baseX.set(baseX.get() + moveBy);
  });

  const x = useTransform(baseX, (v) => `${wrap(-50, 0, v)}%`);
  const doubled = [...items, ...items, ...items, ...items];

  return (
    <div
      className="relative w-full overflow-hidden border-y border-border/70 bg-card/45 backdrop-blur-md py-4 select-none"
      aria-hidden="true"
    >
      <motion.div style={{ x }} className="flex w-max items-center gap-10">
        {doubled.map((item, i) => (
          <div key={`${item}-${i}`} className="flex items-center gap-10">
            <span className="font-mono text-xs sm:text-[13px] font-medium uppercase tracking-[0.22em] text-fg-muted whitespace-nowrap">
              {item}
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-coral shadow-[0_0_10px_rgb(var(--accent))]" />
          </div>
        ))}
      </motion.div>
    </div>
  );
}
