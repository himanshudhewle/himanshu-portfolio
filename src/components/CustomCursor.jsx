
import { useEffect, useState } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from "framer-motion";

export default function CustomCursor() {
  const [isEnabled, setIsEnabled] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isPointer, setIsPointer] = useState(false);

  const shouldReduceMotion = useReducedMotion();

  // Direct cursor position values: no React re-render on mouse movement.
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  // Faster inner dot.
  const dotX = useSpring(cursorX, {
    damping: 30,
    stiffness: 450,
    mass: 0.1,
  });

  const dotY = useSpring(cursorY, {
    damping: 30,
    stiffness: 450,
    mass: 0.1,
  });

  // Slower outer follower ring.
  const ringX = useSpring(cursorX, {
    damping: 25,
    stiffness: 220,
    mass: 0.2,
  });

  const ringY = useSpring(cursorY, {
    damping: 25,
    stiffness: 220,
    mass: 0.2,
  });

  // Enable only when a fine pointer is available.
  useEffect(() => {
    const pointerQuery = window.matchMedia("(any-pointer: fine)");

    const updatePointerSupport = () => {
      setIsEnabled(pointerQuery.matches);
    };

    updatePointerSupport();

    pointerQuery.addEventListener("change", updatePointerSupport);

    return () => {
      pointerQuery.removeEventListener("change", updatePointerSupport);
    };
  }, []);

  // Track pointer movement without updating React position state.
  useEffect(() => {
    if (!isEnabled || shouldReduceMotion) return;

    const handlePointerMove = (event) => {
      // Hide the custom cursor while using a touchscreen.
      if (event.pointerType === "touch") {
        setIsVisible(false);
        setIsPointer(false);
        return;
      }

      cursorX.set(event.clientX);
      cursorY.set(event.clientY);

      setIsVisible(true);

      const target = event.target;

      const interactive =
        target instanceof Element &&
        target.closest(
          'a, button, input, textarea, select, label, summary, [role="button"], [role="link"], [tabindex]:not([tabindex="-1"]), .cursor-pointer'
        );

      setIsPointer((previous) => {
        const next = Boolean(interactive);
        return previous === next ? previous : next;
      });
    };

    const handlePointerLeave = () => {
      setIsVisible(false);
      setIsPointer(false);
    };

    window.addEventListener("pointermove", handlePointerMove, {
      passive: true,
    });

    document.addEventListener("mouseleave", handlePointerLeave);
    window.addEventListener("blur", handlePointerLeave);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("mouseleave", handlePointerLeave);
      window.removeEventListener("blur", handlePointerLeave);
    };
  }, [
    isEnabled,
    shouldReduceMotion,
    cursorX,
    cursorY,
  ]);

  // Keep the native cursor when custom cursor is unavailable.
  if (!isEnabled || !isVisible || shouldReduceMotion) {
    return null;
  }

  return (
    <>
      {/* Inner Dot */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[99998] h-2 w-2 rounded-full bg-[#22D3EE] mix-blend-difference"
        style={{
          x: dotX,
          y: dotY,
        }}
        animate={{
          x: undefined,
          y: undefined,
          scale: isPointer ? 1.8 : 1,
        }}
        transition={{
          type: "spring",
          damping: 30,
          stiffness: 450,
          mass: 0.1,
        }}
      />

      {/* Outer Follower Ring */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[99997] h-8 w-8 rounded-full border border-[#8B5CF6]/60"
        style={{
          x: ringX,
          y: ringY,
        }}
        animate={{
          scale: isPointer ? 1.5 : 1,
          backgroundColor: isPointer
            ? "rgba(139, 92, 246, 0.15)"
            : "transparent",
          borderColor: isPointer
            ? "#22D3EE"
            : "rgba(139, 92, 246, 0.5)",
        }}
        transition={{
          type: "spring",
          damping: 25,
          stiffness: 220,
          mass: 0.2,
        }}
      />
    </>
  );
}
