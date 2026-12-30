import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FiChevronDown,
  FiDownload,
  FiExternalLink,
  FiMaximize2,
  FiMinimize2,
} from 'react-icons/fi';
import { personalInfo, resumeVersions } from '../data/projects';

export default function Resume() {
  const [expanded, setExpanded] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    const onClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, []);

  return (
    <section id="resume" className="py-24 sm:py-32 border-b border-hairline">
      <div className="editorial-wrap lg:pr-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-dim mb-4">
              [05] Resume
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-medium tracking-[-0.025em] text-chalk">
              Download resume
            </h2>
          </div>

          <div className="relative z-30 flex flex-wrap items-center gap-3">
            {/* Download Resume with Role-Specific Dropdown Menu */}
            <div ref={menuRef} className="relative">
              <div className="inline-flex rounded-full bg-chalk text-void overflow-hidden shadow-lg">
                <a
                  href={personalInfo.resumeUrl}
                  download="Akash_Jadhav_Resume.pdf"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] hover:bg-signal hover:text-void transition-colors"
                >
                  <FiDownload size={13} />
                  Download Resume
                </a>
                <button
                  type="button"
                  onClick={() => setMenuOpen((v) => !v)}
                  className="px-3.5 py-2.5 border-l border-void/20 hover:bg-signal hover:text-void transition-colors cursor-pointer"
                  aria-label="Choose role-specific resume"
                  aria-expanded={menuOpen}
                >
                  <FiChevronDown
                    size={14}
                    className={`transition-transform duration-200 ${menuOpen ? 'rotate-180' : ''}`}
                  />
                </button>
              </div>

              <AnimatePresence>
                {menuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.96 }}
                    transition={{ duration: 0.16 }}
                    className="absolute right-0 sm:left-0 mt-2 w-60 rounded-2xl border border-hairline-strong bg-surface backdrop-blur-xl p-1.5 shadow-[0_24px_60px_-12px_rgba(0,0,0,0.9)] z-50"
                  >
                    <div className="px-3.5 py-1.5 font-mono text-[9px] uppercase tracking-[0.18em] text-dim border-b border-hairline mb-1">
                      Select role version
                    </div>
                    {resumeVersions.map((ver) => (
                      <a
                        key={ver.label}
                        href={ver.file}
                        download={`Akash_Jadhav_${ver.label.replace(/\s+/g, '_')}.pdf`}
                        onClick={() => setMenuOpen(false)}
                        className="flex items-center justify-between rounded-xl px-3.5 py-2.5 text-xs font-medium text-chalk hover:bg-signal/20 hover:text-signal-2 transition-colors"
                      >
                        <span>{ver.label}</span>
                        <FiDownload size={12} className="text-ash" />
                      </a>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <a
              href={personalInfo.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-hairline"
            >
              <FiExternalLink size={13} />
              Open tab
            </a>
            <button
              type="button"
              onClick={() => setExpanded((v) => !v)}
              className="btn-hairline hidden sm:inline-flex"
            >
              {expanded ? <FiMinimize2 size={13} /> : <FiMaximize2 size={13} />}
              {expanded ? 'Collapse' : 'Expand'}
            </button>
          </div>
        </div>

        {/* Mobile-friendly action card */}
        <div className="sm:hidden rounded-xl border border-hairline bg-surface p-6 text-center space-y-4">
          <p className="text-sm text-ash">
            PDF preview works best in full screen on mobile.
          </p>
          <div className="flex flex-col gap-2.5">
            <a href={personalInfo.resumeUrl} download className="btn-chalk w-full">
              <FiDownload size={14} />
              Download Resume
            </a>
            <a
              href={personalInfo.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-hairline w-full"
            >
              <FiExternalLink size={14} />
              Open in Browser
            </a>
          </div>
        </div>

        {/* Desktop / tablet embedded PDF viewer */}
        <div
          className={`hidden sm:block relative z-10 rounded-xl border border-hairline bg-surface overflow-hidden transition-all duration-300 ${
            expanded ? 'h-[82vh]' : 'h-[480px]'
          }`}
        >
          <iframe
            src={personalInfo.resumeUrl}
            className="w-full h-full border-0"
            title="Akash Jadhav Resume"
          />
        </div>
        <p className="mt-3 font-mono text-[11px] text-dim">
          // Serving public/Akash__Jadhav_Master.pdf
        </p>
      </div>
    </section>
  );
}
