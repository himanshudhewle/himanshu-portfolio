import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Code2,
  GraduationCap,
  Github,
  Heart,
  Linkedin,
  Mail,
  MapPin,
  Instagram,
} from 'lucide-react';

import { personalInfo } from '../data/socialLinks';
import { projectsData } from '../data/projects';

// Safely handle missing portfolio information.
const profile = personalInfo ?? {};
const profileSocialLinks = profile.socialLinks ?? {};

const quickLinks = [
  ['Home', '#home'],
  ['About', '#about'],
  ['Skills', '#skills'],
  ['Projects', '#projects'],
  ['Approach', '#approach'],
  ['Education', '#education'],
  ['Contact', '#contact'],
];

// Social media links.
const socialLinks = [
  {
    label: 'GitHub',
    href: profileSocialLinks.github,
    Icon: Github,
  },
  {
    label: 'LinkedIn',
    href: profileSocialLinks.linkedin,
    Icon: Linkedin,
  },
  {
    label: 'Email',
    href: profile.email ? `mailto:${profile.email}` : undefined,
    Icon: Mail,
  },
  {
    label: 'Instagram',
    href: profileSocialLinks.instagram,
    Icon: Instagram,
  },
];

// Display only valid social links.
const validSocialLinks = socialLinks.filter(
  ({ href }) => typeof href === 'string' && href.trim().length > 0
);

// Safely filter GitHub projects.
const selectedProjects = (Array.isArray(projectsData) ? projectsData : []).filter(
  (project) =>
    typeof project?.githubUrl === 'string' && /^https:\/\/github\.com\//i.test(project.githubUrl)
);

