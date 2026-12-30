import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const jumpMap = {
  '0': { id: 'top', label: 'TOP' },
  h: { id: 'top', label: 'TOP' },
  '1': { id: 'about', label: '01 · ABOUT' },
  '2': { id: 'work', label: '02 · PROJECTS' },
  '3': { id: 'stack', label: '03 · SKILLS' },
  '4': { id: 'credentials', label: '04 · CREDENTIALS' },
  '5': { id: 'resume', label: '05 · RESUME' },
  '6': { id: 'contact', label: '06 · CONTACT' },
};

export default function KeyboardHUD({ onToggleMenu, onEscape }) {
  const [toast, setToast] = useState(null);

  useEffect(() => {
    let timer;
    const flash = (msg) => {
      setToast(msg);
      clearTimeout(timer);
      timer = setTimeout(() => setToast(null), 1300);
    };

    const onKeyDown = (e) => {
      const tag = e.target?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea' || e.metaKey || e.ctrlKey || e.altKey) {
        return;
      }

      const key = e.key.toLowerCase();

      if (key === 'escape') {
        onEscape?.();
        return;
      }

      if (key === 'm') {
        onToggleMenu?.();
        flash('M · MENU');
        return;
      }

      if (jumpMap[key]) {
        const dest = jumpMap[key];
        const el = document.getElementById(dest.id);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
          flash(`${key.toUpperCase()} · ${dest.label}`);
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      clearTimeout(timer);
    };
  }, [onToggleMenu, onEscape]);

  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          initial={{ opacity: 0, y: 14, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 10, scale: 0.94 }}
          transition={{ duration: 0.18 }}
          className="fixed bottom-6 left-6 z-[95] hidden sm:flex items-center gap-2 rounded-full border border-signal/50 bg-void/90 backdrop-blur-md px-4 py-2 font-mono text-[11px] uppercase tracking-[0.16em] text-chalk shadow-[0_0_24px_rgba(139,92,246,0.35)] pointer-events-none"
          aria-live="polite"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-signal-2" />
          {toast}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
