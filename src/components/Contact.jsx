import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Mail,
  Linkedin,
  Github,
  Send,
  ArrowUpRight,
  Instagram,
  LoaderCircle,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import { personalInfo } from '../data/socialLinks';
import { sendContactMessage } from '../utils/contactForm.js';

const contactLinks = [
  {
    label: 'Email',
    href: `mailto:${personalInfo.email}`,
    Icon: Mail,
    external: false,
  },
  {
    label: 'GitHub',
    href: personalInfo.socialLinks.github,
    Icon: Github,
    external: true,
  },
  {
    label: 'LinkedIn',
    href: personalInfo.socialLinks.linkedin,
    Icon: Linkedin,
    external: true,
  },
  {
    label: 'Instagram',
    href: personalInfo.socialLinks.instagram || null,
    Icon: Instagram,
    external: true,
  },
];

const easing = [0.22, 1, 0.36, 1];

const revealContainer = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.11, delayChildren: 0.08 },
  },
};

const revealItem = {
  hidden: { opacity: 0, y: 22, filter: 'blur(5px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.65, ease: easing },
  },
};

export default function Contact() {
  const shouldReduceMotion = useReducedMotion();
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [submission, setSubmission] = useState({ status: 'idle', message: '' });

  const sectionInitial = shouldReduceMotion ? false : 'hidden';
  const sectionWhileInView = shouldReduceMotion ? undefined : 'visible';

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    if (submission.status !== 'idle') {
      setSubmission({ status: 'idle', message: '' });
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (submission.status === 'sending') return;

    setSubmission({ status: 'sending', message: 'Sending your message...' });

    try {
      await sendContactMessage(form);
      setForm({ name: '', email: '', message: '' });
      setSubmission({
        status: 'success',
        message: 'Thanks! Your message has been sent successfully.',
      });
    } catch (error) {
      setSubmission({
        status: 'error',
        message:
          error?.message ||
          'Unable to send your message right now. Please email me directly instead.',
      });
    }
  };

  return (
    <motion.section
      id="contact"
      initial={sectionInitial}
      whileInView={sectionWhileInView}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.7, ease: easing }}
      className="relative z-10 overflow-hidden border-t border-white/10 bg-[#050411]/90 px-5 py-20 sm:px-8 md:px-12 md:py-24"
    >
      {!shouldReduceMotion && (
        <>
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute -left-32 top-24 h-72 w-72 rounded-full bg-[#8B5CF6]/10 blur-[100px]"
            animate={{ x: [0, 35, 0], y: [0, -20, 0], opacity: [0.45, 0.75, 0.45] }}
            transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute -right-28 bottom-0 h-80 w-80 rounded-full bg-[#38BDF8]/[0.08] blur-[110px]"
            animate={{ x: [0, -30, 0], y: [0, 18, 0], opacity: [0.35, 0.65, 0.35] }}
            transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
          />
        </>
      )}

      <div className="relative mx-auto max-w-7xl">
        {/* One rounded container for the complete Get in Touch section */}
        <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#090718]/85 p-5 shadow-[0_24px_80px_rgba(0,0,0,0.38)] backdrop-blur-xl sm:rounded-3xl sm:p-8 md:p-10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br from-[#8B5CF6]/[0.07] via-transparent to-[#38BDF8]/[0.05] sm:rounded-3xl"
          />
          <div className="relative z-10">
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, x: -18 }}
              whileInView={shouldReduceMotion ? undefined : { opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: easing }}
              className="mb-12 flex items-center gap-5 sm:mb-14"
            >
              <span className="font-mono text-lg font-bold tracking-[0.12em] text-[#A78BFA] sm:text-xl">
                04.
              </span>
              <h2 className="shrink-0 text-2xl font-semibold uppercase tracking-[0.08em] text-white sm:text-3xl">
                Get in Touch
              </h2>
              <div className="relative h-px flex-1 overflow-hidden bg-white/10">
                {!shouldReduceMotion && (
                  <motion.div
                    className="absolute inset-y-0 left-0 w-full origin-left bg-gradient-to-r from-[#8B5CF6] via-[#38BDF8]/60 to-transparent"
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.2, ease: easing }}
                  />
                )}
              </div>
            </motion.div>

            <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-14">
              {/* Introduction and animated contact-link cards */}
              <motion.div
                variants={revealContainer}
                initial={sectionInitial}
                whileInView={sectionWhileInView}
                viewport={{ once: true, amount: 0.15 }}
                className="flex flex-col"
              >
                <motion.h3
                  variants={shouldReduceMotion ? undefined : revealItem}
                  className="text-2xl font-semibold uppercase tracking-wide text-white sm:text-3xl"
                >
                  Let&apos;s Work Together
                </motion.h3>

                <motion.p
                  variants={shouldReduceMotion ? undefined : revealItem}
                  className="mt-5 max-w-xl text-sm leading-7 text-zinc-400 sm:text-base sm:leading-8"
                >
                  I&apos;m always open to discussing new ideas, software development opportunities,
                  collaborative projects, or learning experiences. Whether you want to build
                  something from scratch or simply have a quick chat, feel free to reach out.
                </motion.p>

                <motion.div variants={revealContainer} className="mt-7 space-y-3">
                  {contactLinks.map(({ label, href, Icon, external }, index) => {
                    const linkClass =
                      'group relative flex min-h-[62px] items-center gap-4 overflow-hidden rounded-xl border border-white/10 bg-gradient-to-r from-white/[0.045] to-white/[0.015] px-4 py-3 shadow-[0_8px_28px_rgba(0,0,0,0.12)] transition-colors duration-300 hover:border-[#A78BFA]/50 hover:from-[#8B5CF6]/[0.10] hover:to-[#38BDF8]/[0.035] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA]';

                    const content = (
                      <>
                        <span className="pointer-events-none absolute inset-y-0 left-0 w-1 origin-bottom scale-y-0 bg-gradient-to-b from-[#A78BFA] to-[#38BDF8] transition-transform duration-300 group-hover:scale-y-100" />
                        <motion.span
                          className="grid size-9 shrink-0 place-items-center rounded-lg border border-white/10 bg-white/[0.045] text-zinc-400 transition-colors duration-300 group-hover:border-[#A78BFA]/30 group-hover:text-[#C4B5FD]"
                          whileHover={shouldReduceMotion ? undefined : { rotate: -8, scale: 1.08 }}
                          transition={{ type: 'spring', stiffness: 300, damping: 16 }}
                        >
                          <Icon size={18} />
                        </motion.span>
                        <span className="min-w-0 flex-1 truncate text-sm font-medium text-zinc-300 transition-colors group-hover:text-white sm:text-base">
                          {label}
                        </span>
                        {href ? (
                          <ArrowUpRight
                            size={17}
                            className="shrink-0 text-zinc-600 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#C4B5FD]"
                          />
                        ) : (
                          <span className="shrink-0 rounded-full border border-white/10 px-2 py-1 text-[10px] uppercase tracking-wider text-zinc-500">
                            Coming soon
                          </span>
                        )}
                        <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/[0.035] to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                      </>
                    );

                    return (
                      <motion.div
                        key={label}
                        variants={shouldReduceMotion ? undefined : revealItem}
                        whileHover={
                          shouldReduceMotion || !href ? undefined : { y: -4, scale: 1.012 }
                        }
                        whileTap={shouldReduceMotion || !href ? undefined : { scale: 0.99 }}
                        transition={{ duration: 0.22, ease: easing }}
                      >
                        {href ? (
                          <a
                            href={href}
                            target={external ? '_blank' : undefined}
                            rel={external ? 'noopener noreferrer' : undefined}
                            aria-label={
                              label === 'Email'
                                ? `Email ${personalInfo.email}`
                                : `Open ${label} profile`
                            }
                            className={linkClass}
                          >
                            {content}
                          </a>
                        ) : (
                          <div
                            className={`${linkClass} cursor-not-allowed opacity-65`}
                            aria-label="Instagram profile link not configured"
                          >
                            {content}
                          </div>
                        )}
                      </motion.div>
                    );
                  })}
                </motion.div>
              </motion.div>

              {/* Animated contact form card */}
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, y: 30, scale: 0.985 }}
                whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.75, delay: 0.12, ease: easing }}
                className="relative"
              >
                <div className="pointer-events-none absolute -inset-px rounded-2xl bg-gradient-to-br from-[#8B5CF6]/25 via-transparent to-[#38BDF8]/20 opacity-70 blur-sm" />
                <form
                  onSubmit={handleSubmit}
                  aria-busy={submission.status === 'sending'}
                  className="relative rounded-2xl border border-white/10 bg-[#090718]/90 p-5 shadow-[0_22px_70px_rgba(0,0,0,0.35)] backdrop-blur-xl sm:p-8"
                >
                  <div className="mb-7 flex items-center justify-between gap-4">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#A78BFA]">
                        Send a message
                      </p>
                      <p className="mt-1 text-sm text-zinc-500">I&apos;ll get back to you soon.</p>
                    </div>
                    <motion.span
                      aria-hidden="true"
                      className="size-2 rounded-full bg-emerald-400 shadow-[0_0_14px_rgba(52,211,153,0.7)]"
                      animate={
                        shouldReduceMotion
                          ? undefined
                          : { opacity: [0.45, 1, 0.45], scale: [0.9, 1.15, 0.9] }
                      }
                      transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                    />
                  </div>

                  <div className="space-y-6">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-2 block text-xs font-semibold uppercase tracking-[0.12em] text-zinc-400"
                      >
                        Name
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        placeholder="Your name"
                        value={form.name}
                        onChange={handleChange}
                        maxLength={100}
                        required
                        className="h-14 w-full rounded-lg border border-white/10 bg-[#080718] px-4 text-sm text-white outline-none transition-all duration-300 placeholder:text-zinc-600 hover:border-white/20 focus:border-[#A78BFA]/70 focus:ring-2 focus:ring-[#8B5CF6]/15"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="mb-2 block text-xs font-semibold uppercase tracking-[0.12em] text-zinc-400"
                      >
                        Email
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        placeholder="your.email@example.com"
                        value={form.email}
                        onChange={handleChange}
                        maxLength={254}
                        required
                        className="h-14 w-full rounded-lg border border-white/10 bg-[#080718] px-4 text-sm text-white outline-none transition-all duration-300 placeholder:text-zinc-600 hover:border-white/20 focus:border-[#A78BFA]/70 focus:ring-2 focus:ring-[#8B5CF6]/15"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="mb-2 block text-xs font-semibold uppercase tracking-[0.12em] text-zinc-400"
                      >
                        Message
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        rows={5}
                        placeholder="Tell me about your project..."
                        value={form.message}
                        onChange={handleChange}
                        maxLength={5000}
                        required
                        className="w-full resize-y rounded-lg border border-white/10 bg-[#080718] px-4 py-4 text-sm text-white outline-none transition-all duration-300 placeholder:text-zinc-600 hover:border-white/20 focus:border-[#A78BFA]/70 focus:ring-2 focus:ring-[#8B5CF6]/15"
                      />
                    </div>

                    <motion.button
                      type="submit"
                      disabled={submission.status === 'sending'}
                      whileHover={
                        shouldReduceMotion || submission.status === 'sending'
                          ? undefined
                          : { y: -2, scale: 1.01 }
                      }
                      whileTap={
                        shouldReduceMotion || submission.status === 'sending'
                          ? undefined
                          : { scale: 0.985 }
                      }
                      className="flex h-14 w-full items-center justify-center gap-3 rounded-full bg-gradient-to-r from-[#7C3AED] to-[#4F46E5] px-6 text-sm font-bold uppercase tracking-[0.08em] text-white shadow-[0_8px_28px_rgba(109,40,217,0.25)] transition-shadow duration-300 hover:shadow-[0_12px_38px_rgba(56,189,248,0.22)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C4B5FD] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080718] disabled:cursor-not-allowed disabled:opacity-70"
                    >
                      {submission.status === 'sending' ? (
                        <LoaderCircle size={17} className="animate-spin" />
                      ) : submission.status === 'success' ? (
                        <CheckCircle2 size={17} />
                      ) : (
                        <Send size={16} />
                      )}
                      {submission.status === 'sending' ? 'Sending...' : 'Send Message'}
                    </motion.button>

                    {submission.message && (
                      <motion.p
                        key={submission.status}
                        initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        role="status"
                        aria-live="polite"
                        className={`flex items-center justify-center gap-2 text-center text-sm leading-6 ${
                          submission.status === 'success'
                            ? 'text-emerald-400'
                            : submission.status === 'error'
                              ? 'text-red-400'
                              : 'text-zinc-400'
                        }`}
                      >
                        {submission.status === 'success' && <CheckCircle2 size={16} />}
                        {submission.status === 'error' && <AlertCircle size={16} />}
                        {submission.message}
                      </motion.p>
                    )}

                    <p className="text-center text-xs leading-5 text-zinc-500">
                      Your message will be sent directly to my email address.
                    </p>
                  </div>
                </form>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
