"use client";

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { useCallback, useRef } from "react";

import { cn } from "@/lib/utils";

const SPRING = { stiffness: 56, damping: 22, mass: 0.8 };

type HeroPerspectiveProps = {
  children: React.ReactNode;
  className?: string;
  /** Max tilt in degrees. */
  maxTilt?: number;
};

/**
 * Subtle 3D parallax on pointer move (premium hero depth).
 */
export function HeroPerspective({
  children,
  className,
  maxTilt = 3.5,
}: HeroPerspectiveProps) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const sx = useSpring(mx, SPRING);
  const sy = useSpring(my, SPRING);

  const rotateY = useTransform(sx, [0, 1], [maxTilt, -maxTilt]);
  const rotateX = useTransform(sy, [0, 1], [-maxTilt, maxTilt]);
  const translateZ = useTransform(sx, [0, 0.5, 1], [6, 0, 6]);

  const onMove = useCallback(
    (e: React.MouseEvent) => {
      if (reduced || !ref.current) return;
      const r = ref.current.getBoundingClientRect();
      mx.set((e.clientX - r.left) / r.width);
      my.set((e.clientY - r.top) / r.height);
    },
    [mx, my, reduced],
  );

  const onLeave = useCallback(() => {
    mx.set(0.5);
    my.set(0.5);
  }, [mx, my]);

  return (
    <div
      ref={ref}
      className={cn("relative", className)}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ perspective: 1400 }}
    >
      <motion.div
        className="will-change-transform"
        style={
          reduced
            ? undefined
            : {
                rotateX,
                rotateY,
                translateZ,
                transformStyle: "preserve-3d",
              }
        }
      >
        {children}
      </motion.div>
    </div>
  );
}
