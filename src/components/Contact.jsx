
import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Mail,
  Linkedin,
  Github,
  Send,
  Plus,
  ArrowUpRight,
} from "lucide-react";
import { personalInfo } from "../data/socialLinks";

const contactLinks = [
  {
    label: "Email",
    value: personalInfo.email,
    href: `mailto:${personalInfo.email}`,
    Icon: Mail,
  },
  {
    label: "LinkedIn",
    value: "Himanshu Dhewle",
    href: personalInfo.socialLinks.linkedin,
    Icon: Linkedin,
  },
  {
    label: "GitHub",
    value: "himanshudhewle",
    href: personalInfo.socialLinks.github,
    Icon: Github,
  },
];

const easing = [0.22, 1, 0.36, 1];

export default function Contact() {
  const shouldReduceMotion = useReducedMotion();

  const sectionAnimation = shouldReduceMotion
    ? {}
    : {
      initial: { opacity: 0, y: 14 },
      whileInView: { opacity: 1, y: 0 },
      viewport: { once: true, margin: "-60px" },
      transition: { duration: 0.5, ease: easing },
    };

  return (
    <motion.section
      id="contact"
      {...sectionAnimation}
      className="space-panel relative z-10 border-t border-[#8B5CF6]/20 px-5 py-20 sm:px-8 md:px-12 md:py-28"
    >
      <div className="mx-auto flex max-w-[760px] flex-col items-center gap-10">
        {/* Main contact card */}
        <div className="w-full rounded-2xl border border-[#8B5CF6]/25 bg-[#090719]/85 p-6 text-center shadow-[0_16px_44px_rgba(0,0,0,0.25)] backdrop-blur-xl sm:p-8">
          <Plus
            size={18}
            className="mx-auto mb-5 text-[#A78BFA]"
          />

          <p className="section-kicker">Get in touch</p>

          <h2 className="section-title mt-4 text-4xl leading-[0.98] sm:text-5xl md:text-6xl">
            LET&apos;S WORK
            <br />
            TOGETHER
          </h2>

          <p className="body-copy mx-auto mt-6 max-w-[480px]">
            I&apos;m open to software development opportunities and
            collaborative projects. Let&apos;s connect and build something
            useful.
          </p>

          <a
            href={`mailto:${personalInfo.email}`}
            className="mt-7 inline-flex h-12 items-center gap-3 rounded-lg border border-[#A78BFA]/70 bg-gradient-to-r from-[#6D28D9] to-[#4F46E5] px-5 text-[11px] font-bold uppercase tracking-[0.12em] text-white shadow-[0_8px_24px_rgba(91,33,182,0.28)] transition-all duration-200 hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA] focus-visible:ring-offset-2 focus-visible:ring-offset-[#090719]"
          >
            Get In Touch
            <Send size={14} />
          </a>
        </div>

        {/* Contact links */}
        <div className="w-full">
          <p className="section-kicker mb-4 text-center">
            Contact links
          </p>

          <div className="space-y-3">
            {contactLinks.map(({ label, value, href, Icon }) => {
              const isExternal = href.startsWith("http");

              return (
                <a
                  key={label}
                  href={href}
                  target={isExternal ? "_blank" : undefined}
                  rel={isExternal ? "noopener noreferrer" : undefined}
                  aria-label={`${label}: ${value}`}
                  className="group flex items-center gap-4 rounded-xl border border-[#8B5CF6]/20 bg-[#090719]/80 p-4 shadow-[0_8px_24px_rgba(0,0,0,0.16)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#8B5CF6]/50 hover:bg-[#0D0A24]/95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA]"
                >
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-[#8B5CF6]/25 bg-[#8B5CF6]/10 text-zinc-300 transition-colors duration-200 group-hover:border-[#38BDF8]/70 group-hover:text-[#7DD3FC]">
                    <Icon size={16} />
                  </span>

                  <span className="min-w-0 flex-1 text-left">
                    <span className="block font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-zinc-400">
                      {label}
                    </span>

                    <span className="mt-1 block truncate text-sm font-medium text-zinc-200 transition-colors group-hover:text-white sm:text-[15px]">
                      {value}
                    </span>
                  </span>

                  <ArrowUpRight
                    size={17}
                    className="shrink-0 text-zinc-500 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#C4B5FD]"
                  />
                </a>
              );
            })}
          </div>
        </div>

        {/* Portfolio preview */}
        <div className="w-full">
          <div className="relative aspect-[16/7] overflow-hidden rounded-xl border border-[#8B5CF6]/25 bg-[#0A071A] shadow-[0_18px_48px_rgba(0,0,0,0.3)]">
            <img
              src="/projects/himanshuportfolio.webp"
              alt="Portfolio preview"
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover grayscale-[20%]"
            />

            <div className="absolute inset-x-0 bottom-0 bg-[#080718]/90 px-4 py-3 font-mono text-[10px] uppercase tracking-[0.12em] text-zinc-300 backdrop-blur-sm">
              Portfolio / Selected Work
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
