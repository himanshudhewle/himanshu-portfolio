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

export default function App() {
  const [showLoader, setShowLoader] = useState(true);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-x-clip bg-[#050411] text-white selection:bg-[#8B5CF6]/40 selection:text-white">
        <AnimatePresence mode="wait">
          {showLoader && <Loader onComplete={() => setShowLoader(false)} />}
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
