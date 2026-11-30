
import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

import {
  Search,
  Map,
  Palette,
  Code2,
  TestTube2,
  Rocket,
  Layers,
  Terminal,
  Sparkles,
} from 'lucide-react';

const stages = [
  ['Discover', 'Understand the problem, the users, and the need behind it.', Search],
  ['Plan', 'Turn the goal into clear requirements and practical next steps.', Map],
  ['Design', 'Shape user flows and an interface around the task.', Palette],
  ['Develop', 'Build the solution in focused, maintainable steps.', Code2],
  ['Test', 'Check expected behavior, catch issues, and refine the experience.', TestTube2],
  ['Deploy', 'Prepare the finished application for release.', Rocket],
];

const educationHistory = [
  {
    level: 'Graduation',
    qualification: 'B.Tech in AI & Data Science',
    period: '2022 — 2026',
    institution: 'Priyadarshini College of Engineering, Nagpur',
    result: 'CGPA 6.93',
  },
  {
    level: '12th',
    qualification: 'Higher Secondary Certificate',
    period: '2021 — 2022',
    institution: 'Tejaswini Junior College New Koradi, Nagpur',
  },
  {
    level: '10th',
    qualification: 'Secondary School Certificate',
    period: '2019 — 2020',
    institution: 'Pragatik Madhyamik Vidyalaya, New Koradi, Nagpur',
    result: '88.20 % ',
  },
];

