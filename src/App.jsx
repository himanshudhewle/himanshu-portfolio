import React, { useState, useEffect } from 'react';
import { MotionConfig } from 'framer-motion';
import ScrollProgress from './components/ScrollProgress';
import BackgroundCanvas from './components/BackgroundCanvas';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Projects from './components/Projects';
import EngineeringFocus from './components/EngineeringFocus';
import Skills from './components/Skills';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [canvasProgress, setCanvasProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      setCanvasProgress(progress);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);
    const resizeObserver = new ResizeObserver(handleScroll);
    resizeObserver.observe(document.body);
    handleScroll();
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      resizeObserver.disconnect();
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-x-hidden bg-[#050411] text-white selection:bg-[#8B5CF6]/40 selection:text-white">
        <ScrollProgress />
        <Navbar />

        <div className="pointer-events-none fixed inset-0 z-0">
          <BackgroundCanvas progress={canvasProgress} />
        </div>

        <div id="home" className="relative z-10 h-screen">
          <div className="relative h-screen w-full overflow-hidden">
            <Hero />
          </div>
        </div>

        <main className="relative z-10 flex flex-col">
          <Projects />
          <EngineeringFocus />
          <Skills />
          <Education />
          <Contact />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}
