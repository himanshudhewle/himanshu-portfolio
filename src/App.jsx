import React, { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import Loader from './components/Loader';

import ScrollProgress from './components/ScrollProgress';
import BackgroundCanvas from './components/BackgroundCanvas';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import EngineeringFocus from './components/EngineeringFocus';
import Skills from './components/Skills';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';

// Background scroll tracking
function BackgroundCanvasLayer() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let animationFrameId = null;

    const updateProgress = () => {
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;

      const nextProgress =
        scrollHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollHeight)) : 0;

      setProgress((previous) => {
        if (Math.abs(previous - nextProgress) < 0.001) {
          return previous;
        }

        return nextProgress;
      });

      animationFrameId = null;
    };

    const scheduleUpdate = () => {
      if (animationFrameId !== null) return;

      animationFrameId = window.requestAnimationFrame(updateProgress);
    };

    window.addEventListener('scroll', scheduleUpdate, {
      passive: true,
    });

    window.addEventListener('resize', scheduleUpdate, {
      passive: true,
    });

    const resizeObserver =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(scheduleUpdate) : null;

    resizeObserver?.observe(document.documentElement);

    scheduleUpdate();

    return () => {
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);

      resizeObserver?.disconnect();

      if (animationFrameId !== null) {
        window.cancelAnimationFrame(animationFrameId);
      }
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-0" aria-hidden="true">
      <BackgroundCanvas progress={progress} />
    </div>
  );
}

// Wait until the portfolio's initial page content and visual assets are ready.
async function waitForPortfolioAssets() {
  // Wait for the browser's complete load event.
  if (document.readyState !== 'complete') {
    await new Promise((resolve) => {
      window.addEventListener('load', resolve, { once: true });
    });
  }

  // Wait for web fonts.
  if (document.fonts?.ready) {
    await document.fonts.ready;
  }

  // Allow React and the browser to render.
  await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));

  // Load images from every section, including lazy-loaded images.
  const images = Array.from(document.images);

  await Promise.all(
    images.map((img) => {
      img.loading = 'eager';

      const waitForImage = new Promise((resolve) => {
        if (img.complete) {
          resolve();
          return;
        }

        const finish = () => resolve();

        img.addEventListener('load', finish, { once: true });
        img.addEventListener('error', finish, { once: true });
      });

      const decodeImage = img.decode ? img.decode().catch(() => undefined) : Promise.resolve();

      // Avoid waiting forever for a failed or stalled image.
      const timeout = new Promise((resolve) => {
        window.setTimeout(resolve, 15000);
      });

      return Promise.race([Promise.all([waitForImage, decodeImage]), timeout]);
    })
  );
}

export default function App() {
  const [showLoader, setShowLoader] = useState(true);
  const [isAppReady, setIsAppReady] = useState(false);

  // Lock page scrolling while the loader is visible.
  useEffect(() => {
    if (!showLoader) return;

    const previousBodyOverflow = document.body.style.overflow;
    const previousHtmlOverflow = document.documentElement.style.overflow;
    const previousBodyOverscroll = document.body.style.overscrollBehavior;

    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overscrollBehavior = 'none';

    return () => {
      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflow = previousHtmlOverflow;
      document.body.style.overscrollBehavior = previousBodyOverscroll;
    };
  }, [showLoader]);

  // Check whether the portfolio is ready.
  useEffect(() => {
    let cancelled = false;

    waitForPortfolioAssets().then(() => {
      if (!cancelled) {
        setIsAppReady(true);
      }
    });

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-x-clip bg-[#050411] text-white selection:bg-[#8B5CF6]/40 selection:text-white">
        {/* Loading screen */}
        <AnimatePresence mode="wait">
          {showLoader && <Loader isReady={isAppReady} onComplete={() => setShowLoader(false)} />}
        </AnimatePresence>

        <ScrollProgress />

        <Navbar />

        <BackgroundCanvasLayer />

        <main className="relative z-10 flex flex-col">
          {/* Home */}
          <section id="home" className="relative z-10 min-h-[100svh]">
            <Hero />
          </section>

          {/* About */}
          <About />

          {/* Projects */}
          <Projects />

          {/* Engineering Approach */}
          <EngineeringFocus />

          {/* Skills */}
          <Skills />

          {/* Education */}
          <Education />

          {/* Contact */}
          <Contact />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}