const sectionAnimation = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function Education() {
  const shouldReduceMotion = useReducedMotion();

  const entranceAnimation = shouldReduceMotion
    ? {}
    : {
      initial: 'hidden',
      whileInView: 'visible',
      variants: sectionAnimation,
      viewport: { once: true, amount: 0.12 },
    };

  return (
    <section
      id="education"
      className="space-panel relative z-10
        border-t border-[#8B5CF6]/20 px-5 py-20
        sm:px-8 md:px-12 md:py-28"
    >
      <div className="mx-auto grid max-w-[960px] grid-cols-1 gap-14">

        {/* Education History */}
        <motion.div
          {...entranceAnimation}
          className="border-t border-white/15 pt-5 text-center"
        >
          <p className="section-kicker mb-3">
            02 / Background
          </p>

          <h2 className="section-title">
            Education
          </h2>

          {/* Education Timeline */}
          <div
            className="relative mx-auto mt-8 max-w-[620px]
              space-y-5 px-10 sm:px-12"
          >
            {educationHistory.map(
              ({ level, qualification, period, institution, result }, index) => (
                <article key={level} className="relative">

                  {/* Timeline Connector */}
                  {index < educationHistory.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute
                        -left-5 top-9 z-0
                        h-[calc(100%_+_1.25rem)] w-px
                        bg-gradient-to-b from-[#8B5CF6]
                        to-[#38BDF8]"
                    />
                  )}

                  {/* Timeline Number */}
                  <span
                    className="absolute -left-10 top-4 z-10
                      grid h-10 w-10 place-items-center
                      rounded-full border border-[#A78BFA]/60
                      bg-[#0A071A] font-mono text-[10px]
                      font-semibold text-[#DDD6FE]
                      shadow-[0_0_18px_rgba(139,92,246,0.2)]"
                  >
                    {String(index + 1).padStart(2, '0')}
                  </span>

                  {/* Education Card */}
                  <div
                    className="group relative z-[1]
                      overflow-hidden rounded-xl
                      border border-[#8B5CF6]/25
                      bg-[#090719]/90 p-5 text-left
                      shadow-[0_12px_30px_rgba(0,0,0,0.2)]
                      transition-colors duration-300
                      hover:border-[#8B5CF6]/50 sm:p-6"
                  >
                    <div
                      className="pointer-events-none absolute
                        -right-10 -top-12 h-32 w-32
                        rounded-full bg-[#8B5CF6]/10
                        blur-3xl transition-opacity
                        group-hover:opacity-80"
                    />

                    <p className="section-kicker relative">
                      {level}
                    </p>

                    <h3
                      className="relative mt-2 text-lg
                        font-semibold leading-snug
                        tracking-[-0.015em] text-white sm:text-xl"
                    >
                      {qualification}
                    </h3>

                    {period && (
                      <p
                        className="relative mt-2 font-mono
                          text-[11px] font-medium uppercase
                          tracking-[0.13em] text-zinc-400"
                      >
                        {period}
                      </p>
                    )}

                    {institution && (
                      <p
                        className="relative mt-2 text-sm
                          leading-6 text-zinc-300"
                      >
                        {institution}
                      </p>
                    )}

                    {result && (
                      <p
                        className="relative mt-3 inline-flex
                          rounded-full border border-[#8B5CF6]/25
                          bg-[#8B5CF6]/10 px-3 py-1
                          text-xs font-medium text-[#DDD6FE]"
                      >
                        {result}
                      </p>
                    )}
                  </div>
                </article>
              )
            )}
          </div>
        </motion.div>

        {/* Development Process */}
        <motion.div
          {...entranceAnimation}
          className="border-t border-white/15 pt-8"
        >
          <header className="mx-auto max-w-2xl text-center">
            <p className="section-kicker inline-flex items-center gap-3">
              <span className="h-px w-8 bg-gradient-to-r from-transparent to-[#8B5CF6]" />
              Engineering mindset
              <span className="h-px w-8 bg-gradient-to-l from-transparent to-[#38BDF8]" />
            </p>

            <h2 className="mt-3 text-4xl font-semibold tracking-[-0.045em] text-white md:text-5xl">
              How I <span className="text-gradient-purple-cyan">Build</span>
            </h2>

            <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-zinc-300 md:text-base">
              A structured, iterative approach to turn ideas into useful
              software.
            </p>
          </header>

          <div
            className="mt-10 grid items-center gap-10
              lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]
              lg:gap-8"
          >

            {/* Visual Development Process */}
            <div className="mx-auto w-full max-w-[420px]">
              <div
                className="relative flex min-h-[300px]
                  items-center justify-center overflow-hidden
                  rounded-2xl border border-[#8B5CF6]/20
                  bg-[#090719]/55 px-5 py-10"
                aria-hidden="true"
              >
                <div
                  className="pointer-events-none absolute inset-0
                    bg-[radial-gradient(ellipse_at_50%_60%,rgba(91,33,182,0.3)_0%,transparent_68%)]"
                />

                <div
                  className="pointer-events-none absolute
                    h-56 w-56 rounded-full
                    border border-[#8B5CF6]/25 sm:h-64 sm:w-64"
                />

                <div
                  className="pointer-events-none absolute
                    h-40 w-40 rounded-full border
                    border-dashed border-[#38BDF8]/25
                    sm:h-48 sm:w-48"
                />

                {/* Decorative Icons - Static */}
                <div
                  className="absolute left-[9%] top-[20%] z-10
                    grid h-11 w-11 place-items-center
                    rounded-xl border border-[#8B5CF6]/45
                    bg-[#160D35]/95 text-[#C4B5FD]
                    shadow-[0_0_24px_rgba(139,92,246,0.18)]"
                >
                  <Sparkles size={20} />
                </div>

                <div
                  className="absolute right-[9%] top-[23%] z-10
                    grid h-11 w-11 place-items-center
                    rounded-xl border border-[#38BDF8]/40
                    bg-[#07172A]/95 text-[#7DD3FC]
                    shadow-[0_0_24px_rgba(56,189,248,0.16)]"
                >
                  <Code2 size={20} />
                </div>

                {/* Code Editor */}
                <div className="relative z-[1] w-full max-w-[310px] pt-4">
                  <div
                    className="rounded-t-xl border
                      border-[#8B5CF6]/45 bg-[#080718]/95
                      p-3 shadow-[0_18px_48px_rgba(0,0,0,0.38)]"
                  >
                    <div
                      className="flex items-center gap-1.5
                        border-b border-white/[0.08] pb-2.5"
                    >
                      <span className="h-2 w-2 rounded-full bg-[#8B5CF6]" />
                      <span className="h-2 w-2 rounded-full bg-[#6366F1]" />
                      <span className="h-2 w-2 rounded-full bg-[#38BDF8]" />

                      <span className="ml-2 font-mono text-[9px] tracking-wide text-zinc-500">
                        development.js
                      </span>

                      <Terminal size={13} className="ml-auto text-[#A78BFA]" />
                    </div>

                    <div className="mt-3 grid grid-cols-[28px_1fr] gap-3">
                      <div
                        className="space-y-2 border-r
                          border-white/[0.08] pr-2
                          font-mono text-[9px] text-zinc-600"
                      >
                        <p>01</p>
                        <p>02</p>
                        <p>03</p>
                        <p>04</p>
                        <p>05</p>
                      </div>

                      <div className="space-y-2 overflow-hidden font-mono text-[9px] sm:text-[10px]">
                        <p className="whitespace-nowrap">
                          <span className="text-[#A78BFA]">const</span>{' '}
                          <span className="text-[#7DD3FC]">idea</span> ={' '}
                          <span className="text-[#86EFAC]">
                            &quot;solve a problem&quot;
                          </span>;
                        </p>

                        <p className="whitespace-nowrap">
                          <span className="text-[#A78BFA]">function</span>{' '}
                          <span className="text-[#C4B5FD]">build</span>() {'{'}
                        </p>

                        <p className="whitespace-nowrap pl-3 text-zinc-400">
                          plan(); design();
                        </p>

                        <p className="whitespace-nowrap pl-3 text-zinc-400">
                          develop(); test();
                        </p>

                        <p className="whitespace-nowrap">
                          {'}'}{' '}
                          <span className="text-[#38BDF8]">// iterate</span>
                        </p>
                      </div>
                    </div>
                  </div>

                  <div
                    className="mx-auto h-3 w-[108%]
                      rounded-b-lg border-x border-b
                      border-[#8B5CF6]/40
                      bg-gradient-to-r from-[#312E81]
                      via-[#4338CA] to-[#155E75]
                      shadow-[0_12px_30px_rgba(56,189,248,0.14)]"
                  />

                  <div className="mx-auto h-1 w-[22%] rounded-b-full bg-[#A78BFA]/50" />
                </div>
              </div>

              {/* Process Caption */}
              <div
                className="mx-auto mt-5 flex w-fit
                  items-center gap-2.5 rounded-full
                  border border-[#8B5CF6]/35
                  bg-[#0A091A]/90 px-4 py-2
                  text-sm font-semibold text-[#EDE9FE]"
              >
                <Layers size={16} className="text-[#38BDF8]" />
                My Development Process
              </div>

              <p className="mx-auto mt-3 max-w-[360px] text-center text-xs leading-5 text-zinc-400">
                From understanding the problem to preparing a release, one clear
                step at a time.
              </p>
            </div>

            {/* Development Stages */}
            <div className="relative mx-auto w-[92%] max-w-[440px] space-y-3">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute
                  -left-5 bottom-6 top-6 w-px
                  bg-gradient-to-b from-[#8B5CF6]
                  via-[#38BDF8] to-[#8B5CF6]"
              />

              {stages.map(([title, description, Icon], index) => (
                <motion.article
                  key={title}
                  initial={
                    shouldReduceMotion
                      ? false
                      : { opacity: 0, x: 12 }
                  }
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{
                    once: true,
                    margin: '-30px',
                  }}
                  transition={{
                    duration: shouldReduceMotion ? 0 : 0.35,
                    delay: shouldReduceMotion ? 0 : index * 0.04,
                  }}
                  className={`group relative flex items-center
                    gap-3 rounded-xl border bg-[#090719]/90
                    p-3.5 shadow-[0_8px_24px_rgba(0,0,0,0.18)]
                    transition-[border-color,transform]
                    duration-300 hover:-translate-y-0.5
                    sm:gap-4 sm:p-4
                    ${index % 2 === 0
                      ? 'border-[#8B5CF6]/35 hover:border-[#8B5CF6]/65'
                      : 'border-[#38BDF8]/30 hover:border-[#38BDF8]/60'
                    }`}
                >
                  <span
                    aria-hidden="true"
                    className="absolute -left-[26px]
                      top-1/2 h-3 w-3 -translate-y-1/2
                      rounded-full border-2 border-[#C4B5FD]
                      bg-[#0A071A]
                      shadow-[0_0_14px_rgba(139,92,246,0.65)]"
                  />

                  <span
                    className={`grid h-11 w-11 shrink-0
                      place-items-center rounded-xl border
                      sm:h-12 sm:w-12
                      ${index % 2 === 0
                        ? 'border-[#8B5CF6]/40 bg-[#8B5CF6]/15 text-[#C4B5FD]'
                        : 'border-[#38BDF8]/35 bg-[#38BDF8]/10 text-[#7DD3FC]'
                      }`}
                  >
                    <Icon size={20} />
                  </span>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="text-sm font-bold text-white sm:text-base">
                        {title}
                      </h3>

                      <span
                        className="shrink-0 rounded-md border
                          border-white/10 bg-white/[0.05]
                          px-2 py-1 font-mono text-[10px]
                          font-semibold text-[#DDD6FE]"
                      >
                        {String(index + 1).padStart(2, '0')}
                      </span>
                    </div>

                    <p className="mt-1 text-[11px] leading-[1.45] text-zinc-300 sm:text-xs">
                      {description}
                    </p>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Engineering Philosophy */}
        <motion.div
          {...entranceAnimation}
          className="relative mx-auto w-full max-w-[620px]
            overflow-hidden rounded-2xl
            border border-[#8B5CF6]/25
            bg-[#090719]/85 px-6 py-8 text-center
            shadow-[0_16px_44px_rgba(0,0,0,0.24)]
            sm:px-10 sm:py-10"
        >
          <div
            className="pointer-events-none absolute
              -right-12 -top-16 h-48 w-48
              rounded-full bg-[#8B5CF6]/15 blur-3xl"
          />

          <p className="section-kicker relative">
            A note on my work
          </p>

          <span
            aria-hidden="true"
            className="relative mt-3 block
              font-serif text-6xl leading-none
              text-[#A78BFA]/70"
          >
            &ldquo;
          </span>

          <blockquote
            className="relative mx-auto mt-1 max-w-[500px]
              font-serif text-[clamp(1.5rem,2.8vw,2.25rem)]
              leading-[1.22] text-[#FAF7F2]"
          >
            Good software is not just about writing code. It is about solving
            meaningful problems.
          </blockquote>

          <div className="mx-auto mt-7 h-px w-16 bg-gradient-to-r from-[#8B5CF6] to-[#38BDF8]" />

          <p className="relative mt-5 text-base font-semibold tracking-[-0.015em] text-[#C4B5FD]">
            Himanshu Dhewle
          </p>

          <p className="relative mt-2 font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-zinc-400">
            Let&apos;s build something meaningful.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
