import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa';
import { FiArrowUpRight, FiX, FiDownload } from 'react-icons/fi';
import { personalInfo } from '../data/projects';

const menuItems = [
  { key: '1', label: 'About', href: '#about', sub: 'Proof & background' },
  { key: '2', label: 'Projects', href: '#work', sub: '6 featured projects' },
  { key: '3', label: 'Skills', href: '#stack', sub: 'Languages, AI & MLOps' },
  { key: '4', label: 'Credentials', href: '#credentials', sub: 'Education & 5 certs' },
  { key: '5', label: 'Resume', href: '#resume', sub: 'Preview & PDF' },
  { key: '6', label: 'Contact', href: '#contact', sub: 'Hire or collaborate' },
];

export default function SplitMenu({ open, onClose }) {
  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-[80] flex flex-col md:flex-row"
          role="dialog"
          aria-modal="true"
          aria-label="Full-screen navigation menu"
        >
          {/* Left Panel — Slides from top */}
          <motion.div
            initial={{ y: '-100%' }}
            animate={{ y: 0 }}
            exit={{ y: '-100%' }}
            transition={{ duration: 0.45, ease: [0.76, 0, 0.24, 1] }}
            className="w-full md:w-[62%] h-full bg-void border-r border-hairline p-6 sm:p-12 flex flex-col justify-between overflow-y-auto"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-ash">
                Navigation · Press 1–6
              </span>
              <button
                type="button"
                onClick={onClose}
                className="md:hidden flex h-10 w-10 items-center justify-center rounded-full border border-hairline text-chalk"
                aria-label="Close menu"
              >
                <FiX size={18} />
              </button>
            </div>

            <nav className="my-8 space-y-1">
              {menuItems.map((item, idx) => (
                <motion.a
                  key={item.key}
                  href={item.href}
                  onClick={onClose}
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.14 + idx * 0.045, duration: 0.35 }}
                  className="group flex items-baseline justify-between gap-4 py-3 sm:py-4 border-b border-hairline hover:border-signal/60 transition-colors"
                >
                  <div className="flex items-baseline gap-4 sm:gap-6">
                    <span className="font-mono text-xs text-signal">
                      0{item.key}
                    </span>
                    <span className="glitch-hover font-display text-3xl sm:text-5xl font-medium tracking-tight text-chalk group-hover:translate-x-2 transition-transform duration-200">
                      {item.label}
                    </span>
                  </div>
                  <span className="hidden sm:inline font-mono text-[11px] uppercase tracking-[0.14em] text-dim group-hover:text-ash">
                    {item.sub}
                  </span>
                </motion.a>
              ))}
            </nav>

            <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-dim">
              {personalInfo.name} · {personalInfo.location}
            </div>
          </motion.div>

          {/* Right Panel — Slides from bottom */}
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ duration: 0.45, ease: [0.76, 0, 0.24, 1] }}
            className="hidden md:flex w-[38%] h-full bg-surface p-12 flex-col justify-between relative overflow-hidden"
          >
            <div
              className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full"
              style={{
                background:
                  'radial-gradient(circle, rgba(139,92,246,0.28), rgba(34,211,238,0.12) 45%, transparent 72%)',
              }}
            />

            <div className="flex justify-end relative z-10">
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center gap-2 rounded-full border border-hairline-strong px-4 py-2 font-mono text-[11px] uppercase tracking-[0.16em] text-chalk hover:border-signal hover:text-signal transition-colors"
              >
                Close [ESC]
                <FiX size={14} />
              </button>
            </div>

            <div className="space-y-8 relative z-10">
              <div>
                <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-dim mb-2">
                  Status
                </div>
                <div className="inline-flex items-center gap-2 text-sm text-chalk font-medium">
                  <span className="h-2 w-2 rounded-full bg-signal-2 animate-pulse" />
                  Open to 2027 SWE, AI & Data roles
                </div>
              </div>

              <div>
                <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-dim mb-2">
                  Direct
                </div>
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="block text-base text-chalk hover:text-signal transition-colors"
                >
                  {personalInfo.email}
                </a>
              </div>

              <div className="flex flex-wrap gap-3">
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-hairline !py-2 !px-4"
                >
                  <FaGithub size={14} />
                  GitHub
                  <FiArrowUpRight size={13} />
                </a>
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-hairline !py-2 !px-4"
                >
                  <FaLinkedinIn size={14} />
                  LinkedIn
                </a>
                <a
                  href={personalInfo.resumeUrl}
                  download
                  className="btn-chalk !py-2 !px-4"
                >
                  <FiDownload size={13} />
                  Resume
                </a>
              </div>
            </div>

            <div className="relative z-10 border-t border-hairline pt-6 space-y-2">
              <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-dim">
                Keyboard Shortcuts
              </div>
              <div className="flex flex-wrap gap-2 font-mono text-[10px] text-ash">
                <span className="rounded border border-hairline px-2 py-1">1–6 Sections</span>
                <span className="rounded border border-hairline px-2 py-1">H Top</span>
                <span className="rounded border border-hairline px-2 py-1">M Menu</span>
                <span className="rounded border border-hairline px-2 py-1">ESC Close</span>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
