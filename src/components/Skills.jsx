import { motion } from 'framer-motion';
import MaskedReveal from './MaskedReveal';
import { skillGroups } from '../data/projects';

export default function Skills() {
  return (
    <section id="stack" className="py-24 sm:py-32 border-b border-hairline">
      <div className="editorial-wrap">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-dim mb-4">
              [03] Skills
            </div>
            <MaskedReveal>
              <h2 className="font-display text-4xl sm:text-6xl font-medium tracking-[-0.03em] text-chalk leading-[1.02]">
                Technical stack
              </h2>
            </MaskedReveal>
          </div>
        </div>

        <div className="border-t border-hairline">
          {skillGroups.map((group, idx) => (
            <motion.div
              key={group.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: idx * 0.04, duration: 0.35 }}
              className="grid grid-cols-1 md:grid-cols-12 gap-4 py-6 border-b border-hairline items-start hover:bg-surface/40 px-2 -mx-2 transition-colors"
            >
              <div className="md:col-span-3 font-mono text-xs uppercase tracking-[0.16em] text-chalk flex items-center gap-3 pt-1">
                <span className="text-dim">0{idx + 1}</span>
                <span>{group.title}</span>
              </div>

              <div className="md:col-span-9 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-lg border border-hairline bg-surface/70 px-3 py-1.5 font-mono text-xs text-ash hover:text-chalk hover:border-signal/50 transition-colors"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