const easing = [0.22, 1, 0.36, 1];

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const shouldReduceMotion = useReducedMotion();

  const footerAnimation = shouldReduceMotion
    ? {}
    : {
        initial: { opacity: 0, y: 12 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true },
        transition: { duration: 0.45, ease: easing },
      };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: shouldReduceMotion ? 'instant' : 'smooth',
    });
  };

  return (
    <motion.footer
      {...footerAnimation}
      className="space-panel relative z-10 isolate overflow-hidden border-t border-[#8B5CF6]/20 px-5 pb-5 pt-20 sm:px-8 md:px-12 md:pt-24"
    >
      {/* Decorative wave */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-20 overflow-hidden"
        aria-hidden="true"
      >
        <svg className="h-full w-full" viewBox="0 0 1440 96" preserveAspectRatio="none" fill="none">
          <defs>
            <linearGradient
              id="footer-wave-gradient"
              x1="0"
              y1="0"
              x2="1440"
              y2="0"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#8B5CF6" />
              <stop offset=".52" stopColor="#38BDF8" />
              <stop offset="1" stopColor="#8B5CF6" />
            </linearGradient>
          </defs>

          <path
            d="M0 78C150 0 220 0 370 38S600 92 750 48 980 4 1130 38 1320 90 1440 24"
            stroke="url(#footer-wave-gradient)"
            strokeWidth="2"
            opacity=".85"
          />

          <path
            d="M0 78C150 0 220 0 370 38S600 92 750 48 980 4 1130 38 1320 90 1440 24"
            stroke="url(#footer-wave-gradient)"
            strokeWidth="9"
            opacity=".18"
          />
        </svg>
      </div>

      {/* Background glow */}
      <div
        className="pointer-events-none absolute -left-20 top-8 h-64 w-64 rounded-full bg-[#6D28D9]/10 blur-[100px]"
        aria-hidden="true"
      />

      <div
        className="pointer-events-none absolute -right-20 top-8 h-64 w-64 rounded-full bg-[#0891B2]/10 blur-[100px]"
        aria-hidden="true"
      />

      {/* Footer content */}
      <div className="footer-grid relative mx-auto max-w-[1500px] gap-4">
        {/* Profile */}
        <section className="rounded-2xl border border-[#8B5CF6]/30 bg-[#090719]/75 p-5 shadow-[0_16px_40px_rgba(0,0,0,0.2)] backdrop-blur-xl sm:p-6">
          <div className="flex items-center gap-3">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-[#8B5CF6]/40 bg-gradient-to-br from-[#8B5CF6]/20 to-[#38BDF8]/10 text-[#C4B5FD] shadow-[0_0_24px_rgba(139,92,246,0.15)]">
              <Code2 size={26} />
            </span>

            <div className="min-w-0">
              <p className="text-lg font-bold tracking-[-0.03em] text-white sm:text-xl">
                Himanshu <span className="text-gradient-purple-cyan">Dhewle</span>
              </p>

              <p className="mt-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-zinc-400 sm:text-[11px]">
                Software Engineer
              </p>
            </div>
          </div>

          <p className="mt-5 text-sm leading-6 text-zinc-300">
            B.Tech graduate in Artificial Intelligence &amp; Data Science, passionate about building
            useful, user-focused software.
          </p>

          {/* Social links */}
          <div className="mt-5 flex flex-wrap gap-2">
            {validSocialLinks.map(({ label, href, Icon }) => {
              const safeHref = href.trim();
              const isExternal = /^https?:\/\//i.test(safeHref);

              return (
                <a
                  key={label}
                  href={safeHref}
                  target={isExternal ? '_blank' : undefined}
                  rel={isExternal ? 'noopener noreferrer' : undefined}
                  aria-label={label}
                  className="grid h-10 w-10 place-items-center rounded-xl border border-[#8B5CF6]/30 bg-white/[0.03] text-zinc-300 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#38BDF8]/60 hover:bg-[#8B5CF6]/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA]"
                >
                  <Icon size={17} />
                </a>
              );
            })}
          </div>
        </section>

        {/* Quick Links */}
        <section className="rounded-2xl border border-[#8B5CF6]/30 bg-[#090719]/75 p-5 shadow-[0_16px_40px_rgba(0,0,0,0.2)] backdrop-blur-xl sm:p-6">
          <h2 className="flex items-center gap-2.5 text-lg font-bold tracking-[-0.02em] text-white">
            <ArrowRight size={19} className="text-[#C084FC]" />
            Quick Links
          </h2>

          <div className="mt-3 h-px bg-gradient-to-r from-[#D946EF] via-[#8B5CF6]/40 to-transparent" />

          <nav
            className="mt-3 grid grid-cols-2 gap-x-3 gap-y-1 xl:grid-cols-1"
            aria-label="Footer navigation"
          >
            {quickLinks.map(([label, href]) => (
              <a
                key={href}
                href={href}
                className="group flex items-center gap-2.5 rounded-lg px-2 py-1.5 text-sm text-zinc-300 transition-colors hover:bg-white/[0.04] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA]"
              >
                <span className="h-1 w-1 rounded-full bg-[#8B5CF6]/80 transition-all group-hover:scale-150 group-hover:bg-[#38BDF8]" />
                {label}
              </a>
            ))}
          </nav>
        </section>

        {/* Selected Projects */}
        <section className="rounded-2xl border border-[#8B5CF6]/30 bg-[#090719]/75 p-5 shadow-[0_16px_40px_rgba(0,0,0,0.2)] backdrop-blur-xl sm:p-6">
          <h2 className="flex items-center gap-2.5 text-lg font-bold tracking-[-0.02em] text-white">
            <Code2 size={20} className="text-[#C084FC]" />
            Selected Projects
          </h2>

          <div className="mt-3 h-px bg-gradient-to-r from-[#D946EF] via-[#8B5CF6]/40 to-transparent" />

          <ul className="mt-2">
            {selectedProjects.map((project) => (
              <li
                key={project.id ?? project.githubUrl}
                className="border-b border-white/[0.07] last:border-0"
              >
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-3 py-2.5 text-sm text-zinc-300 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA]"
                >
                  <span className="min-w-0 truncate">{project.shortTitle || 'View Project'}</span>

                  <ArrowUpRight
                    size={15}
                    className="shrink-0 text-zinc-500 transition-colors group-hover:text-[#7DD3FC]"
                  />
                </a>
              </li>
            ))}
          </ul>
        </section>

        {/* Contact Information */}
        <section className="rounded-2xl border border-[#8B5CF6]/30 bg-[#090719]/75 p-5 shadow-[0_16px_40px_rgba(0,0,0,0.2)] backdrop-blur-xl sm:p-6">
          <h2 className="flex items-center gap-2.5 text-lg font-bold tracking-[-0.02em] text-white">
            <Mail size={20} className="text-[#C084FC]" />
            Connect with Me
          </h2>

          <div className="mt-3 h-px bg-gradient-to-r from-[#D946EF] via-[#8B5CF6]/40 to-transparent" />

          {profile.email && (
            <a
              href={`mailto:${profile.email}`}
              className="mt-4 flex items-center gap-3 text-sm text-zinc-300 transition-colors hover:text-white"
            >
              <Mail size={17} className="shrink-0 text-[#C4B5FD]" />
              <span className="truncate">{profile.email}</span>
            </a>
          )}

          {profile.location && (
            <p className="mt-4 flex items-center gap-3 text-sm text-zinc-300">
              <MapPin size={17} className="shrink-0 text-[#C4B5FD]" />
              {profile.location}
            </p>
          )}

          {profile.graduationYear && (
            <p className="mt-4 flex items-center gap-3 text-sm text-zinc-300">
              <GraduationCap size={18} className="shrink-0 text-[#C4B5FD]" />
              Class of {profile.graduationYear}
            </p>
          )}

          {profile.email && (
            <a
              href={`mailto:${profile.email}`}
              className="mt-6 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full border border-[#A78BFA]/50 bg-gradient-to-r from-[#7C3AED] via-[#4F46E5] to-[#0891B2] px-4 py-2 text-sm font-semibold text-white shadow-[0_8px_24px_rgba(91,33,182,0.25)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_28px_rgba(56,189,248,0.2)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA]"
            >
              <Mail size={16} />
              Get in Touch
              <ArrowRight size={16} />
            </a>
          )}
        </section>
      </div>

      {/* Copyright and Back to Top */}
      <div className="relative mx-auto mt-6 flex max-w-[1500px] flex-col gap-3 border-t border-white/10 pt-4 text-center sm:flex-row sm:items-center sm:justify-between sm:text-left">
        <p className="text-xs text-zinc-400">
          © {currentYear} Himanshu Dhewle. All rights reserved.
        </p>

        <p className="inline-flex items-center justify-center gap-1.5 text-xs text-zinc-400">
          Built with
          <Heart size={13} className="fill-[#D946EF] text-[#D946EF]" aria-label="love" />
          using React
        </p>

        <button
          type="button"
          onClick={scrollToTop}
          className="absolute -top-14 right-0 grid h-10 w-10 place-items-center rounded-xl border border-[#C084FC]/60 bg-[#130B2A]/90 text-[#DDD6FE] shadow-[0_0_20px_rgba(139,92,246,0.15)] transition-all duration-200 hover:-translate-y-1 hover:border-[#38BDF8]/70 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA] sm:static sm:shrink-0"
          aria-label="Back to top"
          title="Back to top"
        >
          <ArrowUp size={17} />
        </button>
      </div>
    </motion.footer>
  );
}
