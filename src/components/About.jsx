import { motion, useReducedMotion } from 'framer-motion';
import {
  GraduationCap,
  Download,
  CheckCircle2,
  Sparkles,
  Code2,
  Brain,
  Globe,
  MapPin,
  Laptop,
  Target,
  Send,
} from 'lucide-react';

import profileProfessional from '../assets/projects/profile-professional.jpg';

const highlights = [
  { icon: Code2, label: 'Java Full Stack', color: '#A78BFA' },
  { icon: Brain, label: 'AI & Machine Learning', color: '#22D3EE' },
  { icon: Globe, label: 'Modern Web Technologies', color: '#E879F9' },
];

const competencies = [
  'Clean Object-Oriented Architecture',
  'Full Stack Web Application Design',
  'Machine Learning & Predictive Modeling',
  'Relational & NoSQL Database Systems',
];

const profileDetails = [
  {
    icon: GraduationCap,
    title: 'B.Tech',
    subtitle: 'AI & Data Science',
    color: '#A78BFA',
  },
  {
    icon: MapPin,
    title: 'Location',
    subtitle: 'Maharashtra, India',
    color: '#22D3EE',
  },
  {
    icon: Laptop,
    title: 'Opportunities',
    subtitle: 'Open to Opportunities',
    color: '#60A5FA',
  },
  {
    icon: Target,
    title: 'Primary Focus',
    subtitle: 'Full Stack Development',
    color: '#E879F9',
  },
];

