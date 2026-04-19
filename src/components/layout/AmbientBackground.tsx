"use client";

import { motion, useReducedMotion, useScroll } from "framer-motion";

import { useParallaxShift } from "@/hooks/useParallaxShift";

/**
 * Layered gradients + grid; vertical scroll drives subtle parallax (transform-only).
 */
export function AmbientBackground() {
  const reduced = useReducedMotion();
  const { scrollY } = useScroll();
  const ySlow = useParallaxShift(scrollY, 0.09);
  const yFast = useParallaxShift(scrollY, -0.055);
  const yMid = useParallaxShift(scrollY, 0.04);

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="bg-grid absolute inset-0 opacity-70" />
      <motion.div
        className="absolute -left-[20%] top-[-10%] h-[520px] w-[520px] rounded-full bg-cyan-500/20 blur-[120px] will-change-transform"
        style={{ y: ySlow }}
        animate={
          reduced === true
            ? undefined
            : {
                x: [0, 40, 0],
                scale: [1, 1.05, 1],
              }
        }
        transition={
          reduced === true ? undefined : { duration: 18, repeat: Infinity, ease: "easeInOut" }
        }
      />
      <motion.div
        className="absolute -right-[15%] top-[20%] h-[480px] w-[480px] rounded-full bg-violet-600/18 blur-[110px] will-change-transform"
        style={{ y: yFast }}
        animate={
          reduced === true
            ? undefined
            : {
                x: [0, -35, 0],
                scale: [1, 1.08, 1],
              }
        }
        transition={
          reduced === true ? undefined : { duration: 22, repeat: Infinity, ease: "easeInOut" }
        }
      />
      <motion.div
        className="absolute bottom-[-15%] left-[25%] h-[420px] w-[420px] rounded-full bg-fuchsia-500/12 blur-[100px] will-change-transform"
        style={{ y: yMid }}
        animate={reduced === true ? undefined : { x: [0, 25, 0] }}
        transition={
          reduced === true ? undefined : { duration: 20, repeat: Infinity, ease: "easeInOut" }
        }
      />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#030014]/40 to-[#030014]" />
    </div>
  );
}
