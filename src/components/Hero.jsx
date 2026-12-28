import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
} from 'framer-motion';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa';
import { FiArrowDown, FiArrowRight, FiDownload, FiMail } from 'react-icons/fi';
import TiltCard from './TiltCard';
import { heroStats, personalInfo } from '../data/projects';

const liveSnapshots = [
  {
    id: 'rag',
    tab: 'RAG',
    title: 'InsureVerify RAG',
    subtitle: 'Hybrid BM25 + Pinecone Verifier',
    metric: '17 pytest',
    badge: 'LIVE ENGINE',
    bars: [74, 88, 92, 68, 95],
    lines: [
      { k: 'encoder', v: 'clause-aware BM25 + BGE-small' },
      { k: 'guardrail', v: 'score gate + regex citation' },
      { k: 'verdict', v: 'Covered / Excluded / Conditional' },
    ],
  },
  {
    id: 'taxi',
    tab: 'DATA',
    title: 'NYC Taxi Anomaly RCA',
    subtitle: '12.86M Trips · LightGBM Forecaster',
    metric: '5.54% MAPE',
    badge: 'ANOMALY HIT',
    bars: [78, 84, 80, 28, 76],
    lines: [
      { k: 'baseline', v: '10.51% → 5.54% MAPE' },
      { k: 'event', v: 'Feb 13 storm (-33.66% trips)' },
      { k: 'root_cause', v: '90.1% attributed to Manhattan' },
    ],
  },
  {
    id: 'canteen',
    tab: 'SWE',
    title: 'Smart Canteen System',
    subtitle: '4 Role Portals · Socket.io + Gemini',
    metric: '-24.8% waste',
    badge: 'REAL-TIME',
    bars: [58, 72, 85, 91, 96],
    lines: [
      { k: 'sync', v: 'Socket.io sub-second lifecycle' },
      { k: 'payments', v: 'Razorpay UPI/QR + PDF GST' },
      { k: 'forecast', v: 'BoM decomposition + Gemini' },
    ],
  },
];

