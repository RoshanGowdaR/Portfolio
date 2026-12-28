'use client';

import React, { useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { PERSONAL_INFO } from '@/data/portfolioData';
import { Reveal, ScrollHairline } from '@/components/ui/MotionPrimitives';

export default function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [mailtoLaunched, setMailtoLaunched] = useState(false);
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      // Clipboard API unavailable in restricted contexts — keep email clickable
    }
  };

  const handleComposeMailto = (e: React.FormEvent) => {
    e.preventDefault();
    const subjectLine =
      form.subject.trim() || `Portfolio Inquiry from ${form.name.trim() || 'Visitor'}`;
    const bodyText = [
      `Name: ${form.name.trim()}`,
      `Reply-To: ${form.email.trim()}`,
      '',
      form.message.trim(),
    ].join('\n');

    const mailtoUrl = `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(
      subjectLine
    )}&body=${encodeURIComponent(bodyText)}`;

    window.location.href = mailtoUrl;
    setMailtoLaunched(true);
  };

  return (
    <section
      id="contact"
      className="relative bg-ink text-paper pt-24 sm:pt-32 pb-20 overflow-x-clip"
    >
      <div
        className="pointer-events-none absolute inset-0 editorial-grid-dark max-w-[1360px] mx-auto"
        aria-hidden="true"
      />

      <div className="relative max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="pb-14 sm:pb-16">
          <Reveal variant="left" distance={36} duration={0.75}>
            <p className="text-xs sm:text-[13px] font-mono uppercase tracking-[0.16em] text-cobalt-soft font-medium mb-5">
              08 — Contact
            </p>
          </Reveal>
          <Reveal variant="mask" delay={0.1} duration={0.95} distance={46}>
            <h2 className="text-[clamp(2.4rem,6vw,5rem)] font-semibold leading-[1.03] tracking-[-0.035em] text-paper max-w-4xl">
              Let&rsquo;s build something{' '}
              <span className="font-serif italic font-normal text-cobalt-soft">
                worth shipping.
              </span>
            </h2>
          </Reveal>
        </div>
        <ScrollHairline className="bg-line-dark" />

        <div className="pt-12 sm:pt-16 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left: Direct Channels */}
          <div className="lg:col-span-5 space-y-8">
            <Reveal variant="left" delay={0.08} distance={38} duration={0.85}>
              <p className="text-base sm:text-[17px] leading-[1.72] text-chalk-soft max-w-md">
                Open to software engineering internships, entry-level full-stack or backend roles,
                and thoughtful engineering collaborations. Reach out directly by email or connect on
                GitHub and LinkedIn.
              </p>
            </Reveal>

            <div className="divide-y divide-line-dark border-y border-line-dark">
              <Reveal variant="left" delay={0.16} distance={40} duration={0.82}>
                <div className="py-5 flex items-center justify-between gap-4">
                  <div className="min-w-0">
                    <p className="text-xs font-mono uppercase tracking-[0.14em] text-chalk-muted">
                      Email
                    </p>
                    <a
                      href={PERSONAL_INFO.socials.email}
                      className="text-base sm:text-lg font-medium text-paper hover:text-cobalt-soft transition-colors break-all"
                    >
                      {PERSONAL_INFO.email}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-line-dark text-[11px] font-mono uppercase tracking-[0.1em] text-paper/80 hover:border-paper hover:text-paper transition-colors shrink-0"
                    aria-label="Copy email address"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-cobalt-soft" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </Reveal>

              <Reveal variant="left" delay={0.24} distance={40} duration={0.82}>
                <div className="py-5">
                  <p className="text-xs font-mono uppercase tracking-[0.14em] text-chalk-muted">
                    Profiles
                  </p>
                  <div className="mt-2 flex flex-wrap items-center gap-6">
                    <a
                      href={PERSONAL_INFO.socials.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-sm font-medium text-paper hover:text-cobalt-soft transition-colors link-underline"
                    >
                      <span>GitHub</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                    <a
                      href={PERSONAL_INFO.socials.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-sm font-medium text-paper hover:text-cobalt-soft transition-colors link-underline"
                    >
                      <span>LinkedIn</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </Reveal>

              <Reveal variant="left" delay={0.32} distance={40} duration={0.82}>
                <div className="py-5">
                  <p className="text-xs font-mono uppercase tracking-[0.14em] text-chalk-muted">
                    Base
                  </p>
                  <p className="text-[15px] text-chalk-soft mt-1">{PERSONAL_INFO.location}</p>
                </div>
              </Reveal>
            </div>
          </div>

          {/* Right: Honest Mailto-Backed Composer */}
          <Reveal
            variant="up"
            delay={0.18}
            distance={52}
            duration={0.92}
            className="lg:col-span-7"
          >
            <form onSubmit={handleComposeMailto} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-[11px] font-mono uppercase tracking-[0.14em] text-paper/55 mb-2"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Your name"
                    className="w-full bg-transparent border-b border-line-dark focus:border-paper py-3 text-base text-paper placeholder:text-chalk-muted focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-[11px] font-mono uppercase tracking-[0.14em] text-paper/55 mb-2"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@example.com"
                    className="w-full bg-transparent border-b border-line-dark focus:border-paper py-3 text-base text-paper placeholder:text-chalk-muted focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-[11px] font-mono uppercase tracking-[0.14em] text-paper/55 mb-2"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  required
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  placeholder="Role opportunity, collaboration, or question"
                  className="w-full bg-transparent border-b border-line-dark focus:border-paper py-3 text-sm text-paper placeholder:text-paper/30 focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-[11px] font-mono uppercase tracking-[0.14em] text-paper/55 mb-2"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Tell me a little about the role, team, or project..."
                  className="w-full bg-transparent border-b border-line-dark focus:border-paper py-3 text-base text-paper placeholder:text-chalk-muted focus:outline-none transition-colors resize-none"
                />
              </div>

              <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 bg-paper text-ink text-xs font-mono uppercase tracking-[0.14em] hover:bg-cobalt-soft transition-colors"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>Open in Email Client</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>

                <p className="text-xs font-mono text-chalk-muted max-w-xs">
                  No backend mail server is connected — submitting prepares a pre-filled email in
                  your default mail app.
                </p>
              </div>

              {mailtoLaunched && (
                <div
                  role="status"
                  className="p-4 border border-line-dark bg-ink-soft text-xs font-mono text-paper/75 leading-relaxed"
                >
                  Email draft opened for{' '}
                  <a
                    href={PERSONAL_INFO.socials.email}
                    className="text-cobalt-soft underline underline-offset-4"
                  >
                    {PERSONAL_INFO.email}
                  </a>
                  . If no mail app opened automatically, copy the email address above and send
                  directly.
                </div>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
