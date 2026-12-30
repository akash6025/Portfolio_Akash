import { useState } from 'react';
import {
  FiDownload,
  FiExternalLink,
  FiMaximize2,
  FiMinimize2,
} from 'react-icons/fi';
import { personalInfo } from '../data/projects';

export default function Resume() {
  const [expanded, setExpanded] = useState(false);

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

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={personalInfo.resumeUrl}
              download="Akash_Jadhav_Resume.pdf"
              className="btn-chalk"
            >
              <FiDownload size={13} />
              Download Resume
            </a>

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
            <a
              href={personalInfo.resumeUrl}
              download="Akash_Jadhav_Resume.pdf"
              className="btn-chalk w-full"
            >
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
          className={`hidden sm:block rounded-xl border border-hairline bg-surface overflow-hidden transition-all duration-300 ${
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
