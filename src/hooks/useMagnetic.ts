"use client";

import {
  type MotionValue,
  useMotionValue,
  useSpring,
} from "framer-motion";
import { useCallback, useMemo, useRef } from "react";

import { SPRING_SNAPPY } from "@/lib/motion-config";

import { useReducedMotionFlag } from "@/hooks/useReducedMotionFlag";

export type MagneticBind = {
  ref: React.RefObject<HTMLDivElement | null>;
  style: { x: MotionValue<number>; y: MotionValue<number> };
  onMouseMove: (e: React.MouseEvent) => void;
  onMouseLeave: () => void;
};

/**
 * Cursor attraction: content shifts slightly toward pointer. Uses springs for smooth 60fps motion.
 */
export function useMagnetic(strength = 0.32): MagneticBind {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotionFlag();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { ...SPRING_SNAPPY, stiffness: 380, damping: 26 });
  const sy = useSpring(y, { ...SPRING_SNAPPY, stiffness: 380, damping: 26 });

  const onMouseMove = useCallback(
    (e: React.MouseEvent) => {
      if (reduced) return;
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      x.set((e.clientX - cx) * strength);
      y.set((e.clientY - cy) * strength);
    },
    [reduced, strength, x, y],
  );

  const onMouseLeave = useCallback(() => {
    x.set(0);
    y.set(0);
  }, [x, y]);

  const style = useMemo(() => ({ x: sx, y: sy }), [sx, sy]);

  return {
    ref,
    style,
    onMouseMove: reduced ? () => {} : onMouseMove,
    onMouseLeave: reduced ? () => {} : onMouseLeave,
  };
}
