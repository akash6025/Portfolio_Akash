import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaGithub } from 'react-icons/fa';
import {
  FiArrowUpRight,
  FiX,
  FiCheckCircle,
  FiLayers,
} from 'react-icons/fi';
import TiltCard from './TiltCard';
import { projects, projectCategories } from '../data/projects';

function FlagshipVisual({ id }) {
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (id !== 'smart-canteen' && id !== 'insureverify-rag') return;
    const timer = setInterval(() => setTick((t) => (t + 1) % 4), 1500);
    return () => clearInterval(timer);
  }, [id]);

  if (id === 'smart-canteen') {
    const stages = ['Customer', 'Cashier POS', 'Kitchen KDS', 'Admin Engine'];
    return (
      <div className="rounded-2xl border border-border/80 bg-bg/70 p-4 space-y-2.5">
        <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-fg-soft pb-2 border-b border-border/60">
          <span>Socket.io Sync</span>
          <span className="text-coral inline-flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-coral animate-pulse" />
            ~24.8% ↓ Waste
          </span>
        </div>
        <div className="grid grid-cols-2 gap-2">
          {stages.map((stage, i) => (
            <div
              key={stage}
              className={`rounded-xl border px-3 py-2.5 font-mono text-[11px] transition-all duration-300 ${
                tick === i
                  ? 'border-coral/60 bg-coral/15 text-fg shadow-[0_0_20px_-8px_rgba(var(--accent-rgb),0.7)]'
                  : 'border-border/60 bg-card/50 text-fg-soft'
              }`}
            >
              <div className="text-[9px] text-coral mb-0.5">0{i + 1}</div>
              {stage}
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (id === 'insureverify-rag') {
    const steps = [
      'BM25 + BGE-small',
      'Pinecone Hybrid',
      'Score Gate Check',
      'Cited Verdict',
    ];
    return (
      <div className="rounded-2xl border border-border/80 bg-bg/70 p-4 space-y-2">
        <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-fg-soft pb-2 border-b border-border/60">
          <span>Guardrailed RAG</span>
          <span className="text-coral">17 pytest pass</span>
        </div>
        {steps.map((s, i) => (
          <div
            key={s}
            className={`flex items-center justify-between rounded-lg px-3 py-1.5 font-mono text-[11px] border transition-all duration-300 ${
              tick === i
                ? 'border-coral/60 bg-coral/15 text-fg'
                : 'border-transparent bg-card/40 text-fg-soft'
            }`}
          >
            <span>{s}</span>
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                tick === i ? 'bg-coral' : 'bg-border'
              }`}
            />
          </div>
        ))}
      </div>
    );
  }

  if (id === 'nyc-taxi') {
    return (
      <div className="rounded-2xl border border-border/80 bg-bg/70 p-4">
        <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-fg-soft pb-2 mb-3 border-b border-border/60">
          <span>Feb 13 Storm Anomaly</span>
          <span className="text-coral">-33.66% drop</span>
        </div>
        <svg viewBox="0 0 260 88" className="w-full h-24 overflow-visible">
          <defs>
            <linearGradient id="taxiGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="rgb(var(--accent))" stopOpacity="0.4" />
              <stop offset="100%" stopColor="rgb(var(--accent))" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M 0 30 L 40 24 L 80 28 L 120 22 L 155 72 L 195 34 L 235 26 L 260 24 L 260 88 L 0 88 Z"
            fill="url(#taxiGrad)"
          />
          <motion.path
            d="M 0 30 L 40 24 L 80 28 L 120 22 L 155 72 L 195 34 L 235 26 L 260 24"
            fill="none"
            stroke="rgb(var(--accent))"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: 'easeInOut' }}
          />
          <circle cx="155" cy="72" r="5" fill="rgb(var(--accent))" />
          <circle
            cx="155"
            cy="72"
            r="11"
            fill="none"
            stroke="rgb(var(--accent))"
            strokeWidth="1.2"
            opacity="0.55"
            className="animate-ping"
            style={{ transformOrigin: '155px 72px' }}
          />
        </svg>
        <div className="mt-1 flex justify-between font-mono text-[10px] text-fg-soft">
          <span>12.86M trips</span>
          <span className="text-coral">90.1% Manhattan</span>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-border/80 bg-bg/70 p-4">
      <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-fg-soft pb-2 mb-3 border-b border-border/60">
        <span>Spring Boot 3 + APK</span>
        <span className="text-coral">54 REST APIs</span>
      </div>
      <div className="grid grid-cols-3 gap-2 text-center font-mono">
        {[
          { v: '54', l: 'APIs' },
          { v: '11', l: 'Screens' },
          { v: 'STOMP', l: 'Live WS' },
        ].map((item) => (
          <div
            key={item.l}
            className="rounded-xl border border-border/70 bg-card/60 py-3 px-2"
          >
            <div className="text-base font-bold text-coral">{item.v}</div>
            <div className="text-[9px] text-fg-soft mt-0.5">{item.l}</div>
          </div>
        ))}
      </div>
      <div className="mt-3 h-1.5 rounded-full bg-border overflow-hidden">
        <motion.div
          initial={{ x: '-100%' }}
          animate={{ x: '200%' }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'linear' }}
          className="h-full w-1/3 rounded-full bg-coral"
        />
      </div>
    </div>
  );
}

function ProjectCard({ project, onOpen }) {
  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.3 }}
      onMouseMove={handleMouseMove}
      onClick={() => onOpen(project)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onOpen(project);
        }
      }}
      className="glass-panel gradient-border spotlight-card group cursor-pointer p-6 flex flex-col justify-between hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-coral/40"
    >
      <div className="relative z-10">
        <div className="flex items-center justify-between gap-2 mb-4">
          <span className="font-mono text-[11px] uppercase tracking-wider text-fg-soft">
            {project.categoryLabel}
          </span>
          <span className="rounded-lg border border-coral/35 bg-coral/12 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-coral">
            {project.metricBadge}
          </span>
        </div>

        <h3 className="font-display text-lg sm:text-xl font-bold text-fg group-hover:text-coral transition-colors leading-snug">
          {project.title}
        </h3>
        <p className="mt-1 font-mono text-xs text-fg-soft">{project.subtitle}</p>
        <p className="mt-3 text-sm text-fg-muted leading-relaxed">
          {project.summary}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.tech.slice(0, 5).map((item) => (
            <span key={item} className="pill-tag">
              {item}
            </span>
          ))}
          {project.tech.length > 5 && (
            <span className="pill-tag">+{project.tech.length - 5}</span>
          )}
        </div>
      </div>

      <div className="relative z-10 mt-6 pt-4 border-t border-border/70 flex items-center justify-between">
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-fg-muted hover:text-coral transition-colors"
        >
          <FaGithub size={14} />
          GitHub
        </a>
        <span className="inline-flex items-center gap-1 text-xs font-semibold text-fg group-hover:text-coral transition-colors">
          Details
          <FiArrowUpRight size={14} />
        </span>
      </div>
    </motion.article>
  );
}

function ProjectModal({ project, onClose }) {
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-[70] flex items-center justify-center bg-black/70 backdrop-blur-md p-4 sm:p-6"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 12 }}
        transition={{ duration: 0.24 }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-3xl border border-border bg-card/95 backdrop-blur-xl p-6 sm:p-8 shadow-2xl"
      >
        <div className="flex items-start justify-between gap-4 mb-5">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="font-mono text-[11px] uppercase tracking-wider text-fg-soft">
                {project.categoryLabel}
              </span>
              <span className="rounded-md bg-coral/15 px-2 py-0.5 font-mono text-[10px] font-semibold text-coral">
                {project.metricBadge}
              </span>
            </div>
            <h3 className="font-display text-2xl font-bold text-fg leading-tight">
              {project.title}
            </h3>
            <p className="mt-1 font-mono text-xs text-fg-soft">
              {project.subtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl border border-border bg-subtle text-fg-muted hover:text-fg hover:border-coral/40 transition-colors"
            aria-label="Close modal"
          >
            <FiX size={16} />
          </button>
        </div>

        <p className="text-sm sm:text-[15px] text-fg-muted leading-relaxed">
          {project.summary}
        </p>

        <div className="mt-6 space-y-3">
          <h4 className="font-mono text-[11px] uppercase tracking-wider text-fg-soft flex items-center gap-2">
            <FiLayers size={13} className="text-coral" />
            Key Engineering Highlights
          </h4>
          <ul className="space-y-2.5">
            {project.bullets.map((bullet, i) => (
              <li
                key={i}
                className="flex items-start gap-2.5 text-sm text-fg-muted leading-relaxed"
              >
                <FiCheckCircle
                  size={15}
                  className="text-coral mt-0.5 flex-shrink-0"
                />
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6 pt-5 border-t border-border">
          <h4 className="font-mono text-[11px] uppercase tracking-wider text-fg-soft mb-2.5">
            Tech Stack
          </h4>
          <div className="flex flex-wrap gap-1.5">
            {project.tech.map((t) => (
              <span key={t} className="pill-tag">
                {t}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-7 flex flex-wrap gap-3">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-coral"
          >
            <FaGithub size={15} />
            View Repository
            <FiArrowUpRight size={14} />
          </a>
          {project.secondaryGithub && (
            <a
              href={project.secondaryGithub}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              <FaGithub size={15} />
              Web Repo
            </a>
          )}
          <button
            type="button"
            onClick={onClose}
            className="btn-secondary ml-auto"
          >
            Close
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [activeProject, setActiveProject] = useState(null);

  const flagship = projects.filter((p) =>
    ['smart-canteen', 'insureverify-rag', 'nyc-taxi', 'barpos'].includes(p.id)
  );

  const filtered =
    selectedCategory === 'all'
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  const getCount = (id) =>
    id === 'all'
      ? projects.length
      : projects.filter((p) => p.category === id).length;

  return (
    <section id="projects" className="py-20 sm:py-28">
      <div className="page-wrap space-y-20">
        {/* Flagship Dynamic Showcase */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5 }}
            className="mb-10"
          >
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-coral font-semibold mb-2">
              Flagship Showcase
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-fg">
              Systems with <span className="gradient-text">live motion</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {flagship.map((project, idx) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
              >
                <TiltCard maxTilt={4}>
                  <div
                    onClick={() => setActiveProject(project)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setActiveProject(project);
                      }
                    }}
                    className="glass-panel gradient-border spotlight-card shadow-glass-light dark:shadow-glass-dark p-6 sm:p-7 h-full flex flex-col justify-between gap-6 cursor-pointer group"
                  >
                    <div className="relative z-10 space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[11px] uppercase tracking-wider text-fg-soft">
                          {project.categoryLabel}
                        </span>
                        <span className="rounded-lg bg-coral/15 border border-coral/35 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-coral">
                          {project.metricBadge}
                        </span>
                      </div>
                      <h3 className="font-display text-2xl font-bold text-fg group-hover:text-coral transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-sm text-fg-muted leading-relaxed">
                        {project.summary}
                      </p>
                    </div>

                    <div className="relative z-10">
                      <FlagshipVisual id={project.id} />
                    </div>

                    <div className="relative z-10 flex items-center justify-between pt-3 border-t border-border/70">
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-fg-muted hover:text-coral transition-colors"
                      >
                        <FaGithub size={14} />
                        Source Code
                      </a>
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-coral">
                        Open case study
                        <FiArrowUpRight size={14} />
                      </span>
                    </div>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Full Filterable Archive (All 12 Projects) */}
        <div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-coral font-semibold mb-2">
                Full Archive
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-fg">
                All 12 projects
              </h2>
            </div>

            <div className="inline-flex flex-wrap items-center gap-1 rounded-2xl border border-border bg-card/80 backdrop-blur p-1.5">
              {projectCategories.map((cat) => {
                const isSelected = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`relative px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors ${
                      isSelected
                        ? 'text-coral-contrast'
                        : 'text-fg-muted hover:text-fg'
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="project-filter-pill"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-xl bg-coral"
                      />
                    )}
                    <span className="relative z-10 flex items-center gap-1.5">
                      {cat.label}
                      <span className="font-mono text-[10px] opacity-80">
                        {getCount(cat.id)}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <AnimatePresence mode="popLayout">
              {filtered.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  onOpen={setActiveProject}
                />
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>

      <AnimatePresence>
        {activeProject && (
          <ProjectModal
            project={activeProject}
            onClose={() => setActiveProject(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
