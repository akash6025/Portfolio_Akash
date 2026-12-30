import { useState, useEffect } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
} from 'framer-motion';
import { FaGithub } from 'react-icons/fa';
import { FiArrowUpRight, FiX, FiCheck } from 'react-icons/fi';
import DrawerVisual from './DrawerVisual';
import MaskedReveal from './MaskedReveal';
import { projects, moreProjects, projectCategories } from '../data/projects';

function CursorPreview({ project, x, y }) {
  const accentGrad =
    project?.category === 'ai'
      ? 'linear-gradient(120deg, rgb(var(--accent-1)), rgb(var(--accent-2)))'
      : project?.category === 'analytics'
      ? 'linear-gradient(120deg, rgb(var(--accent-2)), rgb(var(--accent-1)))'
      : 'linear-gradient(120deg, rgb(var(--accent-1)), rgba(var(--accent-2-rgb), 0.7))';

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key={project.id}
          initial={{ opacity: 0, scale: 0.9, rotate: -1.5 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          exit={{ opacity: 0, scale: 0.92, rotate: 1 }}
          transition={{ duration: 0.2 }}
          style={{ x, y }}
          className="fixed top-0 left-0 z-40 hidden lg:block w-[336px] pointer-events-none rounded-2xl border border-hairline-strong bg-surface/95 backdrop-blur-xl overflow-hidden shadow-[0_24px_60px_-12px_rgba(0,0,0,0.85)]"
        >
          {/* Vibrant Duotone Gradient Header */}
          <div
            className="h-24 p-4 flex flex-col justify-between relative"
            style={{ background: accentGrad }}
          >
            <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-void/80 font-semibold">
              <span>{project.categoryLabel}</span>
              <span>{project.metricBadge}</span>
            </div>
            <div className="font-display text-base font-bold text-void leading-tight line-clamp-1">
              {project.title}
            </div>
          </div>

          <div className="p-5">
            <p className="text-xs text-ash leading-relaxed line-clamp-3">
              {project.summary}
            </p>

            <div className="mt-4 pt-3 border-t border-hairline flex flex-wrap gap-1.5">
              {project.tech.slice(0, 4).map((t) => (
                <span
                  key={t}
                  className="font-mono text-[10px] text-chalk bg-tile px-2 py-0.5 rounded border border-hairline"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function CaseStudyDrawer({ project, onClose }) {
  const [tab, setTab] = useState('visual');
  const tabs = [
    { id: 'visual', label: 'Architecture' },
    { id: 'highlights', label: 'Highlights' },
    { id: 'stack', label: 'Stack' },
  ];

  useEffect(() => {
    setTab('visual');
  }, [project.id]);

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
      transition={{ duration: 0.25 }}
      onClick={onClose}
      className="fixed inset-0 z-[70] flex justify-end bg-black/75 backdrop-blur-sm"
    >
      <motion.aside
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-2xl h-full overflow-y-auto bg-void border-l border-hairline p-6 sm:p-10 flex flex-col justify-between"
      >
        <div>
          {/* Top Bar */}
          <div className="flex items-center justify-between pb-6 border-b border-hairline">
            <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em]">
              <span className="text-ash">{project.categoryLabel}</span>
              <span className="text-dim">/</span>
              <span className="duotone-text font-semibold">{project.metricBadge}</span>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-hairline text-ash hover:text-chalk hover:border-chalk transition-colors"
              aria-label="Close case study"
            >
              <FiX size={16} />
            </button>
          </div>

          {/* Title & Summary */}
          <div className="py-7 space-y-2.5">
            <h3 className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-chalk leading-[1.08]">
              {project.title}
            </h3>
            <p className="font-mono text-xs text-dim uppercase tracking-[0.12em]">
              {project.subtitle}
            </p>
            <p className="pt-2 text-sm sm:text-base text-ash leading-relaxed">
              {project.summary}
            </p>
          </div>

          {/* Sliding Horizontal Tabs (Isabel Moranta inspired) */}
          <div className="flex items-center gap-1 border-b border-hairline mb-6">
            {tabs.map((t) => {
              const active = tab === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTab(t.id)}
                  className={`relative px-4 py-3 font-mono text-[11px] uppercase tracking-[0.16em] transition-colors ${
                    active ? 'text-chalk' : 'text-dim hover:text-ash'
                  }`}
                >
                  {t.label}
                  {active && (
                    <motion.span
                      layoutId="drawer-tab-underline"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute left-0 right-0 bottom-0 h-[2px]"
                      style={{
                        background:
                          'linear-gradient(90deg, rgb(var(--accent-1)), rgb(var(--accent-2)))',
                      }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Animated Tab Content */}
          <AnimatePresence mode="wait">
            {tab === 'visual' && (
              <motion.div
                key="visual"
                initial={{ opacity: 0, x: 14 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -14 }}
                transition={{ duration: 0.22 }}
                className="pb-6"
              >
                <DrawerVisual projectId={project.id} />
              </motion.div>
            )}

            {tab === 'highlights' && (
              <motion.ul
                key="highlights"
                initial={{ opacity: 0, x: 14 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -14 }}
                transition={{ duration: 0.22 }}
                className="space-y-4 pb-6"
              >
                {project.bullets.map((bullet, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 text-sm sm:text-[15px] text-chalk/90 leading-relaxed"
                  >
                    <FiCheck
                      size={15}
                      className="text-signal mt-1 flex-shrink-0"
                    />
                    <span>{bullet}</span>
                  </li>
                ))}
              </motion.ul>
            )}

            {tab === 'stack' && (
              <motion.div
                key="stack"
                initial={{ opacity: 0, x: 14 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -14 }}
                transition={{ duration: 0.22 }}
                className="flex flex-wrap gap-2.5 pb-6"
              >
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="font-mono text-xs text-chalk border border-hairline bg-surface px-3.5 py-2 rounded-full hover:border-signal transition-colors"
                  >
                    {t}
                  </span>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Sticky Footer Actions */}
        <div className="pt-6 border-t border-hairline flex flex-wrap gap-3">
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-chalk"
            >
              Live Demo
              <FiArrowUpRight size={14} />
            </a>
          )}
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className={project.demo ? 'btn-hairline' : 'btn-chalk'}
          >
            <FaGithub size={14} />
            GitHub
            <FiArrowUpRight size={14} />
          </a>
        </div>
      </motion.aside>
    </motion.div>
  );
}

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [hovered, setHovered] = useState(null);
  const [activeProject, setActiveProject] = useState(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 280, damping: 28, mass: 0.4 });
  const smoothY = useSpring(mouseY, { stiffness: 280, damping: 28, mass: 0.4 });

  const handleMouseMove = (e) => {
    mouseX.set(e.clientX + 26);
    mouseY.set(Math.min(e.clientY - 70, window.innerHeight - 240));
  };

  const filtered =
    selectedCategory === 'all'
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  const getCount = (id) =>
    id === 'all'
      ? projects.length
      : projects.filter((p) => p.category === id).length;

  return (
    <section
      id="work"
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setHovered(null)}
      className="py-24 sm:py-36 border-b border-hairline"
    >
      <div className="editorial-wrap">
        {/* Header & Minimal Filter Strip */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-dim mb-4">
              [02] Projects
            </div>
            <MaskedReveal>
              <h2 className="font-display text-4xl sm:text-6xl font-medium tracking-[-0.03em] text-chalk leading-[1.02]">
                Selected projects
              </h2>
            </MaskedReveal>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {projectCategories.map((cat) => {
              const isActive = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`relative rounded-full px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors ${
                    isActive
                      ? 'text-void'
                      : 'text-ash border border-hairline hover:border-chalk hover:text-chalk'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="work-filter-active"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-chalk"
                    />
                  )}
                  <span className="relative z-10">
                    {cat.label} ({getCount(cat.id)})
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Architectural Index Rows with silky GPU scroll-reveal & Aurora hover hairline */}
        <div className="border-t border-hairline">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, idx) => (
              <motion.div
                layout
                key={project.id}
                role="button"
                tabIndex={0}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                exit={{ opacity: 0 }}
                transition={{
                  duration: 0.42,
                  delay: Math.min(idx * 0.04, 0.2),
                  ease: [0.22, 1, 0.36, 1],
                }}
                onMouseEnter={() => setHovered(project)}
                onClick={() => setActiveProject(project)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveProject(project);
                  }
                }}
                data-cursor="VIEW"
                className="group relative w-full cursor-pointer text-left grid grid-cols-12 gap-4 items-center py-6 sm:py-7 border-b border-hairline hover:bg-surface/60 px-2 sm:px-4 -mx-2 sm:-mx-4 transition-colors duration-200 focus:outline-none overflow-hidden"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-0 right-0 bottom-0 h-[1.5px] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out"
                  style={{
                    background:
                      'linear-gradient(90deg, rgb(var(--accent-1)), rgb(var(--accent-2)))',
                  }}
                />
                <span className="col-span-2 sm:col-span-1 font-mono text-xs text-dim group-hover:text-signal transition-colors">
                  {String(idx + 1).padStart(2, '0')}
                </span>

                <div className="col-span-10 sm:col-span-4 pr-2">
                  <div className="glitch-hover font-display text-lg sm:text-2xl font-medium text-chalk group-hover:translate-x-1.5 transition-transform duration-200">
                    {project.title}
                  </div>
                  <div className="sm:hidden font-mono text-[10px] uppercase tracking-[0.14em] text-dim mt-1">
                    {project.categoryLabel} · {project.metricBadge}
                  </div>
                </div>

                <span className="hidden sm:block sm:col-span-2 font-mono text-[11px] uppercase tracking-[0.14em] text-dim group-hover:text-ash transition-colors">
                  {project.categoryLabel}
                </span>

                <span className="hidden sm:block sm:col-span-2 font-mono text-xs text-ash group-hover:text-signal transition-colors">
                  {project.metricBadge}
                </span>

                <span className="col-span-12 sm:col-span-3 flex sm:justify-end items-center gap-2 pt-2 sm:pt-0">
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1 rounded-full bg-chalk px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-void hover:bg-signal transition-colors"
                    >
                      Live Demo
                      <FiArrowUpRight size={11} />
                    </a>
                  )}
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-1.5 rounded-full border border-hairline px-3 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-ash hover:text-chalk hover:border-chalk transition-colors"
                  >
                    <FaGithub size={12} />
                    GitHub
                  </a>
                </span>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <p className="mt-6 font-mono text-[11px] text-dim">
          Hover any row on desktop for a live preview · Click to open full case study drawer
        </p>

        {/* More Projects (compact one-line cards) */}
        <div className="mt-16 pt-12 border-t border-hairline">
          <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-dim mb-6">
            More projects
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {moreProjects.map((mp) => (
              <a
                key={mp.title}
                href={mp.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 rounded-xl border border-hairline bg-surface/55 px-5 py-4 hover:border-signal/60 hover:bg-surface transition-all"
              >
                <p className="text-sm text-ash leading-snug">
                  <strong className="font-display font-semibold text-chalk group-hover:text-signal-2 transition-colors">
                    {mp.title}:
                  </strong>{' '}
                  {mp.desc}
                </p>
                <FiArrowUpRight
                  size={15}
                  className="text-dim group-hover:text-chalk flex-shrink-0 transition-colors"
                />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Floating Cursor-Follow Preview */}
      <CursorPreview project={hovered} x={smoothX} y={smoothY} />

      {/* Slide-in Case Study Drawer */}
      <AnimatePresence>
        {activeProject && (
          <CaseStudyDrawer
            project={activeProject}
            onClose={() => setActiveProject(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
