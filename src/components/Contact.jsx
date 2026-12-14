import { useState } from 'react';
import { motion } from 'framer-motion';
import { AlertCircle, CheckCircle2, Github, Linkedin, Mail, MapPin, Send, User } from 'lucide-react';
import { contactConfig, personalInfo } from '../data/portfolio';
import MagneticButton from './MagneticButton';

export default function Contact({ reducedMotion }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: '', message: '' });
  const [submitting, setSubmitting] = useState(false);

  const validate = () => {
    const nextErrors = {};
    if (!formData.name.trim()) nextErrors.name = 'Please enter your name.';
    if (!formData.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.subject.trim()) nextErrors.subject = 'Please add a subject.';
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      nextErrors.message = 'Message must be at least 10 characters.';
    }
    return nextErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: '', message: '' });

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus({
        type: 'error',
        message: 'Please fix the highlighted fields before continuing.',
      });
      return;
    }

    if (!contactConfig.formEndpoint) {
      setStatus({
        type: 'info',
        message: `Form backend is not configured yet. Please email me directly at ${personalInfo.email} or set contactConfig.formEndpoint in src/data/portfolio.js.`,
      });
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch(contactConfig.formEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error('Request failed');
      }

      setFormData({ name: '', email: '', subject: '', message: '' });
      setStatus({
        type: 'success',
        message: 'Message sent successfully! I will get back to you soon.',
      });
    } catch {
      setStatus({
        type: 'error',
        message: `Unable to send via form endpoint right now. You can reach me directly at ${personalInfo.email}.`,
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div data-gsap="reveal" className="mb-14 max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#C084FC]">
            10 // Get In Touch
          </p>
          <h2 className="font-display mt-3 text-4xl font-bold tracking-tight text-white sm:text-5xl">
            {contactConfig.heading}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
            {contactConfig.subheading}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Contact Details Column */}
          <div data-gsap="reveal" className="space-y-4 lg:col-span-5">
            <div className="glass-panel rounded-3xl p-6 sm:p-8">
              <h3 className="font-display text-xl font-bold text-white">Direct Details</h3>
              <div className="mt-6 space-y-5">
                <div className="flex items-center gap-3.5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#9B5CFF]/15 text-[#C084FC]">
                    <User className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs text-[#A1A1AA]">Name</p>
                    <p className="text-sm font-medium text-white">{personalInfo.name}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3.5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#9B5CFF]/15 text-[#C084FC]">
                    <MapPin className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs text-[#A1A1AA]">Location</p>
                    <p className="text-sm font-medium text-white">{personalInfo.location}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3.5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#9B5CFF]/15 text-[#C084FC]">
                    <Mail className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs text-[#A1A1AA]">Email</p>
                    <a
                      href={`mailto:${personalInfo.email}`}
                      className="text-sm font-medium text-white transition-colors hover:text-[#C084FC]"
                    >
                      {personalInfo.email}
                    </a>
                  </div>
                </div>
              </div>

              <div className="mt-8 border-t border-white/10 pt-6">
                <p className="font-mono text-xs uppercase tracking-widest text-[#A1A1AA]">
                  Social Profiles
                </p>
                <div className="mt-3 flex flex-wrap gap-3">
                  <a
                    href={personalInfo.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2 text-xs font-medium text-white transition-colors hover:border-[#9B5CFF]/60"
                  >
                    <Github className="h-4 w-4 text-[#C084FC]" />
                    <span>GitHub ({personalInfo.githubUsername})</span>
                  </a>

                  {personalInfo.linkedinUrl ? (
                    <a
                      href={personalInfo.linkedinUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2 text-xs font-medium text-white transition-colors hover:border-[#9B5CFF]/60"
                    >
                      <Linkedin className="h-4 w-4 text-[#C084FC]" />
                      <span>LinkedIn ({personalInfo.linkedinDisplayName})</span>
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-2 rounded-xl border border-dashed border-white/15 bg-white/[0.02] px-4 py-2 text-xs text-[#A1A1AA]">
                      <Linkedin className="h-4 w-4 text-[#C084FC]" />
                      <span>LinkedIn: {personalInfo.linkedinDisplayName} (URL Editable)</span>
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form Column */}
          <motion.form
            data-gsap="reveal"
            onSubmit={handleSubmit}
            noValidate
            className="purple-border-glow glass-panel rounded-3xl p-6 sm:p-8 lg:col-span-7"
          >
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-name" className="block text-xs font-medium text-[#D4D4D8]">
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  aria-invalid={Boolean(errors.name)}
                  className="mt-2 w-full rounded-xl border border-white/10 bg-[#11101A]/90 px-4 py-3 text-sm text-white placeholder-[#A1A1AA]/50 transition-all focus:border-[#9B5CFF] focus:outline-none focus:ring-2 focus:ring-[#9B5CFF]/30"
                />
                {errors.name && <p className="mt-1.5 text-xs text-rose-400">{errors.name}</p>}
              </div>

              <div>
                <label htmlFor="contact-email" className="block text-xs font-medium text-[#D4D4D8]">
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  aria-invalid={Boolean(errors.email)}
                  className="mt-2 w-full rounded-xl border border-white/10 bg-[#11101A]/90 px-4 py-3 text-sm text-white placeholder-[#A1A1AA]/50 transition-all focus:border-[#9B5CFF] focus:outline-none focus:ring-2 focus:ring-[#9B5CFF]/30"
                />
                {errors.email && <p className="mt-1.5 text-xs text-rose-400">{errors.email}</p>}
              </div>
            </div>

            <div className="mt-5">
              <label htmlFor="contact-subject" className="block text-xs font-medium text-[#D4D4D8]">
                Subject
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                value={formData.subject}
                onChange={handleChange}
                placeholder="Project idea, collaboration, or hello"
                aria-invalid={Boolean(errors.subject)}
                className="mt-2 w-full rounded-xl border border-white/10 bg-[#11101A]/90 px-4 py-3 text-sm text-white placeholder-[#A1A1AA]/50 transition-all focus:border-[#9B5CFF] focus:outline-none focus:ring-2 focus:ring-[#9B5CFF]/30"
              />
              {errors.subject && <p className="mt-1.5 text-xs text-rose-400">{errors.subject}</p>}
            </div>

            <div className="mt-5">
              <label htmlFor="contact-message" className="block text-xs font-medium text-[#D4D4D8]">
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell me about your idea or message..."
                aria-invalid={Boolean(errors.message)}
                className="mt-2 w-full resize-none rounded-xl border border-white/10 bg-[#11101A]/90 px-4 py-3 text-sm text-white placeholder-[#A1A1AA]/50 transition-all focus:border-[#9B5CFF] focus:outline-none focus:ring-2 focus:ring-[#9B5CFF]/30"
              />
              {errors.message && <p className="mt-1.5 text-xs text-rose-400">{errors.message}</p>}
            </div>

            {status.message && (
              <div
                role="status"
                className={`mt-5 flex items-start gap-2.5 rounded-xl border px-4 py-3 text-xs ${
                  status.type === 'success'
                    ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-200'
                    : status.type === 'error'
                    ? 'border-rose-500/40 bg-rose-500/10 text-rose-200'
                    : 'border-[#9B5CFF]/40 bg-[#9B5CFF]/15 text-[#E9D5FF]'
                }`}
              >
                {status.type === 'success' ? (
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                ) : (
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                )}
                <span>{status.message}</span>
              </div>
            )}

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <MagneticButton
                type="submit"
                disabled={submitting}
                reducedMotion={reducedMotion}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#9B5CFF] to-[#7C3AED] px-6 py-3 text-sm font-semibold text-white shadow-[0_0_24px_-6px_rgba(155,92,255,0.8)] disabled:opacity-60"
              >
                <Send className="h-4 w-4" />
                <span>{submitting ? 'Sending...' : 'Send Message'}</span>
              </MagneticButton>

              <a
                href={`mailto:${personalInfo.email}?subject=${encodeURIComponent(
                  formData.subject || 'Portfolio Inquiry'
                )}`}
                className="text-xs font-medium text-[#C084FC] underline-offset-4 hover:underline"
              >
                Or open in email client
              </a>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
