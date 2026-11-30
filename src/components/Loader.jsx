
import { useEffect, useId, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

const loadingSteps = [15, 30, 50, 68, 82, 92, 100];

export default function Loader({ onComplete }) {
  const [progress, setProgress] = useState(0);

  const onCompleteRef = useRef(onComplete);
  const shouldReduceMotion = useReducedMotion();

  const gradientId = useId().replace(/:/g, "");

  // Keep the latest callback without restarting the loading timer.
  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  // Loading progress timer.
  useEffect(() => {
    let stepIndex = 0;
    let completionTimeout;

    const interval = setInterval(() => {
      const nextProgress = loadingSteps[stepIndex];

      setProgress(nextProgress);
      stepIndex += 1;

      if (stepIndex >= loadingSteps.length) {
        clearInterval(interval);

        completionTimeout = setTimeout(() => {
          onCompleteRef.current?.();
        }, shouldReduceMotion ? 0 : 400);
      }
    }, 110);

    return () => {
      clearInterval(interval);
      clearTimeout(completionTimeout);
    };
  }, [shouldReduceMotion]);

  const entranceTransition = shouldReduceMotion
    ? { duration: 0 }
    : { duration: 0.55, ease: [0.16, 1, 0.3, 1] };

  return (
    <motion.div
      initial={false}
      exit={
        shouldReduceMotion
          ? { opacity: 0 }
          : { opacity: 0, scale: 0.98 }
      }
      transition={{
        duration: shouldReduceMotion ? 0 : 0.5,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="fixed inset-0 z-[99999] flex select-none flex-col items-center justify-center bg-[#08090D]"
    >
      {/* Background scanlines */}
      <div className="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(0deg,transparent,transparent_2px,rgba(255,255,255,0.012)_2px,rgba(255,255,255,0.012)_4px)]" />

      <div className="relative flex flex-col items-center gap-6">
        {/* Glow halo */}
        <div
          className={`pointer-events-none absolute -inset-16 bg-[radial-gradient(ellipse_at_center,rgba(139,92,246,0.25)_0%,transparent_70%)] ${shouldReduceMotion ? "" : "animate-pulse-slow"
            }`}
        />

        {/* Logo ring */}
        <motion.div
          initial={
            shouldReduceMotion
              ? false
              : { scale: 0.7, opacity: 0, rotate: -10 }
          }
          animate={{ scale: 1, opacity: 1, rotate: 0 }}
          transition={entranceTransition}
          className="relative"
        >
          {/* Spinning outer ring */}
          <svg
            className={`absolute -inset-3 h-[calc(100%+24px)] w-[calc(100%+24px)] ${shouldReduceMotion ? "" : "animate-spin"
              }`}
            style={
              shouldReduceMotion
                ? undefined
                : { animationDuration: "3s" }
            }
            viewBox="0 0 80 80"
            fill="none"
            aria-hidden="true"
          >
            <circle
              cx="40"
              cy="40"
              r="36"
              stroke={`url(#${gradientId})`}
              strokeWidth="1.5"
              strokeDasharray="60 165"
              strokeLinecap="round"
            />

            <defs>
              <linearGradient
                id={gradientId}
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#8B5CF6" />
                <stop offset="100%" stopColor="#22D3EE" />
              </linearGradient>
            </defs>
          </svg>

          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[#8B5CF6] via-[#6366F1] to-[#22D3EE] shadow-[0_0_30px_rgba(139,92,246,0.5)]">
            <span className="font-display text-2xl font-black tracking-wider text-white">
              HD
            </span>
          </div>
        </motion.div>

        {/* Name */}
        <motion.div
          initial={
            shouldReduceMotion
              ? false
              : { opacity: 0, y: 10 }
          }
          animate={{ opacity: 1, y: 0 }}
          transition={{
            delay: shouldReduceMotion ? 0 : 0.2,
            duration: shouldReduceMotion ? 0 : 0.5,
          }}
          className="text-center"
        >
          <div className="text-sm font-bold tracking-wider text-white">
            HIMANSHU DHEWLE
          </div>

          <div className="mt-0.5 font-mono text-[10px] uppercase tracking-widest text-zinc-500">
            Java Full Stack · AI & DS
          </div>
        </motion.div>

        {/* Progress bar */}
        <div className="relative w-48">
          <div
            className="h-[2px] overflow-hidden rounded-full bg-white/8"
            role="progressbar"
            aria-label="Loading portfolio"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={progress}
          >
            <motion.div
              className="h-full w-full origin-left rounded-full bg-gradient-to-r from-[#8B5CF6] via-[#3B82F6] to-[#22D3EE]"
              style={{ scaleX: progress / 100 }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.15,
                ease: "linear",
              }}
            />
          </div>

          <div className="mt-1.5 flex justify-between font-mono text-[9px] tracking-widest text-zinc-600">
            <span>LOADING</span>
            <span>{progress}%</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
