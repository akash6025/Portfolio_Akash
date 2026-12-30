import { motion } from 'framer-motion';
import { FiArrowUpRight } from 'react-icons/fi';
import MaskedReveal from './MaskedReveal';
import { education, certifications } from '../data/projects';

export default function Education() {
  return (
    <section id="credentials" className="py-24 sm:py-36 border-b border-hairline">
      <div className="editorial-wrap">
        <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-dim mb-14">
          [04] Credentials
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* Education */}
          <div className="lg:col-span-6">
            <MaskedReveal>
              <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-[-0.02em] text-chalk mb-8">
                Education
              </h2>
            </MaskedReveal>
            <div className="border-t border-hairline">
              {education.map((edu, idx) => (
                <motion.div
                  key={edu.degree}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.08 }}
                  className="py-6 border-b border-hairline flex flex-col sm:flex-row sm:items-start justify-between gap-2"
                >
                  <div>
                    <div className="font-display text-lg font-medium text-chalk">
                      {edu.degree}
                    </div>
                    <div className="text-sm text-ash mt-1">{edu.school}</div>
                  </div>
                  <div className="sm:text-right font-mono text-xs flex-shrink-0">
                    <div className="text-signal">{edu.score}</div>
                    <div className="text-dim mt-1">{edu.period}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div className="lg:col-span-6">
            <MaskedReveal>
              <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-[-0.02em] text-chalk mb-8">
                Certifications
              </h2>
            </MaskedReveal>
            <div className="border-t border-hairline">
              {certifications.map((cert, idx) => (
                <motion.div
                  key={cert.title}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.05 }}
                  className="py-4 border-b border-hairline flex items-center justify-between gap-4"
                >
                  <span className="text-sm sm:text-[15px] text-chalk">
                    {cert.title}
                  </span>
                  <div className="flex items-center gap-3 flex-shrink-0">
                    <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-dim">
                      {cert.issuer}
                    </span>
                    {cert.url && (
                      <a
                        href={cert.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.12em] text-signal-2 hover:text-chalk transition-colors"
                      >
                        Credential
                        <FiArrowUpRight size={12} />
                      </a>
                    )}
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
