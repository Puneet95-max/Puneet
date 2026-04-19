"use client";

import { type MotionValue, useTransform } from "framer-motion";

import { useReducedMotionFlag } from "@/hooks/useReducedMotionFlag";

/**
 * Scroll-linked vertical shift (pixels). Zero when reduced motion is preferred.
 */
export function useParallaxShift(scrollY: MotionValue<number>, multiplier = 0.08) {
  const reduced = useReducedMotionFlag();
  return useTransform(scrollY, (v) => (reduced ? 0 : v * multiplier));
}
