import React, { useEffect, useRef, useCallback } from 'react';
import { useReducedMotion } from 'framer-motion';

const TOTAL_FRAMES = 238;

export default function BackgroundCanvas({ progress = 0 }) {
  const shouldReduceMotion = useReducedMotion();
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const framesRef = useRef(new Array(TOTAL_FRAMES + 1));
  const smoothFrameRef = useRef(1);
  const targetFrameRef = useRef(1);
  const lastDrawnFrameRef = useRef(-1);
  const syncAnimationRef = useRef(null);

  // Format frame filename: ezgif-frame-001.jpg
  const getFramePath = useCallback((index) => {
    const padded = String(index).padStart(3, '0');
    return `/Generate_a_smooth_video/ezgif-frame-${padded}.jpg`;
  }, []);

  // Update target frame from progress prop (0 to 1)
  useEffect(() => {
    const clamped = shouldReduceMotion ? 0 : Math.max(0, Math.min(1, progress));
    targetFrameRef.current = 1 + clamped * (TOTAL_FRAMES - 1);
    syncAnimationRef.current?.();
  }, [progress, shouldReduceMotion]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    // Draw one frame with a cover crop and a stable desktop/mobile composition.
    const drawFrame = (index) => {
      let img = framesRef.current[index];

      // Fallback to nearest loaded frame → zero blank canvas
      if (!img || !img.complete || img.naturalWidth === 0) {
        for (let off = 1; off < TOTAL_FRAMES; off++) {
          const prev = index - off;
          if (prev >= 1 && framesRef.current[prev]?.complete && framesRef.current[prev]?.naturalWidth > 0) {
            img = framesRef.current[prev]; break;
          }
          const next = index + off;
          if (next <= TOTAL_FRAMES && framesRef.current[next]?.complete && framesRef.current[next]?.naturalWidth > 0) {
            img = framesRef.current[next]; break;
          }
        }
      }

      if (!img || !img.complete || img.naturalWidth === 0) return;

      const cw = canvas.width;
      const ch = canvas.height;
      const iw = img.naturalWidth || 1280;
      const ih = img.naturalHeight || 720;

      const mobile = rectWidth(containerRef.current) < 768;
      const scale = Math.max(cw / iw, ch / ih) * (mobile ? 1 : 1.08);
      const renderW = Math.round(iw * scale);
      const renderH = Math.round(ih * scale);
      const extraW = renderW - cw;
      const extraH = renderH - ch;
      const offsetX = mobile ? Math.round(extraW * 0.42) : -Math.round(extraW * 0.28);
      const offsetY = -Math.round(extraH * 0.5);
      ctx.drawImage(img, -offsetX, offsetY, renderW, renderH);
    };

    const rectWidth = (element) => element?.getBoundingClientRect().width || window.innerWidth;

    // Resize canvas with High-DPI Retina support
    const handleResize = () => {
      if (!canvas || !containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round((rect.width || window.innerWidth) * dpr);
      canvas.height = Math.round((rect.height || window.innerHeight) * dpr);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      drawFrame(Math.round(smoothFrameRef.current));
    };

    window.addEventListener('resize', handleResize);
    handleResize();

    // First frame is loaded and drawn before any background queue starts.
    const firstImg = new Image();
    firstImg.decoding = 'async';
    firstImg.src = getFramePath(1);
    firstImg.onload = () => {
      framesRef.current[1] = firstImg;
      drawFrame(Math.round(smoothFrameRef.current));
    };
    firstImg.onerror = () => {
      if (import.meta.env.DEV) console.warn('Unable to load portrait frame 001.');
    };

    // Nearby frames first, then a bounded 4-request-at-a-time background queue.
    const queue = [...Array.from({ length: 29 }, (_, i) => i + 2), ...Array.from({ length: 208 }, (_, i) => i + 31)];
    let cursor = 0;
    let active = 0;
    let stopped = false;
    const pump = () => {
      if (stopped) return;
      while (active < 4 && cursor < queue.length) {
        const index = queue[cursor++];
        if (framesRef.current[index]) continue;
        active++;
        const img = new Image();
        img.decoding = 'async';
        img.onload = () => {
          framesRef.current[index] = img;
          active--;
          if (Math.abs(index - targetFrameRef.current) < 8) drawFrame(index);
          pump();
        };
        img.onerror = () => {
          active--;
          if (import.meta.env.DEV) console.warn(`Unable to load portrait frame ${String(index).padStart(3, '0')}.`);
          pump();
        };
        img.src = getFramePath(index);
      }
    };
    pump();

    // Animation loop with smooth lerp
    let animId = 0;
    let running = false;
    const animate = () => {
      const diff = targetFrameRef.current - smoothFrameRef.current;
      if (Math.abs(diff) > 0.001) {
        smoothFrameRef.current += diff * 0.12;
        const frameToDraw = Math.min(TOTAL_FRAMES, Math.max(1, Math.round(smoothFrameRef.current)));
        if (frameToDraw !== lastDrawnFrameRef.current) {
          drawFrame(frameToDraw);
          lastDrawnFrameRef.current = frameToDraw;
        }
        animId = requestAnimationFrame(animate);
      } else {
        smoothFrameRef.current = targetFrameRef.current;
        running = false;
      }
    };
    const syncAnimation = () => {
      if (!running) {
        running = true;
        cancelAnimationFrame(animId);
        animId = requestAnimationFrame(animate);
      }
    };
    syncAnimationRef.current = syncAnimation;
    syncAnimation();

    return () => {
      window.removeEventListener('resize', handleResize);
      syncAnimationRef.current = null;
      cancelAnimationFrame(animId);
      stopped = true;
    };
  }, [getFramePath]);

  return (
    <div ref={containerRef} className="absolute inset-0 w-full h-full overflow-hidden">
      {/* Static fallback image — visible immediately while canvas loads Frame 1 */}
      <img
        src="/Generate_a_smooth_video/ezgif-frame-001.jpg"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover"
        style={{ objectPosition: '70% center' }}
      />

      {/* Main canvas scrubber */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full"
        style={{ filter: 'brightness(0.96) contrast(1.05) saturate(0.92)' }}
      />

      {/* ── Overlay layers for cinematic depth ── */}

      {/* Left vignette for text readability — only covers left ~45% */}
      <div className="absolute inset-y-0 left-0 w-[52%] bg-gradient-to-r from-[#050411] via-[#050411]/80 to-transparent pointer-events-none" />

      {/* Top dark fade for navbar readability */}
      <div className="absolute top-0 left-0 right-0 h-28 bg-gradient-to-b from-[#050411]/90 via-[#050411]/30 to-transparent pointer-events-none" />

      {/* Bottom fade to transition into next section */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#050411] to-transparent pointer-events-none" />

      {/* Ambient crimson/magenta glow behind portrait (right side) */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_45%,rgba(91,33,182,0.34)_0%,rgba(30,27,75,0.22)_45%,transparent_75%)] pointer-events-none mix-blend-screen" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_78%_38%,rgba(56,189,248,0.2)_0%,transparent_54%)] pointer-events-none mix-blend-screen" />
      <div className="cosmic-stars pointer-events-none absolute inset-0 opacity-45" />
    </div>
  );
}
