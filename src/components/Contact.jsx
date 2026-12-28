import { useState } from 'react';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa';
import {
  FiCheck,
  FiCheckCircle,
  FiCopy,
  FiMail,
  FiMapPin,
  FiPhone,
  FiSend,
} from 'react-icons/fi';
import { personalInfo } from '../data/projects';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard?.writeText(personalInfo.email).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitting(true);
    const formspreeUrl = 'https://formspree.io/f/xvkgjnpr';

    fetch(formspreeUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData),
    })
      .then(() => {
        setSubmitted(true);
        setFormData({ name: '', email: '', message: '' });
        setTimeout(() => setSubmitted(false), 5000);
      })
      .catch(() => {
        window.location.href = `mailto:${personalInfo.email}?subject=Portfolio Contact from ${formData.name}&body=${formData.message}`;
      })
      .finally(() => {
        setSubmitting(false);
      });
  };

  return (
    <section id="contact" className="py-16 sm:py-24">
      <div className="page-wrap">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Direct Info Bento */}
          <div className="bento-card lg:col-span-5 p-7 sm:p-8 shadow-bento-light dark:shadow-bento flex flex-col justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-coral font-semibold mb-2">
                Contact
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-fg leading-tight">
                Let’s talk about your next team or build.
              </h2>
              <p className="mt-3 text-sm sm:text-[15px] text-fg-muted leading-relaxed">
                Available for Software Engineer, AI/ML Engineer, Data Scientist, and Data Analyst opportunities.
              </p>

              <div className="mt-7 space-y-3">
                <div className="flex items-center justify-between gap-2 rounded-xl border border-border bg-subtle/60 px-4 py-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <FiMail size={16} className="text-coral flex-shrink-0" />
                    <a
                      href={`mailto:${personalInfo.email}`}
                      className="text-sm text-fg truncate hover:text-coral transition-colors"
                    >
                      {personalInfo.email}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-1 rounded-lg border border-border bg-card px-2 py-1 font-mono text-[10px] text-fg-muted hover:text-coral transition-colors"
                    aria-label="Copy email"
                  >
                    {copied ? <FiCheck size={12} className="text-coral" /> : <FiCopy size={12} />}
                    {copied ? 'Copied' : 'Copy'}
                  </button>
                </div>

                <a
                  href={`tel:${personalInfo.phone.replace(/\s+/g, '')}`}
                  className="flex items-center gap-3 rounded-xl border border-border bg-subtle/60 px-4 py-3 text-sm text-fg hover:border-coral/40 transition-colors"
                >
                  <FiPhone size={16} className="text-coral flex-shrink-0" />
                  {personalInfo.phone}
                </a>

                <div className="flex items-center gap-3 rounded-xl border border-border bg-subtle/60 px-4 py-3 text-sm text-fg-muted">
                  <FiMapPin size={16} className="text-coral flex-shrink-0" />
                  {personalInfo.location}
                </div>
              </div>
            </div>

            <div className="mt-7 flex gap-2.5">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary flex-1"
              >
                <FaGithub size={16} />
                GitHub
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary flex-1"
              >
                <FaLinkedinIn size={16} />
                LinkedIn
              </a>
            </div>
          </div>

          {/* Right Message Form Bento */}
          <form
            onSubmit={handleSubmit}
            className="bento-card lg:col-span-7 p-7 sm:p-8 shadow-bento-light dark:shadow-bento space-y-5"
          >
            <h3 className="text-xl font-bold text-fg">Send a message</h3>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-xs font-semibold text-fg-muted mb-1.5"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  placeholder="Your name"
                  className="w-full rounded-xl border border-border bg-subtle/60 px-4 py-2.5 text-sm text-fg placeholder:text-fg-soft focus:outline-none focus:border-coral transition-colors"
                />
              </div>
              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-xs font-semibold text-fg-muted mb-1.5"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  placeholder="you@company.com"
                  className="w-full rounded-xl border border-border bg-subtle/60 px-4 py-2.5 text-sm text-fg placeholder:text-fg-soft focus:outline-none focus:border-coral transition-colors"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-xs font-semibold text-fg-muted mb-1.5"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                required
                rows={5}
                value={formData.message}
                onChange={(e) =>
                  setFormData({ ...formData, message: e.target.value })
                }
                placeholder="Tell me about the role, project, or idea..."
                className="w-full rounded-xl border border-border bg-subtle/60 px-4 py-2.5 text-sm text-fg placeholder:text-fg-soft focus:outline-none focus:border-coral transition-colors resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={submitted || submitting}
              className="btn-coral w-full py-3 disabled:opacity-75"
            >
              {submitted ? (
                <>
                  <FiCheckCircle size={16} />
                  Message Sent!
                </>
              ) : (
                <>
                  <FiSend size={15} />
                  {submitting ? 'Sending...' : 'Send Message'}
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