export default function About() {
  const shouldReduceMotion = useReducedMotion();

  const reveal = {
    initial: shouldReduceMotion ? false : { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.15 },
    transition: {
      duration: shouldReduceMotion ? 0 : 0.65,
      ease: 'easeOut',
    },
  };

  return (
    <section
      id="about-me"
      className="space-panel relative isolate overflow-hidden border-t border-white/10 bg-[#050411]/90 px-5 py-16 sm:px-8 md:px-12 md:py-24"
    >
      {/* Ambient purple and cyan lighting, matched to the site palette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-br from-[#8B5CF6]/[0.07] via-transparent to-[#38BDF8]/[0.05]"
      />

      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-24 -z-10 h-72 w-72 rounded-full bg-[#8B5CF6]/10 blur-[100px]"
        animate={
          shouldReduceMotion ? undefined : { x: [0, 35, 0], y: [0, 24, 0], scale: [1, 1.12, 1] }
        }
        transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
      />

      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -right-28 bottom-0 -z-10 h-80 w-80 rounded-full bg-[#38BDF8]/[0.08] blur-[110px]"
        animate={
          shouldReduceMotion ? undefined : { x: [0, -28, 0], y: [0, -22, 0], scale: [1, 1.1, 1] }
        }
        transition={{ duration: 19, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div className="relative z-10 mx-auto w-full max-w-[1280px]">
        {/* Section Heading */}
        <motion.div {...reveal} className="mx-auto mb-10 max-w-3xl text-center md:mb-12">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#8B5CF6]/30 bg-[#100D27]/65 px-4 py-2 font-mono text-xs uppercase tracking-[0.18em] text-[#C4B5FD] backdrop-blur-xl">
            <Sparkles className="h-4 w-4" />
            About Me
          </div>

          <h2 className="text-4xl font-black tracking-tight text-white sm:text-5xl md:text-6xl">
            A Little{' '}
            <span className="bg-gradient-to-r from-[#A78BFA] via-[#818CF8] to-[#22D3EE] bg-clip-text text-transparent">
              About Me
            </span>
          </h2>

          <p className="mt-4 font-serif text-base italic text-zinc-300 sm:text-lg">
            Who I am, what I do, and what drives me.
          </p>
        </motion.div>

        {/* Main Profile Card */}
        <motion.div
          {...reveal}
          whileHover={shouldReduceMotion ? undefined : { y: -4 }}
          className="group relative rounded-[28px] p-[1px] shadow-[0_20px_80px_rgba(0,0,0,0.3)]"
          style={{ willChange: 'transform, opacity' }}
        >
          {/* Gradient Border */}
          <div
            aria-hidden="true"
            className="absolute inset-0 rounded-[28px] bg-gradient-to-br from-[#A855F7]/75 via-[#6366F1]/30 to-[#22D3EE]/70 opacity-80 transition-opacity duration-500 group-hover:opacity-100"
          />

          {/* Glass Card */}
          <div className="relative grid overflow-hidden rounded-[24px] border border-white/10 bg-[#090718]/85 p-4 shadow-[0_20px_60px_rgba(0,0,0,0.28)] backdrop-blur-xl sm:p-5 lg:grid-cols-12 lg:items-center lg:gap-8 lg:p-6">
            {/* Left Column: Image and Buttons */}
            <div className="relative mx-auto flex w-full flex-col items-center lg:col-span-4">
              {/* Professional Image */}
              <div className="group/image relative aspect-[4/5] w-full max-w-[320px] overflow-hidden rounded-[22px] border border-[#A78BFA]/30 bg-[#100D27]/80 sm:max-w-[340px]">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-[#080718]/90 via-transparent to-[#8B5CF6]/10"
                />

                <img
                  src={profileProfessional}
                  alt="Himanshu Dhewle - Professional Portrait"
                  className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover/image:scale-[1.04]"
                  style={{ filter: 'brightness(1.05) contrast(1.04)' }}
                  loading="lazy"
                  decoding="async"
                />

                {/* Profile Identity */}
                <div className="absolute inset-x-3 bottom-3 z-20 rounded-xl border border-white/15 bg-[#080718]/75 p-3 backdrop-blur-xl">
                  <div className="mb-1 flex items-center gap-2">
                    <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                    <span className="text-sm font-bold text-white">Himanshu Dhewle</span>
                  </div>

                  <p className="text-xs text-zinc-300">B.Tech AI & Data Science · Class of 2026</p>
                </div>
              </div>

              {/* Buttons Below Image */}
              <div className="mt-4 flex w-full max-w-[320px] flex-col gap-2.5 sm:max-w-[340px]">
                <a
                  href="#contact"
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#8B5CF6] via-[#6366F1] to-[#0891B2] px-5 py-2.5 text-sm font-bold text-white shadow-[0_8px_28px_rgba(139,92,246,0.25)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_35px_rgba(34,211,238,0.3)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE]"
                >
                  <Send className="h-4 w-4" />
                  Get in Touch
                </a>

                <a
                  href="/Himanshu_Dhewle_Resume.pdf"
                  download="Himanshu_Dhewle_Resume.pdf"
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-[#A78BFA]/60 bg-white/[0.035] px-5 py-2.5 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:border-[#22D3EE]/70 hover:bg-[#22D3EE]/[0.08] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE]"
                >
                  <Download className="h-4 w-4 text-[#C4B5FD]" />
                  Download Resume
                </a>
              </div>
            </div>

            {/* Right Column: Profile Information */}
            <div className="flex min-w-0 flex-col justify-center py-4 lg:col-span-8 lg:py-1">
              {/* Introduction */}
              <div className="mb-3">
                <p className="mb-1.5 text-lg font-bold text-[#C084FC]">Hello, I'm</p>

                <h3 className="text-3xl font-black tracking-tight text-white sm:text-4xl md:text-5xl">
                  Himanshu{' '}
                  <span className="bg-gradient-to-r from-[#A78BFA] to-[#22D3EE] bg-clip-text text-transparent">
                    Dhewle
                  </span>
                </h3>

                <div className="mt-2 flex items-center gap-2 text-sm font-medium text-zinc-300">
                  <Code2 className="h-5 w-5 shrink-0 text-[#A78BFA]" />
                  Software Engineer · Fresher
                </div>
              </div>

              {/* Bio */}
              <div className="mb-4 space-y-2 text-sm leading-6 text-zinc-300">
                <p>
                  I am <strong className="text-white">Himanshu Dhewle</strong>, a B.Tech graduate
                  (2026) in{' '}
                  <strong className="text-[#22D3EE]">
                    Artificial Intelligence and Data Science
                  </strong>{' '}
                  from{' '}
                  <strong className="text-white">
                    Priyadarshini College of Engineering, Nagpur
                  </strong>
                  .
                </p>

                <p>
                  My core focus is{' '}
                  <strong className="text-[#C4B5FD]">Java Full Stack Development</strong> and
                  software engineering — building practical, scalable applications from backend
                  architecture to modern frontend interfaces.
                </p>

                <p>
                  I enjoy turning ideas into working digital products, exploring new technologies,
                  and continuously improving my problem-solving skills through hands-on development.
                </p>

                <p className="text-zinc-400">
                  I believe in learning by building — every project is an opportunity to grow
                  technically and creatively.
                </p>
              </div>

              {/* Information Cards */}
              <div className="mb-4 grid grid-cols-2 gap-2">
                {profileDetails.map(({ icon: Icon, title, subtitle, color }) => (
                  <div
                    key={title}
                    className="flex min-h-[60px] min-w-0 items-center gap-2.5 rounded-xl border border-white/[0.08] bg-black/40 p-2.5 transition-all duration-300 hover:-translate-y-1 hover:border-[#8B5CF6]/40 hover:bg-[#8B5CF6]/[0.08] sm:p-3"
                  >
                    <div
                      className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-white/10 bg-[#100D27]/80"
                      style={{ color }}
                    >
                      <Icon className="h-4 w-4" />
                    </div>

                    <div className="min-w-0">
                      <h4 className="text-sm font-bold text-white">{title}</h4>
                      <p className="mt-0.5 break-words text-[11px] leading-4 text-zinc-400 sm:text-xs">
                        {subtitle}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Areas of Interest */}
              <div className="mb-4">
                <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-zinc-500">
                  Areas of Interest
                </p>

                <div className="flex flex-wrap gap-2">
                  {highlights.map(({ icon: Icon, label, color }) => (
                    <div
                      key={label}
                      className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 transition-all duration-300 hover:border-[#8B5CF6]/40 hover:bg-[#8B5CF6]/10"
                    >
                      <Icon className="h-4 w-4" style={{ color }} />
                      <span className="text-xs font-semibold text-zinc-300">{label}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Core Competencies */}
              <div className="mb-4 grid grid-cols-1 gap-x-5 gap-y-2 sm:grid-cols-2">
                {competencies.map((item) => (
                  <div key={item} className="flex min-w-0 items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                    <span className="text-xs leading-5 text-zinc-300 sm:text-sm">{item}</span>
                  </div>
                ))}
              </div>

              {/* Education */}
              <div className="flex items-start gap-3 rounded-xl border border-[#8B5CF6]/20 bg-black/40 p-3">
                <GraduationCap className="mt-0.5 h-5 w-5 shrink-0 text-[#A78BFA]" />

                <div className="min-w-0">
                  <h4 className="text-sm font-bold text-white">Bachelor of Technology (B.Tech)</h4>

                  <p className="mt-0.5 text-xs font-semibold text-[#C4B5FD]">
                    Artificial Intelligence & Data Science
                  </p>

                  <p className="mt-0.5 text-xs text-zinc-400">
                    Priyadarshini College of Engineering, Nagpur · 2026
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
