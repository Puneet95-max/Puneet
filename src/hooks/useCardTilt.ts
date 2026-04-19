"use client";

import {
  useMotionValue,
  useSpring,
} from "framer-motion";
import { useCallback, useRef } from "react";

import { SPRING_SOFT } from "@/lib/motion-config";

import { useReducedMotionFlag } from "@/hooks/useReducedMotionFlag";

const springRotate = { ...SPRING_SOFT, stiffness: 320, damping: 34, mass: 0.5 };

/**
 * 3D tilt from pointer position within the card (rotateX / rotateY in degrees).
 */
export function useCardTilt(maxDeg = 9) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotionFlag();
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const srx = useSpring(rx, springRotate);
  const sry = useSpring(ry, springRotate);

  const onMouseMove = useCallback(
    (e: React.MouseEvent) => {
      if (reduced) return;
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      ry.set(px * maxDeg * 2.2);
      rx.set(-py * maxDeg * 2.2);
    },
    [reduced, maxDeg, rx, ry],
  );

  const onMouseLeave = useCallback(() => {
    rx.set(0);
    ry.set(0);
  }, [rx, ry]);

  return {
    ref,
    style: reduced
      ? undefined
      : {
          rotateX: srx,
          rotateY: sry,
          transformPerspective: 1100,
        },
    onMouseMove,
    onMouseLeave,
  };
}
