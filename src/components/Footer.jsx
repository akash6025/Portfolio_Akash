import { FiArrowUp } from 'react-icons/fi';
import { personalInfo } from '../data/projects';

export default function Footer() {
  return (
    <footer className="border-t border-hairline pt-14 pb-8 overflow-hidden">
      <div className="editorial-wrap">
        {/* Oversized Closing Wordmark (Yannick Gregoire inspired) */}
        <div className="py-6 sm:py-10 select-none text-center">
          <a
            href="#top"
            className="inline-block font-display text-[clamp(2.8rem,12.5vw,10.5rem)] font-bold uppercase tracking-[-0.045em] leading-[0.88] text-chalk/90 bg-gradient-to-r from-signal to-signal-2 bg-clip-text hover:text-transparent transition-all duration-500"
          >
            {personalInfo.name}
          </a>
        </div>

        <div className="pt-8 mt-4 border-t border-hairline flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.16em] text-dim">
          <div>
            © {new Date().getFullYear()} {personalInfo.name} · {personalInfo.location}
          </div>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="inline-flex items-center gap-2 text-ash hover:text-signal transition-colors"
          >
            Back to top
            <FiArrowUp size={13} />
          </button>
        </div>
      </div>
    </footer>
  );
}
