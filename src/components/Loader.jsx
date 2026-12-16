import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const reveal = {
  hidden: { opacity: 0, y: 22, filter: 'blur(8px)' },
  visible: { opacity: 1, y: 0, filter: 'blur(0px)' },
};

export default function Loader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const onCompleteRef = useRef(onComplete);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    const duration = reduceMotion ? 250 : 3000;
    const started = performance.now();
    let frame = 0;
    let finishTimer;
    const tick = (now) => {
      const t = Math.min(1, (now - started) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.round(eased * 100));
      if (t < 1) frame = requestAnimationFrame(tick);
      else finishTimer = window.setTimeout(() => onCompleteRef.current?.(), reduceMotion ? 0 : 550);
    };
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(finishTimer);
    };
  }, [reduceMotion]);

  const transition = (delay, duration = 0.8) => ({
    delay: reduceMotion ? 0 : delay,
    duration: reduceMotion ? 0 : duration,
    ease: [0.16, 1, 0.3, 1],
  });

  return (
    <motion.div
      className="cinematic-loader fixed inset-0 z-[99999] isolate flex min-h-[100svh] items-center justify-center overflow-hidden bg-[#02040b] px-5 py-10 text-white"
      role="status"
      aria-label={`Loading portfolio, ${progress}%`}
      initial={{ opacity: 1 }}
      exit={{
        opacity: 0,
        scale: reduceMotion ? 1 : 1.035,
        filter: reduceMotion ? 'none' : 'blur(8px)',
      }}
      transition={{ duration: reduceMotion ? 0 : 0.75, ease: [0.76, 0, 0.24, 1] }}
    >
      <div className="cinematic-stars absolute inset-0" aria-hidden="true" />
      <div className="cinematic-nebula absolute inset-0" aria-hidden="true" />
      <div className="cinematic-vignette absolute inset-0" aria-hidden="true" />
      <div
        className="cinematic-grid pointer-events-none absolute inset-x-[-30%] bottom-[-42%] h-[70%]"
        aria-hidden="true"
      />
      <div className="cinematic-scanline pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="cinematic-corner cinematic-corner-left" aria-hidden="true" />
      <div className="cinematic-corner cinematic-corner-right" aria-hidden="true" />
      <div className="cinematic-streak cinematic-streak-one" aria-hidden="true" />
      <div className="cinematic-streak cinematic-streak-two" aria-hidden="true" />

      <div className="relative z-10 flex w-full max-w-4xl flex-col items-center text-center">
        {/* Orbital HD emblem */}
        <motion.div
          className="cinematic-orbital relative mb-8 flex h-28 w-28 items-center justify-center sm:mb-9 sm:h-36 sm:w-36"
          initial={reduceMotion ? false : { opacity: 0, scale: 0.35, rotate: -35 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={transition(0.05, 1.15)}
        >
          <motion.span
            className="cinematic-orbit cinematic-orbit-a"
            animate={reduceMotion ? undefined : { rotate: 360 }}
            transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
          />
          <motion.span
            className="cinematic-orbit cinematic-orbit-b"
            animate={reduceMotion ? undefined : { rotate: -360 }}
            transition={{ duration: 11, repeat: Infinity, ease: 'linear' }}
          />
          <motion.span
            className="cinematic-orbit cinematic-orbit-c"
            animate={reduceMotion ? undefined : { rotate: 360 }}
            transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
          />
          <motion.span
            className="cinematic-orb-pulse absolute inset-3 rounded-full"
            animate={reduceMotion ? undefined : { scale: [1, 1.06, 1], opacity: [0.45, 0.9, 0.45] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          />
          <div className="cinematic-logo-core relative flex h-[76%] w-[76%] items-center justify-center rounded-full border border-cyan-100/20">
            <span className="cinematic-logo-text">HD</span>
          </div>
        </motion.div>

        <motion.p
          className="cinematic-welcome mb-4 font-mono text-[11px] font-semibold uppercase text-cyan-100 sm:text-sm"
          variants={reveal}
          initial="hidden"
          animate="visible"
          transition={transition(0.48, 0.9)}
        >
          Welcome to my portfolio
        </motion.p>

        <motion.div
          className="cinematic-title-wrap relative w-full overflow-hidden py-1"
          initial={reduceMotion ? false : { opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={transition(0.72, 1)}
        >
          <h1 className="cinematic-title text-[clamp(2.45rem,7.4vw,5.35rem)] font-black uppercase leading-[0.98] tracking-[-0.055em]">
            <span className="block">Himanshu</span>
            <span className="cinematic-title-accent mt-1 block">Dhewle</span>
          </h1>
          <motion.span
            className="cinematic-name-sweep"
            initial={{ x: '-120%' }}
            animate={{ x: '120%' }}
            transition={{
              delay: reduceMotion ? 0 : 1.15,
              duration: reduceMotion ? 0 : 1.15,
              ease: 'easeInOut',
            }}
          />
        </motion.div>

        <motion.div
          className="cinematic-role mt-5 flex items-center justify-center gap-3 px-4 py-3 font-mono text-[10px] uppercase text-slate-100 sm:mt-6 sm:px-7 sm:text-xs"
          variants={reveal}
          initial="hidden"
          animate="visible"
          transition={transition(1.05, 0.85)}
        >
          <span className="cinematic-role-line" />
          <span>
            Java Full Stack <i>•</i> AI &amp; Data Science
          </span>
          <span className="cinematic-role-line" />
        </motion.div>

        <motion.div
          className="cinematic-horizon relative mt-8 h-8 w-[min(78vw,520px)] sm:mt-9"
          initial={{ opacity: 0, scaleX: 0.35 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={transition(1.25, 1)}
          aria-hidden="true"
        >
          <div className="absolute inset-x-0 top-1/2 h-px bg-gradient-to-r from-transparent via-cyan-200 to-transparent shadow-[0_0_18px_3px_rgba(34,211,238,0.5)]" />
        </motion.div>

        <motion.div
          className="cinematic-progress mt-1 w-[min(78vw,390px)]"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={transition(1.45, 0.75)}
        >
          <div className="mb-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.22em] text-slate-300">
            <span>Preparing experience</span>
            <span className="tabular-nums text-cyan-100">{progress}%</span>
          </div>
          <div className="cinematic-progress-track">
            <motion.div
              className="cinematic-progress-fill"
              style={{ width: `${progress}%` }}
              transition={{ duration: reduceMotion ? 0 : 0.12, ease: 'linear' }}
            />
            <span className="cinematic-progress-glint" />
          </div>
          <div className="mt-3 flex items-center justify-center gap-2 font-mono text-[8px] uppercase tracking-[0.28em] text-slate-500">
            <span className="cinematic-status-dot" /> System initializing
          </div>
        </motion.div>
      </div>

      <motion.div
        className="pointer-events-none absolute bottom-5 left-0 right-0 z-10 flex items-center justify-center gap-3 font-mono text-[8px] uppercase tracking-[0.3em] text-slate-400/75 sm:bottom-7 sm:text-[9px]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={transition(1.6, 0.8)}
      >
        <span className="h-px w-8 bg-gradient-to-r from-transparent to-violet-400/70" />
        Designed to build <span className="text-cyan-300">•</span> Built to create
        <span className="h-px w-8 bg-gradient-to-l from-transparent to-cyan-400/70" />
      </motion.div>
    </motion.div>
  );
}
