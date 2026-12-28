import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { skillGroups } from '../data/projects';

const domainTabs = [
  { id: 'all', label: 'All Skills' },
  { id: 'ai', label: 'AI & LLM' },
  { id: 'data', label: 'Data & BI' },
  { id: 'swe', label: 'Full-Stack' },
  { id: 'mlops', label: 'MLOps & Tools' },
];

export default function Skills() {
  const [activeTab, setActiveTab] = useState('all');

  const visibleGroups =
    activeTab === 'all'
      ? skillGroups
      : skillGroups.filter(
          (g) => g.domain === activeTab || g.domain === 'core'
        );

  return (
    <section id="skills" className="py-20 sm:py-28">
      <div className="page-wrap">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-coral font-semibold mb-2">
              Technical Stack
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-fg">
              Skills & <span className="gradient-text">tooling</span>
            </h2>
          </div>

          <div className="inline-flex flex-wrap items-center gap-1 rounded-2xl border border-border bg-card/80 backdrop-blur p-1.5">
            {domainTabs.map((tab) => {
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-colors ${
                    isSelected
                      ? 'text-coral-contrast'
                      : 'text-fg-muted hover:text-fg'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="skill-tab-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-xl bg-coral"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          <AnimatePresence mode="popLayout">
            {visibleGroups.map((group) => (
              <motion.div
                layout
                key={group.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.25 }}
                className="glass-panel gradient-border shadow-glass-light dark:shadow-glass-dark p-6"
              >
                <div className="flex items-center justify-between gap-2 mb-4">
                  <h3 className="font-display text-sm font-bold text-fg">
                    {group.title}
                  </h3>
                  <span className="font-mono text-[10px] text-coral font-semibold">
                    {group.items.length}
                  </span>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="pill-tag hover:border-coral/45 hover:text-coral transition-colors cursor-default"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