function LiveShowcasePanel() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setActive((prev) => (prev + 1) % liveSnapshots.length);
    }, 3800);
    return () => clearInterval(id);
  }, []);

  const current = liveSnapshots[active];

  return (
    <TiltCard maxTilt={5}>
      <div className="glass-panel gradient-border spotlight-card shadow-glass-light dark:shadow-glass-dark p-6 sm:p-7 h-full flex flex-col justify-between overflow-hidden">
        {/* Top bar */}
        <div className="relative z-10 flex items-center justify-between gap-2 pb-4 border-b border-border/80">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-coral/90" />
            <span className="h-2.5 w-2.5 rounded-full bg-coral-2/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-fg-soft/40" />
          </div>

          <div className="inline-flex items-center gap-1 rounded-lg border border-border bg-subtle/70 p-0.5">
            {liveSnapshots.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setActive(idx)}
                className={`px-2 py-0.5 rounded-md font-mono text-[10px] font-semibold transition-colors ${
                  idx === active
                    ? 'bg-coral text-coral-contrast'
                    : 'text-fg-soft hover:text-fg'
                }`}
              >
                {s.tab}
              </button>
            ))}
          </div>
        </div>

        {/* Animated Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.28 }}
            className="relative z-10 py-5 space-y-5 flex-1 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.16em] uppercase text-coral">
                  <span className="h-1.5 w-1.5 rounded-full bg-coral animate-pulse" />
                  {current.badge}
                </span>
                <span className="rounded-md bg-coral/15 px-2 py-0.5 font-mono text-[10px] font-semibold text-coral">
                  {current.metric}
                </span>
              </div>

              <h3 className="font-display text-xl font-bold text-fg">
                {current.title}
              </h3>
              <p className="font-mono text-[11px] text-fg-soft mt-0.5">
                {current.subtitle}
              </p>
            </div>

            {/* Animated Signal Bars */}
            <div className="flex items-end gap-2 h-24 rounded-xl border border-border/70 bg-bg/55 p-3">
              {current.bars.map((val, idx) => (
                <motion.div
                  key={`${current.id}-bar-${idx}`}
                  initial={{ height: '10%' }}
                  animate={{ height: `${val}%` }}
                  transition={{
                    duration: 0.55,
                    delay: idx * 0.06,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="flex-1 rounded-md"
                  style={{
                    background:
                      idx === 3 && current.id === 'taxi'
                        ? 'rgb(var(--accent))'
                        : idx === current.bars.length - 1
                        ? 'linear-gradient(180deg, rgb(var(--accent)), rgb(var(--accent-2)))'
                        : 'rgba(var(--accent-rgb), 0.35)',
                  }}
                />
              ))}
            </div>

            {/* Telemetry Lines */}
            <div className="space-y-2 font-mono text-[11px]">
              {current.lines.map((line) => (
                <div
                  key={line.k}
                  className="flex items-center justify-between gap-3 rounded-lg bg-subtle/50 px-3 py-1.5 border border-border/60"
                >
                  <span className="text-fg-soft">{line.k}</span>
                  <span className="text-fg truncate">{line.v}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Bottom Progress Dots */}
        <div className="relative z-10 flex items-center justify-between pt-3 border-t border-border/80 font-mono text-[10px] text-fg-soft">
          <span>interactive · tilt & switch</span>
          <span>0{active + 1} / 0{liveSnapshots.length}</span>
        </div>
      </div>
    </TiltCard>
  );
}

export default function Hero() {
  const sectionRef = useRef(null);
  const [roleIdx, setRoleIdx] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.15]);

  useEffect(() => {
    const id = setInterval(() => {
      setRoleIdx((prev) => (prev + 1) % personalInfo.roles.length);
    }, 2400);
    return () => clearInterval(id);
  }, []);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-screen flex flex-col justify-between pt-28 pb-10 sm:pt-32"
    >
      <motion.div
        style={{ y: heroY, opacity: heroOpacity }}
        className="page-wrap flex-1 flex items-center"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center w-full">
          {/* Left Expressive Column */}
          <div className="lg:col-span-7 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-2.5 rounded-full border border-border bg-card/75 backdrop-blur px-4 py-1.5"
            >
              <span className="h-2 w-2 rounded-full bg-coral animate-pulse shadow-[0_0_10px_rgb(var(--accent))]" />
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-muted">
                B.Tech CSE (Data Science) · 2027 · CGPA 8.1
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-4xl sm:text-6xl lg:text-[4.2rem] font-bold tracking-tight text-fg leading-[1.02]"
            >
              Akash Jadhav builds{' '}
              <span className="gradient-text">
                intelligent systems
              </span>{' '}
              at scale.
            </motion.h1>

            {/* Animated Role Switcher */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.16 }}
              className="h-8 flex items-center gap-2.5 font-mono text-sm sm:text-base"
            >
              <span className="text-coral font-semibold">//</span>
              <AnimatePresence mode="wait">
                <motion.span
                  key={personalInfo.roles[roleIdx]}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                  className="text-fg font-medium"
                >
                  {personalInfo.roles[roleIdx]}
                </motion.span>
              </AnimatePresence>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24 }}
              className="max-w-xl text-[15px] sm:text-base text-fg-muted leading-relaxed"
            >
              {personalInfo.summary}
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.32 }}
              className="pt-2 flex flex-wrap items-center gap-3"
            >
              <a href="#projects" className="btn-coral">
                Explore Work
                <FiArrowRight size={15} />
              </a>
              <a
                href={personalInfo.resumeUrl}
                download
                className="btn-secondary"
              >
                <FiDownload size={15} />
                Download CV
              </a>
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary !px-3.5"
                aria-label="GitHub"
              >
                <FaGithub size={16} />
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary !px-3.5"
                aria-label="LinkedIn"
              >
                <FaLinkedinIn size={16} />
              </a>
              <a
                href="#contact"
                className="btn-secondary !px-3.5"
                aria-label="Email"
              >
                <FiMail size={16} />
              </a>
            </motion.div>
          </div>

          {/* Right 3D Tilt Live Showcase */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <LiveShowcasePanel />
          </motion.div>
        </div>
      </motion.div>

      {/* Bottom Floating Metrics Strip */}
      <div className="page-wrap w-full mt-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {heroStats.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.38 + idx * 0.06 }}
              className="glass-panel gradient-border px-5 py-4"
            >
              <div className="font-display text-2xl sm:text-3xl font-bold text-fg tabular-nums">
                {stat.value}
              </div>
              <div className="text-xs font-semibold text-fg mt-0.5">
                {stat.label}
              </div>
              <div className="font-mono text-[10px] text-fg-soft mt-0.5">
                {stat.sub}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-6 flex justify-center">
          <a
            href="#projects"
            className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-fg-soft hover:text-coral transition-colors"
          >
            Scroll to explore
            <motion.span
              animate={{ y: [0, 4, 0] }}
              transition={{ repeat: Infinity, duration: 1.6 }}
            >
              <FiArrowDown size={13} />
            </motion.span>
          </a>
        </div>
      </div>
    </section>
  );
}
