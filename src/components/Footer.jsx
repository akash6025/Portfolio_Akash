import { FiArrowUp } from 'react-icons/fi';
import { personalInfo } from '../data/projects';

export default function Footer() {
  return (
    <footer className="border-t border-border py-8 mt-8">
      <div className="page-wrap flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-fg-soft">
        <div>
          © {new Date().getFullYear()} {personalInfo.name} · {personalInfo.location}
        </div>
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="inline-flex items-center gap-1.5 font-medium text-fg-muted hover:text-coral transition-colors"
        >
          Back to top
          <FiArrowUp size={13} />
        </button>
      </div>
    </footer>
  );
}
