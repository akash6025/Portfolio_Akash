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
    <section id="resume" className="py-16 sm:py-24">
      <div className="page-wrap">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-coral font-semibold mb-2">
              Resume
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-fg">
              View or download CV
            </h2>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <a href={personalInfo.resumeUrl} download className="btn-coral">
              <FiDownload size={15} />
              Download PDF
            </a>
            <a
              href={personalInfo.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              <FiExternalLink size={15} />
              Open in tab
            </a>
            <button
              type="button"
              onClick={() => setExpanded((p) => !p)}
              className="btn-secondary"
            >
              {expanded ? <FiMinimize2 size={15} /> : <FiMaximize2 size={15} />}
              {expanded ? 'Collapse' : 'Expand'}
            </button>
          </div>
        </div>

        <div
          className={`bento-card overflow-hidden shadow-bento-light dark:shadow-bento transition-all duration-300 ${
            expanded ? 'h-[82vh]' : 'h-[500px]'
          }`}
        >
          <iframe
            src={personalInfo.resumeUrl}
            className="w-full h-full border-0 bg-subtle"
            title="Akash Jadhav Resume"
          >
            <p className="p-8 text-center text-fg-muted">
              Your browser cannot display embedded PDFs.{' '}
              <a
                href={personalInfo.resumeUrl}
                className="text-coral hover:underline"
              >
                Download the resume
              </a>{' '}
              instead.
            </p>
          </iframe>
        </div>
        <p className="mt-3 font-mono text-[11px] text-fg-soft">
          // place your PDF file at public/Akash_Jadhav_Resume.pdf
        </p>
      </div>
    </section>
  );
}
