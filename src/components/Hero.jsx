
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, Download } from "lucide-react";

const heroTransition = {
  duration: 0.65,
  ease: [0.22, 1, 0.36, 1],
};

export default function Hero() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="absolute inset-0 z-10">

      {/* Top Information Badge */}
      <div className="pointer-events-none absolute inset-x-0 top-[98px] z-20 px-5 sm:px-8 md:top-[112px] md:px-12">
        <div className="mx-auto w-full max-w-[1280px]">
          <div
            className="inline-flex max-w-full flex-col gap-1.5 rounded-xl border border-white/10 bg-black/35 px-3 py-2.5 shadow-[0_8px_24px_rgba(0,0,0,0.15)] backdrop-blur-xl"
          >
            <p
              className="flex flex-wrap items-center gap-x-2
                font-mono text-[10px] font-semibold
                uppercase tracking-[0.1em] text-zinc-200
                sm:text-[11px] md:text-xs"
            >
              <span className="text-[#DDD6FE]">
                Software Engineer
              </span>

              <span aria-hidden="true" className="text-[#38BDF8]">
                /
              </span>

              <span>AI &amp; Data Science</span>
            </p>

            {/* Availability Status */}
            <span
              role="status"
              className="inline-flex items-center gap-2.5
    font-mono text-[10px] font-medium
    uppercase tracking-[0.1em]
    text-emerald-100/90 sm:text-[11px] md:text-xs"
            >
              <span
                aria-hidden="true"
                className="relative flex h-2.5 w-2.5 shrink-0"
              >
                <span className="absolute inset-0 animate-ping rounded-full bg-emerald-400/40" />

                <span
                  className="relative m-auto h-2 w-2 rounded-full
        bg-emerald-400
        shadow-[0_0_10px_rgba(74,222,128,0.8)]"
                />
              </span>

              <span className="animate-pulse">
                Available for opportunities
              </span>
            </span>
          </div>
        </div>
      </div>

      {/* Hero Content Area */}
      <div
        className="pointer-events-none absolute
          inset-x-0 bottom-5 top-[165px]
          px-5 sm:px-8
          md:bottom-8 md:top-[175px] md:px-12"
      >
        <div className="mx-auto flex h-full w-full max-w-[1280px] items-end">

          {/* Main Introduction */}
          <motion.section
            id="hero"
            aria-label="Introduction"
            initial={
              shouldReduceMotion
                ? false
                : { opacity: 0, x: -18 }
            }
            animate={{ opacity: 1, x: 0 }}
            transition={heroTransition}
            className="pointer-events-auto mb-[2%] w-full max-w-[520px]
              scroll-mt-24
              md:mb-[4%] lg:max-w-[560px]"
          >
            {/* Greeting */}
            <p
              className="mb-3 font-serif text-lg
                italic text-[#C4B5FD] sm:text-xl md:text-2xl"
            >
              Hello, I'm
            </p>

            {/* Name */}
            <h1
              className="font-sans
                text-[clamp(3.2rem,7.2vw,6.2rem)]
                font-extrabold leading-[0.94]
                tracking-[-0.065em] text-white"
            >
              Himanshu
              <br />
              <span className="text-gradient-purple-cyan">
                Dhewle
              </span>
            </h1>

            {/* Professional Title */}
            <p
              className="mt-5 flex items-center gap-2.5
                font-mono text-[10px] font-semibold
                uppercase tracking-[0.12em]
                text-[#C4B5FD] sm:text-[11px] md:text-xs"
            >
              <span
                aria-hidden="true"
                className="h-px w-7 shrink-0
                  bg-gradient-to-r from-[#8B5CF6] to-[#38BDF8]"
              />

              Java Full Stack Developer
            </p>

            {/* Description */}
            <p
              className="mt-4 max-w-[500px]
                text-[13px] leading-6 text-zinc-200
                sm:text-sm sm:leading-7 md:text-[15px]"
            >
              B.Tech graduate in AI &amp; Data Science,
              building practical web applications and
              exploring modern software technologies.
            </p>

            {/* Action Buttons */}
            <div className="mt-5 flex flex-wrap items-center gap-3 sm:mt-6">
              <a
                href="#projects"
                className="inline-flex h-11 items-center gap-3
                  rounded-lg border border-[#A78BFA]/70
                  bg-gradient-to-r from-[#6D28D9] to-[#4F46E5]
                  px-5 text-[10px] font-bold uppercase
                  tracking-[0.12em] text-white
                  shadow-[0_8px_24px_rgba(91,33,182,0.28)]
                  transition-[filter,transform] duration-200
                  hover:brightness-110 active:scale-[0.97]
                  sm:h-12 sm:text-[11px]"
              >
                View Projects
                <ArrowDown size={14} />
              </a>

              <a
                href="/Himanshu_Dhewle_Resume.pdf"
                download="Himanshu_Dhewle_Resume.pdf"
                className="inline-flex h-11 items-center gap-2
                  rounded-lg border border-[#A78BFA]/40
                  bg-[#080718]/90 px-5 text-[10px]
                  font-bold uppercase tracking-[0.12em]
                  text-white backdrop-blur-sm
                  transition-colors duration-200
                  hover:border-[#38BDF8]/70
                  hover:text-[#C4B5FD] active:scale-[0.97]
                  sm:h-12 sm:text-[11px]"
              >
                Resume
                <Download size={14} />
              </a>
            </div>
          </motion.section>
        </div>
      </div>
    </div>
  );
}
