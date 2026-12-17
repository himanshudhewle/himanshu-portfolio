import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const PARTICLES = Array.from({ length: 32 }, (_, index) => ({
  id: index,
  left: `${(index * 37 + 7) % 98}%`,
  top: `${(index * 53 + 11) % 96}%`,
  duration: `${5 + (index % 7) * 0.8}s`,
  delay: `${-(index * 0.55)}s`,
  size: `${index % 5 === 0 ? 4 : 2}px`,
}));

const LIGHT_TRAILS = Array.from({ length: 8 }, (_, index) => ({
  id: index,
  delay: `${index * 0.32}s`,
}));

export default function Loader({ onComplete, isReady = false }) {
  const [progress, setProgress] = useState(0);

  const onCompleteRef = useRef(onComplete);
  const isReadyRef = useRef(isReady);

  const reduceMotion = useReducedMotion();

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    isReadyRef.current = isReady;
  }, [isReady]);

  useEffect(() => {
    const duration = reduceMotion ? 250 : 3600;
    const started = performance.now();

    let frameId;
    let finishTimer;
    let completed = false;

    const tick = (now) => {
      const elapsed = Math.min(1, (now - started) / duration);

      const easedProgress = 0.95 * (1 - Math.pow(1 - elapsed, 2.5));

      if (elapsed >= 1 && isReadyRef.current) {
        if (!completed) {
          completed = true;

          setProgress(100);

          finishTimer = window.setTimeout(() => onCompleteRef.current?.(), reduceMotion ? 0 : 650);
        }

        return;
      }

      setProgress(Math.min(95, Math.round(easedProgress * 100)));

      frameId = requestAnimationFrame(tick);
    };

    frameId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frameId);
      window.clearTimeout(finishTimer);
    };
  }, [reduceMotion]);

  const transition = (delay = 0, duration = 1) => ({
    delay: reduceMotion ? 0 : delay,
    duration: reduceMotion ? 0 : duration,
    ease: [0.22, 1, 0.36, 1],
  });

  return (
    <motion.div
      className="cinematic-loader tunnel-loader"
      role="status"
      aria-label={`Loading portfolio, ${progress}%`}
      aria-live="polite"
      initial={{ opacity: 1 }}
      exit={{
        opacity: 0,
        scale: reduceMotion ? 1 : 1.025,
        filter: reduceMotion ? 'none' : 'blur(8px)',
      }}
      transition={{
        duration: reduceMotion ? 0 : 0.8,
        ease: [0.76, 0, 0.24, 1],
      }}
    >
      {/* =================================
          TUNNEL BACKGROUND
      ================================= */}

      <div className="tunnel-scene" aria-hidden="true">
        <div className="tunnel-ceiling" />

        <div className="tunnel-frames">
          {Array.from({ length: 9 }, (_, index) => (
            <span key={index} />
          ))}
        </div>

        <div className="tunnel-side tunnel-side-left" />
        <div className="tunnel-side tunnel-side-right" />

        <div className="tunnel-floor">
          <div className="tunnel-floor-grid" />
          <div className="tunnel-floor-glow" />
          <div className="tunnel-floor-reflection" />
        </div>

        <div className="tunnel-fog tunnel-fog-left" />
        <div className="tunnel-fog tunnel-fog-right" />

        <div className="tunnel-center-glow" />

        <div className="tunnel-light-beam tunnel-light-beam-left" />
        <div className="tunnel-light-beam tunnel-light-beam-right" />

        <div className="tunnel-light-trails">
          {LIGHT_TRAILS.map((trail) => (
            <span
              key={trail.id}
              style={{
                '--trail-delay': trail.delay,
              }}
            />
          ))}
        </div>
      </div>

      {/* =================================
          FLOATING PARTICLES
      ================================= */}

      <div className="loader-particles" aria-hidden="true">
        {PARTICLES.map((particle) => (
          <span
            key={particle.id}
            style={{
              '--particle-left': particle.left,
              '--particle-top': particle.top,
              '--particle-duration': particle.duration,
              '--particle-delay': particle.delay,
              '--particle-size': particle.size,
            }}
          />
        ))}
      </div>

      {/* =================================
          DARK OVERLAY
      ================================= */}

      <div className="tunnel-vignette" aria-hidden="true" />

      {/* =================================
          MAIN CONTENT
      ================================= */}

      <div className="tunnel-content">
        <motion.div
          className="tunnel-heading"
          initial={
            reduceMotion
              ? false
              : {
                  opacity: 0,
                  y: 24,
                }
          }
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={transition(0.2, 0.9)}
        >
          {/* Welcome text */}

          <div className="tunnel-welcome">
            <span />
            WELCOME TO MY
            <span />
          </div>

          {/* Portfolio title */}

          <div className="tunnel-title-wrap">
            <motion.h1
              className="tunnel-title"
              initial={
                reduceMotion
                  ? false
                  : {
                      opacity: 0,
                      scale: 0.84,
                      y: 30,
                      filter: 'blur(12px)',
                    }
              }
              animate={{
                opacity: 1,
                scale: 1,
                y: 0,
                filter: 'blur(0px)',
              }}
              transition={transition(0.4, 1.15)}
            >
              PORTFOLIO
            </motion.h1>

            {/* CSS-controlled orbit */}
            <span className="tunnel-title-swoosh" aria-hidden="true" />

            {/* CSS-controlled background glow */}
            <span className="tunnel-title-glow" aria-hidden="true" />
          </div>

          {/* Subtitle */}

          <motion.p
            className="tunnel-subtitle"
            initial={
              reduceMotion
                ? false
                : {
                    opacity: 0,
                    y: 12,
                  }
            }
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={transition(0.9, 0.8)}
          >
            EXPLORE <i>•</i> DISCOVER <i>•</i> BE INSPIRED
          </motion.p>
        </motion.div>

        {/* =================================
            LOADING PROGRESS
        ================================= */}

        <motion.div
          className="tunnel-progress"
          initial={
            reduceMotion
              ? false
              : {
                  opacity: 0,
                  y: 18,
                }
          }
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={transition(1.05, 0.8)}
        >
          <div className="tunnel-progress-meta">
            <span className="tunnel-loading-label">
              <span className="tunnel-live-dot" />
              LOADING EXPERIENCE
            </span>

            <span className="tunnel-progress-number">{String(progress).padStart(2, '0')}%</span>
          </div>

          <div
            className="tunnel-progress-track"
            role="progressbar"
            aria-label="Portfolio loading progress"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={progress}
          >
            <motion.div
              className="tunnel-progress-fill"
              animate={{
                width: `${progress}%`,
              }}
              transition={{
                duration: reduceMotion ? 0 : 0.12,
                ease: 'linear',
              }}
            />

            <motion.span
              className="tunnel-progress-light"
              animate={
                reduceMotion
                  ? undefined
                  : {
                      x: ['-18px', '18px'],
                      opacity: [0.4, 1, 0.4],
                    }
              }
              transition={{
                duration: 1.4,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          </div>

          <div className="tunnel-progress-bottom">
            <span>INITIALIZING</span>
            <span>PLEASE WAIT</span>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
