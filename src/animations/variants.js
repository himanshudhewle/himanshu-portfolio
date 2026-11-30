
const smoothEase = [0.22, 1, 0.36, 1];

const standardTransition = {
  duration: 0.55,
  ease: smoothEase,
};

// Fade In
export const fadeIn = {
  hidden: {
    opacity: 0,
  },
  visible: {
    opacity: 1,
    transition: standardTransition,
  },
};

// Slide Up
export const slideUp = {
  hidden: {
    opacity: 0,
    y: 18,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: standardTransition,
  },
};

// Slide Down
export const slideDown = {
  hidden: {
    opacity: 0,
    y: -18,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: standardTransition,
  },
};

// Slide Left
export const slideInLeft = {
  hidden: {
    opacity: 0,
    x: -22,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: standardTransition,
  },
};

// Slide Right
export const slideInRight = {
  hidden: {
    opacity: 0,
    x: 22,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: standardTransition,
  },
};

// Scale In
export const scaleIn = {
  hidden: {
    opacity: 0,
    scale: 0.97,
  },
  visible: {
    opacity: 1,
    scale: 1,
    transition: standardTransition,
  },
};

// Stagger Container
export const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.07,
      delayChildren: 0.03,
    },
  },
};

// Fast Stagger
export const fastStagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.04,
    },
  },
};

// Card Hover
export const cardHover = {
  initial: {
    y: 0,
  },
  hover: {
    y: -4,
    transition: {
      duration: 0.2,
      ease: smoothEase,
    },
  },
};

// Button Hover
export const buttonHover = {
  initial: {
    scale: 1,
  },
  hover: {
    scale: 1.02,
    transition: {
      duration: 0.18,
      ease: smoothEase,
    },
  },
  tap: {
    scale: 0.98,
    transition: {
      duration: 0.1,
    },
  },
};

// Subtle Glow
export const pulseGlow = {
  initial: {
    opacity: 0.4,
  },
  animate: {
    opacity: [0.4, 0.6, 0.4],
    transition: {
      duration: 6,
      repeat: Infinity,
      ease: "easeInOut",
    },
  },
};

// Floating Animation
export const floatAnimation = {
  animate: {
    y: [0, -5, 0],
    transition: {
      duration: 6,
      repeat: Infinity,
      ease: "easeInOut",
    },
  },
};

// Rotate Animation
export const rotateAnimation = {
  animate: {
    rotate: 360,
    transition: {
      duration: 35,
      repeat: Infinity,
      ease: "linear",
    },
  },
};

// Blur Reveal
// Uses opacity and movement rather than an animated blur filter.
export const blurReveal = {
  hidden: {
    opacity: 0,
    y: 12,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: standardTransition,
  },
};

// Text Reveal
export const textReveal = {
  hidden: {
    opacity: 0,
    y: 12,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: standardTransition,
  },
};

// Image Reveal
export const imageReveal = {
  hidden: {
    opacity: 0,
    scale: 1.02,
  },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.65,
      ease: smoothEase,
    },
  },
};
