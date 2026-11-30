
import React, { useState } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from 'framer-motion';

import {
  CheckCircle2,
  Code2,
  Gauge,
  LockKeyhole,
  Search,
  Sparkles,
  Unlock,
} from 'lucide-react';

const codeRows = [
  '3f0d9a · 4b26e1 · a8c72f · 91de04 · 6a31c8',
  'c7f409 · 2e8b15 · d3a761 · 05fc92 · b1843d',
  'a16e72 · 9c30f5 · 6d2a81 · f084bc · 3a57de',
  '84bf03 · 1d96ca · e57248 · 7a0c31 · 2fbd69',
  '5c2e18 · b7914d · 0f6a83 · 93d254 · ec4187',
  'd60a52 · 38ef91 · 4a7c06 · 12bd85 · 7e3f40',
  '09a4d7 · 6e183b · c2f590 · 47a6de · 81305c',
];

const workflowSteps = [
  {
    title: 'Understand the goal',
    description: 'Clarify the problem before choosing an approach.',
    Icon: Search,
  },
  {
    title: 'Build in steps',
    description: 'Keep the implementation focused and easy to follow.',
    Icon: Code2,
  },
  {
    title: 'Check the result',
    description: 'Test behavior and refine the experience.',
    Icon: CheckCircle2,
  },
];

