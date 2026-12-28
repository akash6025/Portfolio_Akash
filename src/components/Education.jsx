import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { FiAward, FiBookOpen } from 'react-icons/fi';
import { education, certifications } from '../data/projects';

export default function Education() {
  const timelineRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 80%', 'end 55%'],
  });
  const lineScale = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
  });

  return (
    <section id="education" className="py-20 sm:py-28">
      <div className="page-wrap">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-coral font-semibold mb-2">
            Background
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-fg">
            Education & <span className="gradient-text">certifications</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Scroll-drawn Education Timeline */}
          <div
            ref={timelineRef}
            className="glass-panel gradient-border shadow-glass-light dark:shadow-glass-dark lg:col-span-6 p-7 sm:p-9"
          >
            <div className="flex items-center gap-3 mb-7">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-coral/15 text-coral">
                <FiBookOpen size={18} />
              </span>
              <h3 className="font-display text-xl font-bold text-fg">
                Education
              </h3>
            </div>

            <div className="relative pl-8 space-y-8">
              {/* Background static track */}
              <span className="absolute left-[7px] top-2 bottom-2 w-[2px] bg-border rounded-full" />
              {/* Scroll-drawn glowing line */}
              <motion.span
                style={{
                  scaleY: lineScale,
                  background:
                    'linear-gradient(180deg, rgb(var(--accent)), rgb(var(--accent-2)))',
                }}
                className="absolute left-[7px] top-2 bottom-2 w-[2px] origin-top rounded-full shadow-[0_0_12px_rgba(var(--accent-rgb),0.75)]"
              />

              {education.map((edu, i) => (
                <motion.div
                  key={edu.degree}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.45 }}
                  className="relative"
                >
                  <span className="absolute -left-8 top-1 h-4 w-4 rounded-full border-2 border-coral bg-bg shadow-[0_0_10px_rgba(var(--accent-rgb),0.6)]" />
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className="font-display font-bold text-fg text-base">
                      {edu.degree}
                    </h4>
                    <span className="font-mono text-[11px] text-fg-soft">
                      {edu.period}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-fg-muted">{edu.school}</p>
                  <span className="mt-2.5 inline-block rounded-lg border border-coral/30 bg-coral/12 px-2.5 py-0.5 font-mono text-xs font-semibold text-coral">
                    {edu.score}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Certifications Card */}
          <div className="glass-panel gradient-border shadow-glass-light dark:shadow-glass-dark lg:col-span-6 p-7 sm:p-9">
            <div className="flex items-center gap-3 mb-7">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-coral/15 text-coral">
                <FiAward size={18} />
              </span>
              <h3 className="font-display text-xl font-bold text-fg">
                Certifications
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {certifications.map((cert, i) => (
                <motion.div
                  key={cert.title}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.06, duration: 0.4 }}
                  className="rounded-2xl border border-border bg-subtle/45 p-4 hover:border-coral/45 hover:-translate-y-0.5 transition-all"
                >
                  <div className="font-semibold text-sm text-fg leading-snug">
                    {cert.title}
                  </div>
                  <div className="mt-2 font-mono text-[11px] text-coral">
                    {cert.issuer}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
