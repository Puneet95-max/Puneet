/** Shared easing and timing tuned for ~60fps, low jank (GPU-friendly transforms only). */

export const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export const EASE_IN_OUT = [0.45, 0, 0.55, 1] as const;

export const DURATION = {
  fast: 0.28,
  base: 0.45,
  slow: 0.65,
} as const;

/** Snappy springs for magnetic UI — high damping avoids oscillation. */
export const SPRING_SNAPPY = { type: "spring" as const, stiffness: 420, damping: 28, mass: 0.45 };

export const SPRING_SOFT = { type: "spring" as const, stiffness: 280, damping: 32, mass: 0.55 };

export const SPRING_CURSOR = { stiffness: 520, damping: 36, mass: 0.35 };

export const SPRING_CURSOR_OUTER = { stiffness: 240, damping: 32, mass: 0.5 };

/** Default viewport margin for section reveals (fraction of viewport). */
export const IN_VIEW_MARGIN = "-12%";
