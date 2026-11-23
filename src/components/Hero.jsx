import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Download } from 'lucide-react';

export default function Hero() {
  return (
    <div className="absolute inset-0 z-10">
      <div className="pointer-events-none absolute inset-x-4 top-[98px] mx-auto flex max-w-[1440px] items-start px-1 md:inset-x-10 md:top-[112px]">
        <div className="flex max-w-full flex-col gap-1.5 rounded-xl border border-white/10 bg-[#080718]/75 px-3 py-2.5 shadow-[0_8px_24px_rgba(0,0,0,0.2)] backdrop-blur-md">
          <p className="flex flex-wrap items-center gap-x-2 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-zinc-200 sm:text-[11px] md:text-xs">
            <span className="text-[#DDD6FE]">Software Engineer</span>
            <span aria-hidden="true" className="text-[#38BDF8]">/</span>
            <span>AI &amp; Data Science</span>
          </p>
          <span className="inline-flex items-center gap-2.5 font-mono text-[10px] font-medium uppercase tracking-[0.1em] text-emerald-100/90 sm:text-[11px] md:text-xs">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(74,222,128,0.8)]" />
            </span>
            Available for opportunities
          </span>
        </div>
      </div>
      <div className="pointer-events-none absolute bottom-5 left-5 right-5 top-[110px] mx-auto max-w-[1440px] md:bottom-8 md:left-10 md:right-10">
        <motion.div id="about" initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }} className="pointer-events-auto absolute bottom-[7%] left-0 w-[min(390px,100%)] scroll-mt-24 md:bottom-[9%] md:w-[min(440px,48vw)]">
          <p className="mb-3 font-serif text-xl italic text-[#C4B5FD] md:text-2xl">Hello, I&apos;m</p>
          <h1 className="font-sans text-[clamp(3.25rem,7vw,6rem)] font-extrabold leading-[0.96] tracking-[-0.065em] text-white">
            Himanshu<br /><span className="text-gradient-purple-cyan">Dhewle</span>
          </h1>
          <p className="mt-5 flex items-center gap-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#C4B5FD] md:text-xs">
            <span className="h-px w-7 bg-gradient-to-r from-[#8B5CF6] to-[#38BDF8]" />
            Java Full Stack Developer
          </p>
          <p className="mt-4 max-w-[390px] text-sm leading-7 text-zinc-200 md:text-[15px]">B.Tech graduate in AI &amp; Data Science building practical web applications and exploring modern software technologies.</p>
          <div className="mt-6 flex flex-wrap gap-2">
            <a href="#projects" className="flex h-12 items-center gap-3 rounded-lg border border-[#A78BFA]/70 bg-gradient-to-r from-[#6D28D9] to-[#4F46E5] px-5 text-[11px] font-bold uppercase tracking-[0.12em] text-white shadow-[0_8px_24px_rgba(91,33,182,0.28)] transition-all hover:brightness-110">View Projects <ArrowDown size={14} /></a>
            <a href="/Himanshu_Dhewle_Resume.pdf" download="Himanshu_Dhewle_Resume.pdf" className="flex h-12 items-center gap-2 rounded-lg border border-[#A78BFA]/40 bg-[#080718]/90 px-4 text-[11px] font-bold uppercase tracking-[0.12em] text-white backdrop-blur-sm transition-colors hover:border-[#38BDF8]/70 hover:text-[#C4B5FD]">Resume <Download size={14} /></a>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
