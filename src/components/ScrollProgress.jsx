
import React from "react";
import { useScrollProgress } from "../hooks/useScrollAnimation";

export default function ScrollProgress() {
  const progress = useScrollProgress();

  const normalizedProgress = Math.min(
    100,
    Math.max(0, progress)
  );

  return (
    <div
      className="pointer-events-none fixed left-0 right-0 top-0 z-[999] h-[2.5px]"
      role="progressbar"
      aria-label="Page scroll progress"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(normalizedProgress)}
    >
      <div
        className="h-full w-full origin-left bg-gradient-to-r from-[#6D28D9] via-[#8B5CF6] to-[#38BDF8] shadow-[0_0_10px_rgba(139,92,246,0.5)]"
        style={{
          transform: `scaleX(${normalizedProgress / 100})`,
        }}
      />
    </div>
  );
}
