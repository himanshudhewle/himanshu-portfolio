
import React, { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

const TOTAL_FRAMES = 238;
const MAX_CONCURRENT_LOADS = 4;
const FRAME_RADIUS = 3;
const MAX_DPR = 1.5;
const MAX_FALLBACK_DISTANCE = 12;

const getFramePath = (index) => {
  const padded = String(index).padStart(3, "0");
  return `/Generate_a_smooth_video/ezgif-frame-${padded}.jpg`;
};

export default function BackgroundCanvas({ progress = 0 }) {
  const shouldReduceMotion = useReducedMotion();

  const canvasRef = useRef(null);
  const containerRef = useRef(null);

  const framesRef = useRef(new Array(TOTAL_FRAMES + 1));

  const smoothFrameRef = useRef(1);
  const targetFrameRef = useRef(1);
  const lastDrawnFrameRef = useRef(-1);

  const animationRef = useRef(null);
  const requestFramesRef = useRef(null);

  // Update target frame when scroll progress changes.
  useEffect(() => {
    const clamped = shouldReduceMotion
      ? 0
      : Math.max(0, Math.min(1, progress));

    targetFrameRef.current =
      1 + clamped * (TOTAL_FRAMES - 1);

    requestFramesRef.current?.(
      Math.round(targetFrameRef.current)
    );

    animationRef.current?.();
  }, [progress, shouldReduceMotion]);

  useEffect(() => {
    if (shouldReduceMotion) return;

    const canvas = canvasRef.current;
    const container = containerRef.current;

    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d", {
      alpha: true,
    });

    if (!ctx) return;

    let stopped = false;
    let animationId = null;
    let running = false;

    const pending = new Set();
    const loading = new Map();
    const failed = new Set();

    // Find a loaded frame close to the requested frame.
    const getAvailableFrame = (index) => {
      const exact = framesRef.current[index];

      if (exact?.complete && exact.naturalWidth > 0) {
        return { image: exact, index };
      }

      for (
        let offset = 1;
        offset <= MAX_FALLBACK_DISTANCE;
        offset++
      ) {
        const previousIndex = index - offset;
        const nextIndex = index + offset;

        if (previousIndex >= 1) {
          const previous = framesRef.current[previousIndex];

          if (previous?.complete && previous.naturalWidth > 0) {
            return {
              image: previous,
              index: previousIndex,
            };
          }
        }

        if (nextIndex <= TOTAL_FRAMES) {
          const next = framesRef.current[nextIndex];

          if (next?.complete && next.naturalWidth > 0) {
            return {
              image: next,
              index: nextIndex,
            };
          }
        }
      }

      return null;
    };

    // Draw a specific image onto the canvas.
    const drawFrame = (img) => {
      if (!img || stopped) return false;

      const cw = canvas.width;
      const ch = canvas.height;

      const iw = img.naturalWidth;
      const ih = img.naturalHeight;

      if (!iw || !ih || !cw || !ch) return false;

      const mobile = container.clientWidth < 768;

      const scale =
        Math.max(cw / iw, ch / ih) *
        (mobile ? 1 : 1.08);

      const renderW = Math.round(iw * scale);
      const renderH = Math.round(ih * scale);

      const extraW = renderW - cw;
      const extraH = renderH - ch;

      const offsetX = mobile
        ? Math.round(extraW * 0.42)
        : -Math.round(extraW * 0.28);

      const offsetY = -Math.round(extraH * 0.5);

      ctx.clearRect(0, 0, cw, ch);

      ctx.drawImage(
        img,
        -offsetX,
        offsetY,
        renderW,
        renderH
      );

      return true;
    };

    // Draw the closest available frame.
    const drawCurrentFrame = () => {
      const frame = Math.min(
        TOTAL_FRAMES,
        Math.max(1, Math.round(smoothFrameRef.current))
      );

      const available = getAvailableFrame(frame);

      if (!available) return;

      // Track the actual image index, not the target index.
      if (available.index === lastDrawnFrameRef.current) {
        return;
      }

      const drawn = drawFrame(available.image);

      if (drawn) {
        lastDrawnFrameRef.current = available.index;
      }
    };

    // Resize canvas according to device pixel ratio.
    const handleResize = () => {
      if (stopped) return;

      const rect = container.getBoundingClientRect();

      const mobile = rect.width < 768;

      const dpr = Math.min(
        window.devicePixelRatio || 1,
        mobile ? 1.25 : MAX_DPR
      );

      const width = Math.max(1, Math.round(rect.width));
      const height = Math.max(1, Math.round(rect.height));

      const canvasWidth = Math.round(width * dpr);
      const canvasHeight = Math.round(height * dpr);

      if (
        canvas.width !== canvasWidth ||
        canvas.height !== canvasHeight
      ) {
        canvas.width = canvasWidth;
        canvas.height = canvasHeight;

        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = "high";

        lastDrawnFrameRef.current = -1;

        drawCurrentFrame();
      }
    };

    // Process pending image requests.
    const pumpQueue = () => {
      if (stopped) return;

      while (
        loading.size < MAX_CONCURRENT_LOADS &&
        pending.size > 0
      ) {
        const target = Math.round(targetFrameRef.current);

        // Prioritize images closest to the current scroll position.
        let closestIndex = -1;
        let closestDistance = Infinity;

        for (const index of pending) {
          const distance = Math.abs(index - target);

          if (distance < closestDistance) {
            closestDistance = distance;
            closestIndex = index;
          }
        }

        if (closestIndex === -1) break;

        pending.delete(closestIndex);

        if (
          framesRef.current[closestIndex] ||
          loading.has(closestIndex) ||
          failed.has(closestIndex)
        ) {
          continue;
        }

        const img = new Image();

        img.decoding = "async";
        img.fetchPriority =
          closestIndex === target ? "high" : "low";

        loading.set(closestIndex, img);

        img.onload = () => {
          if (stopped) return;

          framesRef.current[closestIndex] = img;
          loading.delete(closestIndex);

          // Redraw when the correct frame becomes available.
          drawCurrentFrame();

          pumpQueue();
        };

        img.onerror = () => {
          if (stopped) return;

          loading.delete(closestIndex);
          failed.add(closestIndex);

          if (import.meta.env.DEV) {
            console.warn(
              `Failed to load background frame ${closestIndex}`
            );
          }

          pumpQueue();
        };

        img.src = getFramePath(closestIndex);
      }
    };

    // Request frames around the current scroll position.
    const requestFrames = (center) => {
      if (stopped) return;

      const safeCenter = Math.min(
        TOTAL_FRAMES,
        Math.max(1, center)
      );

      // Remove outdated pending requests.
      for (const index of pending) {
        if (Math.abs(index - safeCenter) > 10) {
          pending.delete(index);
        }
      }

      for (
        let offset = -FRAME_RADIUS;
        offset <= FRAME_RADIUS;
        offset++
      ) {
        const index = safeCenter + offset;

        if (
          index < 1 ||
          index > TOTAL_FRAMES ||
          framesRef.current[index] ||
          loading.has(index) ||
          failed.has(index)
        ) {
          continue;
        }

        pending.add(index);
      }

      pumpQueue();
    };

    requestFramesRef.current = requestFrames;

    // Smoothly move towards the target frame.
    const animate = () => {
      if (stopped) return;

      const diff =
        targetFrameRef.current - smoothFrameRef.current;

      if (Math.abs(diff) > 0.015) {
        smoothFrameRef.current += diff * 0.18;

        drawCurrentFrame();

        animationId = requestAnimationFrame(animate);
      } else {
        smoothFrameRef.current = targetFrameRef.current;

        drawCurrentFrame();

        running = false;
        animationId = null;
      }
    };

    const syncAnimation = () => {
      if (stopped || running) return;

      running = true;
      animationId = requestAnimationFrame(animate);
    };

    animationRef.current = syncAnimation;

    // Observe container size changes.
    const resizeObserver =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(handleResize)
        : null;

    resizeObserver?.observe(container);

    window.addEventListener("resize", handleResize, {
      passive: true,
    });

    handleResize();

    // Load the first frame.
    const firstImg = new Image();

    firstImg.decoding = "async";
    firstImg.fetchPriority = "high";

    loading.set(1, firstImg);

    firstImg.onload = () => {
      if (stopped) return;

      framesRef.current[1] = firstImg;
      loading.delete(1);

      smoothFrameRef.current = 1;

      drawCurrentFrame();

      requestFrames(1);
    };

    firstImg.onerror = () => {
      if (stopped) return;

      loading.delete(1);
      failed.add(1);
    };

    firstImg.src = getFramePath(1);

    // Request frames for the initial scroll position.
    requestFrames(
      Math.round(targetFrameRef.current)
    );

    syncAnimation();

    return () => {
      stopped = true;

      resizeObserver?.disconnect();

      window.removeEventListener("resize", handleResize);

      if (animationId !== null) {
        cancelAnimationFrame(animationId);
      }

      loading.forEach((img) => {
        img.onload = null;
        img.onerror = null;
        img.src = "";
      });

      loading.clear();
      pending.clear();

      requestFramesRef.current = null;
      animationRef.current = null;
    };
  }, [shouldReduceMotion]);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 h-full w-full overflow-hidden"
    >
      {/* Static fallback */}
      <img
        src="/Generate_a_smooth_video/ezgif-frame-001.jpg"
        alt=""
        aria-hidden="true"
        fetchPriority="high"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover"
        style={{
          objectPosition: "70% center",
        }}
      />

      {/* Animated canvas */}
      {!shouldReduceMotion && (
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="absolute inset-0 h-full w-full"
          style={{
            filter: "brightness(0.96) contrast(1.05) saturate(0.92)",
          }}
        />
      )}

      {/* Left vignette */}
      <div
        className="pointer-events-none absolute inset-y-0 left-0 w-[52%] bg-gradient-to-r from-[#050411] via-[#050411]/80 to-transparent"
      />

      {/* Top navbar overlay */}
      <div
        className="pointer-events-none absolute left-0 right-0 top-0 h-28 bg-gradient-to-b from-[#050411]/90 via-[#050411]/30 to-transparent"
      />

      {/* Bottom section transition */}
      <div
        className="pointer-events-none absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#050411] to-transparent"
      />

      {/* Purple ambient glow */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_75%_45%,rgba(91,33,182,0.34)_0%,rgba(30,27,75,0.22)_45%,transparent_75%)] mix-blend-screen"
      />

      {/* Cyan ambient glow */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_78%_38%,rgba(56,189,248,0.2)_0%,transparent_54%)] mix-blend-screen"
      />

      {/* Cosmic stars */}
      <div
        className="cosmic-stars pointer-events-none absolute inset-0 opacity-45"
      />
    </div>
  );
}