export default function EngineeringFocus() {
  const shouldReduceMotion = useReducedMotion();
  const [isUnlocked, setIsUnlocked] = useState(false);

  return (
    <section
      id="approach"
      className="space-panel relative z-10 border-t
        border-[#8B5CF6]/20 px-5 py-20
        sm:px-8 md:px-12 md:py-24"
    >
      <div className="mx-auto max-w-[1080px]">

        {/* Section Heading */}
        <header className="mx-auto max-w-2xl text-center">
          <p className="section-kicker mb-3">
            Engineering mindset
          </p>

          <h2 className="section-title text-4xl md:text-5xl">
            Thoughtful by design.
          </h2>

          <p className="body-copy mx-auto mt-4 max-w-xl">
            A considered build moves from a clear idea to implementation,
            then through careful testing.
          </p>
        </header>

        {/* Interactive Engineering Visualization */}
        <div
          className="relative mx-auto mt-10 h-[320px]
            max-w-[900px] overflow-hidden rounded-3xl
            border border-[#8B5CF6]/20
            bg-[#070617]/60 sm:h-[380px]"
        >
          {/* Background Effects */}
          <div
            className={`engineering-code pointer-events-none
              absolute inset-0 ${shouldReduceMotion ? '[animation:none]' : ''
              }`}
            aria-hidden="true"
          />

          {/* Engineering Code Rows */}
          <div
            className="pointer-events-none absolute inset-x-0
              top-1/2 -translate-y-1/2 select-none
              space-y-3 overflow-hidden px-2 font-mono
              text-[9px] tracking-[0.18em] text-[#A78BFA]
              sm:space-y-4 sm:text-xs"
            aria-hidden="true"
          >
            {codeRows.map((row, index) => (
              <p
                key={row}
                className={`engineering-code-row whitespace-nowrap
                  text-center ${shouldReduceMotion ? '[animation:none]' : ''
                  }`}
                style={{
                  animationDelay: shouldReduceMotion
                    ? '0s'
                    : `${index * 0.3}s`,
                  transform: `translateX(${index % 2 === 0 ? '1rem' : '-1rem'
                    })`,
                }}
              >
                {row}
              </p>
            ))}
          </div>

          {/* Central Visualization */}
          <div className="absolute inset-0 grid place-items-center">
            <div
              className="relative grid h-56 w-56
                place-items-center sm:h-64 sm:w-64"
            >
              {/* Outer Rotating Ring */}
              <motion.div
                animate={
                  shouldReduceMotion
                    ? undefined
                    : { rotate: 360 }
                }
                transition={{
                  duration: 36,
                  repeat: Infinity,
                  ease: 'linear',
                }}
                className={`pointer-events-none absolute inset-1
                  rounded-full border transition-colors duration-500
                  ${isUnlocked
                    ? 'border-[#38BDF8]/45'
                    : 'border-[#8B5CF6]/35'
                  }`}
                aria-hidden="true"
              />

              {/* Inner Static Ring */}
              <div
                className={`pointer-events-none absolute inset-7
                  rounded-full border border-dashed
                  transition-colors duration-500
                  ${isUnlocked
                    ? 'border-[#38BDF8]/45'
                    : 'border-[#38BDF8]/30'
                  }`}
                aria-hidden="true"
              />

              {/* Lock Button */}
              <div className="relative z-10 flex flex-col items-center">
                <motion.button
                  type="button"
                  aria-label={
                    isUnlocked
                      ? 'Hide the engineering workflow'
                      : 'Reveal the engineering workflow'
                  }
                  aria-expanded={isUnlocked}
                  aria-controls="engineering-workflow"
                  aria-pressed={isUnlocked}
                  onClick={() => setIsUnlocked((previous) => !previous)}
                  whileTap={
                    shouldReduceMotion
                      ? undefined
                      : { scale: 0.94 }
                  }
                  className={`grid h-20 w-20 place-items-center
                    rounded-2xl border text-white
                    shadow-[0_0_45px_rgba(139,92,246,0.35)]
                    transition-colors duration-500
                    focus-visible:outline
                    focus-visible:outline-2
                    focus-visible:outline-offset-4
                    focus-visible:outline-[#38BDF8]
                    sm:h-24 sm:w-24
                    ${isUnlocked
                      ? 'border-[#38BDF8]/70 bg-[#0A2535] text-[#7DD3FC] shadow-[0_0_45px_rgba(56,189,248,0.32)]'
                      : 'border-[#A78BFA]/50 bg-[#160D35]/95 text-[#C4B5FD]'
                    }`}
                >
                  {isUnlocked ? (
                    <Unlock size={32} strokeWidth={1.5} />
                  ) : (
                    <LockKeyhole size={32} strokeWidth={1.5} />
                  )}
                </motion.button>

                <span
                  className="absolute -bottom-8 whitespace-nowrap
                    rounded-full border border-[#8B5CF6]/35
                    bg-[#080718]/95 px-3 py-1 font-mono
                    text-[9px] uppercase tracking-[0.13em]
                    text-[#DDD6FE]"
                >
                  {isUnlocked
                    ? 'Workflow revealed'
                    : 'Click to explore'}
                </span>
              </div>

              {/* Floating Decorative Icons */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute
                  left-2 top-10 grid h-10 w-10
                  place-items-center rounded-xl
                  border border-white/10 bg-[#0A091A]/90
                  text-[#38BDF8] shadow-lg
                  sm:left-0 sm:top-12 sm:h-12 sm:w-12"
              >
                <Code2 size={20} />
              </span>

              <span
                aria-hidden="true"
                className="pointer-events-none absolute
                  right-2 top-9 grid h-10 w-10
                  place-items-center rounded-xl
                  border border-white/10 bg-[#0A091A]/90
                  text-[#C4B5FD] shadow-lg
                  sm:right-0 sm:top-10 sm:h-12 sm:w-12"
              >
                <Gauge size={20} />
              </span>

              <span
                aria-hidden="true"
                className="pointer-events-none absolute
                  bottom-5 left-1/2 grid h-10 w-10
                  -translate-x-1/2 place-items-center
                  rounded-xl border border-white/10
                  bg-[#0A091A]/90 text-[#A78BFA]
                  shadow-lg sm:bottom-3 sm:h-12 sm:w-12"
              >
                <Sparkles size={20} />
              </span>
            </div>
          </div>
        </div>

        {/* Workflow Cards */}
        <AnimatePresence initial={false}>
          {isUnlocked && (
            <motion.div
              id="engineering-workflow"
              role="region"
              aria-label="Engineering workflow"
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: shouldReduceMotion ? 0 : 8 }}
              transition={{
                duration: shouldReduceMotion ? 0.12 : 0.28,
              }}
              className="mx-auto mt-5 grid max-w-[900px]
                gap-3 sm:grid-cols-3"
            >
              {workflowSteps.map(({ title, description, Icon }, index) => (
                <div
                  key={title}
                  className="rounded-xl border
                    border-[#8B5CF6]/25 bg-[#090719]/90
                    p-4 sm:p-5"
                >
                  <div className="mb-4 flex items-center justify-between">
                    <span
                      className="grid h-9 w-9 place-items-center
                        rounded-lg border border-[#8B5CF6]/30
                        bg-[#8B5CF6]/10 text-[#C4B5FD]"
                    >
                      <Icon size={17} />
                    </span>

                    <span
                      className="font-mono text-[10px]
                        tracking-[0.12em] text-[#A78BFA]"
                    >
                      0{index + 1}
                    </span>
                  </div>

                  <h3 className="text-sm font-semibold text-white">
                    {title}
                  </h3>

                  <p className="mt-2 text-xs leading-5 text-zinc-400">
                    {description}
                  </p>
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
