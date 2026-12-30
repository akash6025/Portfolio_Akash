import { useEffect, useState } from 'react';
import { motion, useScroll, useMotionValueEvent } from 'framer-motion';

const sections = [
  { id: 'top', label: 'TOP' },
  { id: 'about', label: '01' },
  { id: 'work', label: '02' },
  { id: 'stack', label: '03' },
  { id: 'credentials', label: '04' },
  { id: 'resume', label: '05' },
  { id: 'contact', label: '06' },
];

export default function ScrollRail() {
  const { scrollYProgress } = useScroll();
  const [pct, setPct] = useState(0);
  const [activeId, setActiveId] = useState('top');

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    setPct(Math.round(latest * 100));
  });

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY + window.innerHeight * 0.35;
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i].id);
        if (el && el.offsetTop <= y) {
          setActiveId(sections[i].id);
          break;
        }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <aside
      className="fixed right-4 xl:right-6 top-1/2 -translate-y-1/2 z-40 hidden lg:flex flex-col items-center gap-3"
      aria-label="Section scroll progress"
    >
      <div className="flex flex-col items-center gap-2.5 rounded-full border border-hairline bg-surface/65 backdrop-blur-md py-3 px-2">
        {sections.map((s) => {
          const isActive = activeId === s.id;
          return (
            <a
              key={s.id}
              href={`#${s.id}`}
              title={`Jump to ${s.label}`}
              className="group relative flex items-center justify-center p-1"
            >
              <span
                className={`block rounded-full transition-all duration-300 ${
                  isActive
                    ? 'h-2.5 w-2.5 bg-signal-2 shadow-[0_0_10px_rgba(34,211,238,0.9)]'
                    : 'h-1.5 w-1.5 bg-dim group-hover:bg-chalk'
                }`}
              />
              <span className="pointer-events-none absolute right-6 rounded-md border border-hairline bg-void/95 px-2 py-0.5 font-mono text-[9px] text-chalk opacity-0 translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all whitespace-nowrap">
                {s.label}
              </span>
            </a>
          );
        })}

        <div className="h-px w-4 bg-hairline my-0.5" />

        <motion.span className="font-mono text-[9px] text-ash tabular-nums">
          {String(pct).padStart(2, '0')}
        </motion.span>
      </div>
    </aside>
  );
}
