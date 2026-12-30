import { useState } from 'react';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa';
import { FiArrowUpRight, FiCheck, FiCheckCircle, FiCopy, FiSend } from 'react-icons/fi';
import Scene3D from './Scene3D';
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

    fetch('https://formspree.io/f/xvkgjnpr', {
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
      .finally(() => setSubmitting(false));
  };

  return (
    <section id="contact" className="py-24 sm:py-36">
      <div className="editorial-wrap">
        <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-dim mb-10">
          [06] Contact
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-16">
          <div className="lg:col-span-8 space-y-4">
            <h2 className="font-display text-[clamp(2.4rem,6vw,5rem)] font-medium tracking-[-0.03em] leading-[1.02] text-chalk">
              Let’s build something{' '}
              <span className="duotone-text">measurable</span> together.
            </h2>
            <p className="text-base sm:text-lg text-ash max-w-xl">
              {personalInfo.contactLine}
            </p>
          </div>
          <div className="lg:col-span-4 h-44 sm:h-52 relative hidden sm:block">
            <Scene3D mode="vector" compact />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Direct Links */}
          <div className="lg:col-span-5 space-y-6">
            <div className="border-t border-hairline">
              <div className="py-5 border-b border-hairline flex items-center justify-between gap-3">
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="font-mono text-xs sm:text-sm text-chalk hover:text-signal transition-colors break-all"
                >
                  {personalInfo.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopy}
                  data-cursor="COPY"
                  className="inline-flex items-center gap-1.5 rounded-full border border-hairline px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-ash hover:text-chalk hover:border-chalk transition-colors"
                >
                  {copied ? <FiCheck size={11} className="text-signal" /> : <FiCopy size={11} />}
                  {copied ? 'Copied' : 'Copy'}
                </button>
              </div>

              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="py-5 border-b border-hairline flex items-center justify-between font-mono text-xs sm:text-sm text-ash hover:text-chalk transition-colors"
              >
                <span className="inline-flex items-center gap-2.5">
                  <FaGithub size={15} />
                  github.com/akash6025
                </span>
                <FiArrowUpRight size={14} />
              </a>

              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="py-5 border-b border-hairline flex items-center justify-between font-mono text-xs sm:text-sm text-ash hover:text-chalk transition-colors"
              >
                <span className="inline-flex items-center gap-2.5">
                  <FaLinkedinIn size={15} />
                  LinkedIn Profile
                </span>
                <FiArrowUpRight size={14} />
              </a>
            </div>
          </div>

          {/* Minimalist Hairline Form */}
          <form onSubmit={handleSubmit} className="lg:col-span-7 space-y-6">
            <div className="grid sm:grid-cols-2 gap-6">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block font-mono text-[10px] uppercase tracking-[0.18em] text-dim mb-2"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Your name"
                  className="w-full bg-transparent border-b border-hairline py-3 text-sm text-chalk placeholder:text-dim focus:outline-none focus:border-signal transition-colors"
                />
              </div>
              <div>
                <label
                  htmlFor="contact-email"
                  className="block font-mono text-[10px] uppercase tracking-[0.18em] text-dim mb-2"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="you@company.com"
                  className="w-full bg-transparent border-b border-hairline py-3 text-sm text-chalk placeholder:text-dim focus:outline-none focus:border-signal transition-colors"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block font-mono text-[10px] uppercase tracking-[0.18em] text-dim mb-2"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                required
                rows={4}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Tell me about the role, team, or project..."
                className="w-full bg-transparent border-b border-hairline py-3 text-sm text-chalk placeholder:text-dim focus:outline-none focus:border-signal transition-colors resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={submitted || submitting}
              className="btn-chalk !py-3 !px-7 disabled:opacity-70"
            >
              {submitted ? (
                <>
                  <FiCheckCircle size={14} />
                  Message sent
                </>
              ) : (
                <>
                  <FiSend size={13} />
                  {submitting ? 'Sending...' : 'Send message'}
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
