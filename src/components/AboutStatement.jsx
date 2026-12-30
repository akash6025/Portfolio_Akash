import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import ScrollLitText from './ScrollLitText';
import { personalInfo } from '../data/projects';

const leftTiles = [
  { value: '12.86M', label: 'NYC Taxi Trips', shaded: true },
  { value: '737K+', label: 'Agmarknet Rows', shaded: false },
  { value: '26', label: 'Prisma Models', shaded: true },
  { value: '8.1', label: 'B.Tech CGPA', shaded: false },
];

const rightTiles = [
  { value: '619K+', label: 'CFPB Records', shaded: false },
  { value: '54', label: 'REST APIs', shaded: true },
  { value: '24.8%', label: 'Spoilage Cut', shaded: false },
  { value: '6', label: 'Featured Builds', shaded: true },
];

export default function AboutStatement() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const colOneY = useTransform(scrollYProgress, [0, 1], [28, -28]);
  const colTwoY = useTransform(scrollYProgress, [0, 1], [-22, 34]);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="py-24 sm:py-36 border-b border-hairline"
    >
      <div className="editorial-wrap">
        <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.2em] text-dim mb-14">
          <span>[01] About</span>
          <span>Proof over claims</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-center">
          {/* Two-Column Parallax Checkerboard Grid (Evan Fasquelle + Valentin Cheval) */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-3">
            <motion.div style={{ y: colOneY }} className="space-y-3">
              {leftTiles.map((tile) => (
                <div
                  key={tile.label}
                  className={`group rounded-2xl border border-hairline p-5 sm:p-6 flex flex-col justify-between min-h-[116px] transition-colors duration-300 ${
                    tile.shaded
                      ? 'bg-tile/90 hover:border-signal/60'
                      : 'bg-void/90 hover:border-signal-2/60'
                  }`}
                >
                  <span className="font-display text-2xl sm:text-3xl font-medium text-chalk group-hover:duotone-text transition-colors tabular-nums">
                    {tile.value}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-dim group-hover:text-ash transition-colors mt-3">
                    {tile.label}
                  </span>
                </div>
              ))}
            </motion.div>

            <motion.div style={{ y: colTwoY }} className="space-y-3 pt-8">
              {rightTiles.map((tile) => (
                <div
                  key={tile.label}
                  className={`group rounded-2xl border border-hairline p-5 sm:p-6 flex flex-col justify-between min-h-[116px] transition-colors duration-300 ${
                    tile.shaded
                      ? 'bg-tile/90 hover:border-signal/60'
                      : 'bg-void/90 hover:border-signal-2/60'
                  }`}
                >
                  <span className="font-display text-2xl sm:text-3xl font-medium text-chalk group-hover:duotone-text transition-colors tabular-nums">
                    {tile.value}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-dim group-hover:text-ash transition-colors mt-3">
                    {tile.label}
                  </span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right Scroll-Lit About (exact copy with scroll illumination) */}
          <div className="lg:col-span-7 space-y-6">
            <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-[-0.025em] text-chalk">
              About
            </h2>
            <ScrollLitText
              text={personalInfo.aboutText}
              className="font-display text-xl sm:text-3xl lg:text-[2rem] font-normal tracking-[-0.02em]"
            />

            <div className="pt-5 border-t border-hairline flex flex-wrap gap-x-8 gap-y-2 font-mono text-[11px] uppercase tracking-[0.16em] text-ash">
              <span>Data Science</span>
              <span>AI / ML Engineering</span>
              <span>Full-Stack Development</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
