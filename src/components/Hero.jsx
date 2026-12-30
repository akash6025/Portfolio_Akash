import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa';
import { FiArrowDownRight, FiDownload } from 'react-icons/fi';
import Scene3D from './Scene3D';
import RotatingText3D from './RotatingText3D';
import { personalInfo } from '../data/projects';

function useLiveClock() {
  const [time, setTime] = useState('');
  useEffect(() => {
    const update = () => {
      try {
        setTime(
          new Intl.DateTimeFormat('en-IN', {
            timeZone: 'Asia/Kolkata',
            hour: '2-digit',
            minute: '2-digit',
            hour12: false,
          }).format(new Date())
        );
      } catch {
        setTime(new Date().toTimeString().slice(0, 5));
      }
    };
    update();
    const id = setInterval(update, 15000);
    return () => clearInterval(id);
  }, []);
  return time;
}

const modes = [
  { id: 'stack', label: 'System Stack' },
  { id: 'vector', label: 'Vector Space' },
];

export default function Hero() {
  const ref = useRef(null);
  const clock = useLiveClock();
  const [mode, setMode] = useState('stack');
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });
  const titleY = useTransform(scrollYProgress, [0, 1], [0, 72]);
  const titleOpacity = useTransform(scrollYProgress, [0, 0.88], [1, 0.16]);

  return (
    <section
      id="top"
      ref={ref}
      className="relative min-h-screen flex flex-col justify-between pt-24 pb-10 border-b border-hairline"
    >
      <motion.div
        style={{ y: titleY, opacity: titleOpacity }}
        className="editorial-wrap flex-1 flex items-center py-8"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center w-full">
          {/* Left Editorial Typography */}
          <div className="lg:col-span-7 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-ash mb-7"
            >
              <RotatingText3D />
              <span className="inline-flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-signal-2 animate-pulse" />
                2027 · CGPA 8.1
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-[clamp(2.8rem,6.8vw,5.8rem)] font-medium tracking-[-0.035em] leading-[1.0] text-chalk"
            >
              {personalInfo.name}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.12 }}
              className="mt-4 font-mono text-xs sm:text-sm uppercase tracking-[0.16em] duotone-text font-semibold"
            >
              {personalInfo.roleLine}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.18 }}
              className="mt-4 text-lg sm:text-2xl text-ash leading-snug max-w-2xl"
            >
              {personalInfo.headlineLine}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.24 }}
              className="mt-9 flex flex-wrap items-center gap-3"
            >
              <a href="#work" className="btn-chalk">
                View Projects
                <FiArrowDownRight size={14} />
              </a>
              <a href={personalInfo.resumeUrl} download className="btn-hairline">
                <FiDownload size={13} />
                Download Resume
              </a>
              <a href="#contact" className="btn-hairline">
                Contact Me
              </a>
            </motion.div>
          </div>

          {/* Right Live Interactive 3D Sculpture */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 relative h-[320px] sm:h-[420px] lg:h-[480px] flex flex-col"
          >
            <div className="flex-1 relative">
              <Scene3D mode={mode} />
            </div>

            {/* Interactive 3D Morph Controls */}
            <div className="flex items-center justify-center gap-1.5 mt-2">
              {modes.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setMode(m.id)}
                  className={`rounded-full px-3.5 py-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.14em] border transition-all ${
                    mode === m.id
                      ? 'border-signal bg-signal/20 text-chalk shadow-[0_0_16px_rgba(139,92,246,0.35)]'
                      : 'border-hairline-strong text-ash hover:text-chalk hover:border-signal-2/70'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Minimal Bottom Telemetry Bar */}
      <div className="editorial-wrap w-full pt-6 border-t border-hairline flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.16em] text-dim">
        <div className="flex items-center gap-4">
          <span className="text-ash">{personalInfo.location}</span>
          <span>GMT+5:30 · {clock || '--:--'}</span>
        </div>

        <div className="flex items-center gap-5">
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-chalk transition-colors"
          >
            <FaGithub size={13} />
            GitHub
          </a>
          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-chalk transition-colors"
          >
            <FaLinkedinIn size={13} />
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}
