import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiSun, FiMoon, FiMenu, FiX, FiFileText } from 'react-icons/fi';
import { personalInfo } from '../data/projects';

const links = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'education', label: 'Education', href: '#education' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export default function Navbar({ darkMode, toggleDarkMode }) {
  const [active, setActive] = useState('home');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY + 180;
      for (let i = links.length - 1; i >= 0; i--) {
        const el = document.getElementById(links[i].id);
        if (el && el.offsetTop <= y) {
          setActive(links[i].id);
          break;
        }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="fixed top-4 left-0 right-0 z-50 px-4 pointer-events-none">
      <div className="mx-auto max-w-4xl flex items-center justify-between gap-3 rounded-2xl border border-border bg-card/85 backdrop-blur-xl px-3 py-2 shadow-bento-light dark:shadow-bento pointer-events-auto">
        {/* Brand */}
        <a
          href="#home"
          className="flex items-center gap-2 pl-2 pr-3 font-semibold text-sm text-fg hover:text-coral transition-colors"
        >
          <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-coral text-coral-contrast font-mono text-xs font-bold">
            A
          </span>
          <span className="hidden sm:inline">{personalInfo.handle}</span>
        </a>

        {/* Desktop Floating Pill Links */}
        <nav className="hidden md:flex items-center gap-1">
          {links.map((link) => {
            const isActive = active === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                className={`relative px-3 py-1.5 rounded-xl text-[13px] font-medium transition-colors ${
                  isActive ? 'text-fg' : 'text-fg-muted hover:text-fg'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-xl bg-subtle border border-border/70 -z-10"
                  />
                )}
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={toggleDarkMode}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-subtle/60 text-fg-muted hover:text-coral hover:border-coral/40 transition-colors"
            aria-label="Toggle dark/light theme"
          >
            {darkMode ? <FiSun size={16} /> : <FiMoon size={16} />}
          </button>

          <a
            href={personalInfo.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-xl bg-coral px-3.5 py-2 text-xs font-semibold text-coral-contrast hover:brightness-105 transition"
          >
            <FiFileText size={13} />
            Resume
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((p) => !p)}
            className="md:hidden flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-subtle/60 text-fg-muted"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <FiX size={16} /> : <FiMenu size={16} />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            className="md:hidden mx-auto max-w-4xl mt-2 rounded-2xl border border-border bg-card/95 backdrop-blur-xl p-2 shadow-bento pointer-events-auto"
          >
            {links.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`block rounded-xl px-4 py-2.5 text-sm font-medium transition-colors ${
                  active === link.id
                    ? 'bg-subtle text-coral'
                    : 'text-fg-muted hover:text-fg hover:bg-subtle/60'
                }`}
              >
                {link.label}
              </a>
            ))}
            <a
              href={personalInfo.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="mt-1 flex items-center justify-center gap-2 rounded-xl bg-coral px-4 py-2.5 text-sm font-semibold text-coral-contrast"
            >
              <FiFileText size={14} />
              View Resume PDF
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
