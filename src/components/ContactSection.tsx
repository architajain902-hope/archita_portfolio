import {
  Check,
  Copy,
  ExternalLink,
  FileText,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { PROFILE } from '../data/portfolioData';
import {
  hasContactErrors,
  validateContactForm,
  type ContactFormErrors,
  type ContactFormValues,
} from '../utils/portfolioLogic';
import { SpotlightCard } from './SpotlightCard';

interface ContactSectionProps {
  onCopyEmail: () => void;
  onOpenResume: () => void;
}

const EMPTY_FORM: ContactFormValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export function ContactSection({
  onCopyEmail,
  onOpenResume,
}: ContactSectionProps) {
  const [values, setValues] = useState<ContactFormValues>(EMPTY_FORM);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submittedValues, setSubmittedValues] =
    useState<ContactFormValues | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = () => {
    onCopyEmail();
    setCopiedEmail(true);
    window.setTimeout(() => setCopiedEmail(false), 2200);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateContactForm(values);
    setErrors(validationErrors);

    if (hasContactErrors(validationErrors)) {
      return;
    }

    setSubmittedValues({
      name: values.name.trim(),
      email: values.email.trim(),
      subject: values.subject.trim() || 'General Inquiry',
      message: values.message.trim(),
    });
    setValues(EMPTY_FORM);
  };

  return (
    <section id="contact" className="scroll-mt-20 py-20 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <p className="text-sm font-medium text-sky-300">Contact</p>
                <span
                  data-testid="contact-availability-badge"
                  className="inline-flex items-center gap-2 rounded-md border border-cyan-400/30 bg-cyan-500/10 px-2.5 py-1 text-[11px] font-medium text-cyan-200"
                >
                  <span className="relative flex h-2 w-2" aria-hidden="true">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                  </span>
                  <span>Open to Internships &amp; Collaborations</span>
                </span>
              </div>

              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Let&apos;s connect on web builds, AI/ML, or hackathons
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-300">
                Whether you are organizing a developer workshop, teaming up for
                a hackathon, or exploring full-stack web, Data Science, or IoT
                projects, reach out anytime.
              </p>
            </div>

            <div className="mt-8 space-y-3.5">
              <SpotlightCard
                staggerIndex={0}
                className="glass-surface glass-surface-hover flex flex-wrap items-center justify-between gap-4 rounded-xl p-4 sm:flex-nowrap"
              >
                <div className="min-w-0">
                  <p className="text-xs text-slate-400">Direct Email</p>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="mt-0.5 block truncate text-sm font-medium text-slate-100 hover:text-cyan-300"
                  >
                    {PROFILE.email}
                  </a>
                </div>
                <button
                  type="button"
                  data-testid="contact-copy-email-button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-cyan-400/30 bg-cyan-500/10 px-3.5 py-2 text-xs font-medium text-cyan-200 whitespace-nowrap shrink-0 transition-colors hover:border-cyan-400/55 hover:bg-cyan-500/20 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 cursor-pointer"
                >
                  {copiedEmail ? (
                    <>
                      <Check
                        className="h-3.5 w-3.5 text-emerald-400"
                        aria-hidden="true"
                      />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>
              </SpotlightCard>

              <SpotlightCard
                staggerIndex={1}
                className="glass-surface glass-surface-hover flex items-center justify-between gap-4 rounded-xl p-4"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2 text-xs text-slate-400">
                    <MapPin className="h-3.5 w-3.5 text-sky-300" aria-hidden="true" />
                    <span>Location</span>
                  </div>
                  <p
                    data-testid="contact-location-text"
                    className="mt-1 text-sm font-medium text-slate-100"
                  >
                    {PROFILE.location}
                  </p>
                </div>
                <span className="rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-slate-400">
                  SATI Vidisha
                </span>
              </SpotlightCard>

              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <button
                  type="button"
                  data-testid="contact-view-resume-button"
                  onClick={onOpenResume}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-sky-500 px-4 py-2 text-xs font-semibold text-slate-950 whitespace-nowrap shrink-0 transition-colors hover:bg-sky-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 cursor-pointer"
                >
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  <span>View Full Resume</span>
                </button>

                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-medium text-slate-100 whitespace-nowrap shrink-0 transition-colors hover:border-cyan-400/40 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                  <span>GitHub</span>
                  <ExternalLink
                    className="h-3 w-3 text-slate-400"
                    aria-hidden="true"
                  />
                </a>

                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-medium text-slate-100 whitespace-nowrap shrink-0 transition-colors hover:border-cyan-400/40 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                >
                  <Linkedin className="h-4 w-4" aria-hidden="true" />
                  <span>LinkedIn</span>
                  <ExternalLink
                    className="h-3 w-3 text-slate-400"
                    aria-hidden="true"
                  />
                </a>

                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-medium text-slate-100 whitespace-nowrap shrink-0 transition-colors hover:border-cyan-400/40 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Mail App</span>
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <SpotlightCard
              staggerIndex={1}
              className="glass-surface glass-surface-hover rounded-2xl p-6 sm:p-8"
            >
              {submittedValues ? (
                <div
                  data-testid="contact-confirmation"
                  className="py-4"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-emerald-400/30 bg-emerald-500/10 text-emerald-300">
                    <Check className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-display text-2xl font-bold text-white">
                    Message drafted for Archita
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    Thank you, {submittedValues.name}. Your note has been
                    recorded locally in this frontend preview—you can also send
                    it directly via your mail client below.
                  </p>

                  <div className="mt-6 rounded-xl border border-white/10 bg-white/[0.03] p-4 text-sm text-slate-300">
                    <p className="text-xs text-slate-400">
                      <span>From: {submittedValues.email}</span>
                      <span className="mx-1.5" aria-hidden="true">
                        ·
                      </span>
                      <span>Topic: {submittedValues.subject}</span>
                    </p>
                    <p className="mt-2 leading-relaxed text-slate-200">
                      {submittedValues.message}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <a
                      href={`mailto:${PROFILE.email}?subject=${encodeURIComponent(
                        submittedValues.subject
                      )}&body=${encodeURIComponent(
                        `Hi Archita,\n\n${submittedValues.message}\n\nBest,\n${submittedValues.name} (${submittedValues.email})`
                      )}`}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-sky-500 px-4 py-2 text-xs font-semibold text-slate-950 whitespace-nowrap shrink-0 transition-colors hover:bg-sky-400"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      <span>Open in Email App</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => setSubmittedValues(null)}
                      className="inline-flex min-h-[44px] items-center rounded-lg border border-white/15 bg-white/5 px-4 py-2 text-xs font-medium text-slate-200 whitespace-nowrap shrink-0 transition-colors hover:bg-white/10 cursor-pointer"
                    >
                      Send another message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-medium text-slate-200"
                      >
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        required
                        value={values.name}
                        onChange={(e) =>
                          setValues((prev) => ({
                            ...prev,
                            name: e.target.value,
                          }))
                        }
                        placeholder="Riya Sharma"
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={
                          errors.name ? 'contact-name-error' : undefined
                        }
                        className="mt-2 w-full rounded-lg border border-white/15 bg-white/[0.04] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-400/25"
                      />
                      {errors.name && (
                        <p
                          id="contact-name-error"
                          role="alert"
                          className="mt-1.5 text-xs text-rose-300"
                        >
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-medium text-slate-200"
                      >
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        value={values.email}
                        onChange={(e) =>
                          setValues((prev) => ({
                            ...prev,
                            email: e.target.value,
                          }))
                        }
                        placeholder="riya@example.com"
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={
                          errors.email ? 'contact-email-error' : undefined
                        }
                        className="mt-2 w-full rounded-lg border border-white/15 bg-white/[0.04] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-400/25"
                      />
                      {errors.email && (
                        <p
                          id="contact-email-error"
                          role="alert"
                          className="mt-1.5 text-xs text-rose-300"
                        >
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-xs font-medium text-slate-200"
                    >
                      Subject (optional)
                    </label>
                    <input
                      id="contact-subject"
                      name="subject"
                      type="text"
                      value={values.subject}
                      onChange={(e) =>
                        setValues((prev) => ({
                          ...prev,
                          subject: e.target.value,
                        }))
                      }
                      placeholder="Hackathon collaboration or GDGoC session"
                      aria-invalid={Boolean(errors.subject)}
                      aria-describedby={
                        errors.subject ? 'contact-subject-error' : undefined
                      }
                      className="mt-2 w-full rounded-lg border border-white/15 bg-white/[0.04] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-400/25"
                    />
                    {errors.subject && (
                      <p
                        id="contact-subject-error"
                        role="alert"
                        className="mt-1.5 text-xs text-rose-300"
                      >
                        {errors.subject}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-medium text-slate-200"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      required
                      value={values.message}
                      onChange={(e) =>
                        setValues((prev) => ({
                          ...prev,
                          message: e.target.value,
                        }))
                      }
                      placeholder="Tell me about what you are building or how we can collaborate..."
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={
                        errors.message ? 'contact-message-error' : undefined
                      }
                      className="mt-2 w-full rounded-lg border border-white/15 bg-white/[0.04] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-400/25"
                    />
                    {errors.message && (
                      <p
                        id="contact-message-error"
                        role="alert"
                        className="mt-1.5 text-xs text-rose-300"
                      >
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                    <p className="text-xs text-slate-400">
                      Frontend-only form · Validates locally with instant
                      email handoff.
                    </p>
                    <button
                      type="submit"
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-sky-500 px-5 py-2.5 text-sm font-semibold text-slate-950 whitespace-nowrap shrink-0 transition-colors hover:bg-sky-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 cursor-pointer"
                    >
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span>Send Message</span>
                    </button>
                  </div>
                </form>
              )}
            </SpotlightCard>
          </div>
        </div>
      </div>
    </section>
  );
}
