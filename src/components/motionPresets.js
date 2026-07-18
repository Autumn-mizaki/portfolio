// Shared Framer Motion variants + a reduced-motion helper.
// Framer Motion already disables transforms when the OS prefers reduced motion
// via <MotionConfig reducedMotion="user">, but we also keep transitions gentle.

export const pageVariants = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -8 },
}

export const pageTransition = {
  duration: 0.35,
  ease: [0.22, 1, 0.36, 1],
}

// Container that staggers its children in.
export const staggerContainer = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.08, delayChildren: 0.05 },
  },
}

// Individual item that rises + fades in (used with whileInView).
export const riseItem = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
}

// Springy hover for interactive cards.
export const hoverLift = {
  rest: { y: 0, scale: 1 },
  hover: {
    y: -6,
    scale: 1.015,
    transition: { type: 'spring', stiffness: 320, damping: 20 },
  },
}
