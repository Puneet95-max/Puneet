"use client";

import { useReducedMotion } from "framer-motion";

/**
 * `true` when the user prefers reduced motion. Treats Framer's `null` (SSR) as `false`.
 */
export function useReducedMotionFlag(): boolean {
  const reduced = useReducedMotion();
  return reduced === true;
}
