import React from 'react';
import { useScrollProgress } from '../hooks/useScrollAnimation';

export default function ScrollProgress() {
  const progress = useScrollProgress();

  return (
    <div className="fixed top-0 left-0 right-0 h-[2.5px] z-[999] bg-transparent pointer-events-none">
      <div
        className="h-full bg-gradient-to-r from-[#6D28D9] via-[#8B5CF6] to-[#38BDF8] shadow-[0_0_10px_rgba(139,92,246,0.5)] transition-all duration-75 ease-out"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
}
