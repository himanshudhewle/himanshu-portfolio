
import { useState, useEffect } from "react";

// =========================================
// SCROLL PROGRESS
// =========================================

export function useScrollProgress() {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    let animationFrameId = null;

    const updateProgress = () => {
      const totalHeight =
        document.documentElement.scrollHeight - window.innerHeight;

      const progress =
        totalHeight > 0
          ? Math.min(
            100,
            Math.max(0, (window.scrollY / totalHeight) * 100)
          )
          : 0;

      setScrollProgress((previous) =>
        Math.abs(previous - progress) < 0.1
          ? previous
          : progress
      );

      animationFrameId = null;
    };

    const scheduleUpdate = () => {
      if (animationFrameId !== null) return;

      animationFrameId = window.requestAnimationFrame(updateProgress);
    };

    window.addEventListener("scroll", scheduleUpdate, {
      passive: true,
    });

    window.addEventListener("resize", scheduleUpdate, {
      passive: true,
    });

    const resizeObserver =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(scheduleUpdate)
        : null;

    resizeObserver?.observe(document.documentElement);

    scheduleUpdate();

    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);

      resizeObserver?.disconnect();

      if (animationFrameId !== null) {
        window.cancelAnimationFrame(animationFrameId);
      }
    };
  }, []);

  return scrollProgress;
}

// =========================================
// ACTIVE SECTION
// =========================================

export function useActiveSection(sectionIds, offset = 200) {
  const [activeSection, setActiveSection] = useState(
    sectionIds[0] || ""
  );

  useEffect(() => {
    let animationFrameId = null;

    const updateActiveSection = () => {
      const scrollPosition = window.scrollY + offset;

      let currentSection = sectionIds[0] || "";

      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const element = document.getElementById(sectionIds[i]);

        if (!element) continue;

        const elementTop =
          element.getBoundingClientRect().top + window.scrollY;

        if (elementTop <= scrollPosition) {
          currentSection = sectionIds[i];
          break;
        }
      }

      setActiveSection((previous) =>
        previous === currentSection ? previous : currentSection
      );

      animationFrameId = null;
    };

    const scheduleUpdate = () => {
      if (animationFrameId !== null) return;

      animationFrameId = window.requestAnimationFrame(
        updateActiveSection
      );
    };

    window.addEventListener("scroll", scheduleUpdate, {
      passive: true,
    });

    window.addEventListener("resize", scheduleUpdate, {
      passive: true,
    });

    const resizeObserver =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(scheduleUpdate)
        : null;

    resizeObserver?.observe(document.documentElement);

    scheduleUpdate();

    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);

      resizeObserver?.disconnect();

      if (animationFrameId !== null) {
        window.cancelAnimationFrame(animationFrameId);
      }
    };
  }, [sectionIds, offset]);

  return activeSection;
}
