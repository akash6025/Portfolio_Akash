import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiArrowUpRight, FiMenu, FiX } from 'react-icons/fi';
import { personalInfo } from '../data/projects';

const navLinks = [
  { label: 'Index', href: '#top' },
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#work' },
  { label: 'Skills', href: '#stack' },
];

export default function Navbar({ onOpenMenu }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [lightPos, setLightPos] = useState({ x: 0, active: false });
  const navRef = useRef(null);

  const handleNavMove = (e) => {
    const rect = navRef.current?.getBoundingClientRect();
    if (!rect) return;
    setLightPos({ x: e.clientX - rect.left, active: true });
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-void/85 backdrop-blur-xl border-b border-hairline'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="editorial-wrap">
        <div className="flex h-16 items-center justify-between gap-4">
          {/* Left Wordmark */}
          <a
            href="#top"
            className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-chalk hover:text-signal transition-colors"
          >
            <span className="h-2 w-2 rounded-full bg-signal animate-pulse" />
            {personalInfo.name}
          </a>

          {/* Centered Minimal Navigation with Light-Source Hover Glow */}
          <nav
            ref={navRef}
            onMouseMove={handleNavMove}
            onMouseLeave={() => setLightPos((p) => ({ ...p, active: false }))}
            className="relative hidden md:flex items-center gap-1 rounded-full border border-hairline bg-surface/60 backdrop-blur px-2 py-1 overflow-hidden"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 -translate-y-1/2 -translate-x-1/2 h-14 w-24 rounded-full blur-xl transition-opacity duration-200"
              style={{
                left: lightPos.x,
                opacity: lightPos.active ? 0.5 : 0,
                background:
                  'radial-gradient(circle, rgb(var(--accent-1)), rgb(var(--accent-2)) 65%, transparent)',
              }}
            />
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="relative z-10 px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-ash hover:text-chalk transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right Controls */}
          <div className="hidden md:flex items-center gap-2.5">
            <button
              type="button"
              onClick={onOpenMenu}
              title="Open full-screen menu (Shortcut: M)"
              className="inline-flex items-center gap-1.5 rounded-full border border-hairline px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-ash hover:text-chalk hover:border-signal/60 transition-colors"
            >
              <FiMenu size={12} />
              Menu
            </button>

            <a
              href={personalInfo.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.16em] text-ash hover:text-chalk transition-colors ml-1"
            >
              CV
              <FiArrowUpRight size={13} />
            </a>

            <a href="#contact" className="btn-chalk !py-2 !px-4 !text-[11px]">
              Let’s talk
            </a>
          </div>

          {/* Mobile Controls */}
          <div className="flex md:hidden items-center gap-2">
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              className="p-2 rounded-full border border-hairline text-chalk"
              aria-label="Toggle menu"
            >
              {menuOpen ? <FiX size={15} /> : <FiMenu size={15} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="md:hidden bg-void/95 backdrop-blur-xl border-b border-hairline overflow-hidden"
          >
            <div className="editorial-wrap py-5 flex flex-col gap-3">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="font-mono text-xs uppercase tracking-[0.2em] text-ash hover:text-chalk py-1.5"
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-3 border-t border-hairline flex gap-3">
                <a
                  href={personalInfo.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-hairline flex-1"
                >
                  Resume
                </a>
                <a
                  href="#contact"
                  onClick={() => setMenuOpen(false)}
                  className="btn-chalk flex-1"
                >
                  Let’s talk
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
