import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Loader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState('loading'); // 'loading' | 'done'

  useEffect(() => {
    // Fast ramp — finish in ~800ms
    const steps = [15, 30, 50, 68, 82, 92, 100];
    let i = 0;
    const id = setInterval(() => {
      if (i < steps.length) {
        setProgress(steps[i++]);
      } else {
        clearInterval(id);
        setPhase('done');
        setTimeout(() => { if (onComplete) onComplete(); }, 400);
      }
    }, 110);
    return () => clearInterval(id);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-0 z-[99999] bg-[#08090D] flex flex-col items-center justify-center select-none"
    >
      {/* Background scanlines */}
      <div className="absolute inset-0 bg-[repeating-linear-gradient(0deg,transparent,transparent_2px,rgba(255,255,255,0.012)_2px,rgba(255,255,255,0.012)_4px)] pointer-events-none" />

      <div className="relative flex flex-col items-center gap-6">
        {/* Glow halo */}
        <div className="absolute -inset-16 bg-[radial-gradient(ellipse_at_center,rgba(139,92,246,0.25)_0%,transparent_70%)] pointer-events-none animate-pulse-slow" />

        {/* Logo ring */}
        <motion.div
          initial={{ scale: 0.7, opacity: 0, rotate: -10 }}
          animate={{ scale: 1, opacity: 1, rotate: 0 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="relative"
        >
          {/* Spinning outer ring */}
          <svg className="absolute -inset-3 w-[calc(100%+24px)] h-[calc(100%+24px)] animate-spin" style={{ animationDuration: '3s' }} viewBox="0 0 80 80">
            <circle cx="40" cy="40" r="36" fill="none" stroke="url(#lg)" strokeWidth="1.5" strokeDasharray="60 165" strokeLinecap="round" />
            <defs>
              <linearGradient id="lg" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#8B5CF6" />
                <stop offset="100%" stopColor="#22D3EE" />
              </linearGradient>
            </defs>
          </svg>

          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#8B5CF6] via-[#6366F1] to-[#22D3EE] flex items-center justify-center shadow-[0_0_30px_rgba(139,92,246,0.5)]">
            <span className="font-display text-2xl font-black text-white tracking-wider">HD</span>
          </div>
        </motion.div>

        {/* Name */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="text-center"
        >
          <div className="text-sm font-bold text-white tracking-wider">HIMANSHU DHEWLE</div>
          <div className="text-[10px] font-mono text-zinc-500 tracking-widest uppercase mt-0.5">Java Full Stack · AI & DS</div>
        </motion.div>

        {/* Progress bar */}
        <div className="w-48 relative">
          <div className="h-[2px] bg-white/8 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-[#8B5CF6] via-[#3B82F6] to-[#22D3EE] rounded-full"
              style={{ width: `${progress}%` }}
              transition={{ duration: 0.15, ease: 'linear' }}
            />
          </div>
          <div className="flex justify-between mt-1.5 text-[9px] font-mono text-zinc-600 tracking-widest">
            <span>LOADING</span>
            <span>{progress}%</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
