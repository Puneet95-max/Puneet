import { EASE_OUT } from "@/lib/motion-config";

/** Parent: orchestrates staggered children. */
export const staggerContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.09,
      delayChildren: 0.06,
    },
  },
} as const;

/** Single block fade + lift. */
export const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: EASE_OUT },
  },
} as const;

/** Softer vertical motion for dense grids. */
export const fadeUpTight = {
  hidden: { opacity: 0, y: 14 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.42, ease: EASE_OUT },
  },
} as const;

/** Section intro title block. */
export const sectionHeader = {
  hidden: { opacity: 0, y: 26 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: EASE_OUT },
  },
} as const;

/** Cards / tiles in a grid. */
export const staggerItem = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.48, ease: EASE_OUT },
  },
} as const;

export const tapScale = { scale: 0.985 };
export const hoverScale = { scale: 1.02 };
export const hoverScaleSubtle = { scale: 1.012 };
