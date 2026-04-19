"use client";

import { motion, useReducedMotion } from "framer-motion";

/**
 * Slow-moving floating frames / orbs for depth (landing-page polish).
 */
export function HeroFloatingDecor() {
  const reduced = useReducedMotion();

  const float = reduced
    ? {}
    : {
        y: [0, -14, 6, 0],
        x: [0, 10, -6, 0],
        rotate: [0, 3, -2, 0],
      };

  return (
    <div className="pointer-events-none absolute inset-0 z-[1] overflow-hidden">
      <motion.div
        className="absolute right-[6%] top-[18%] h-24 w-24 rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.07] to-transparent shadow-[0_0_60px_rgba(34,211,238,0.08)] backdrop-blur-sm sm:h-32 sm:w-32"
        animate={float}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-[28%] left-[4%] h-16 w-16 rounded-full border border-cyan-400/20 bg-cyan-500/5 sm:h-20 sm:w-20"
        animate={reduced ? {} : { y: [0, 12, -8, 0], scale: [1, 1.05, 0.98, 1] }}
        transition={{ duration: 11, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      />
      <motion.div
        className="absolute right-[12%] bottom-[22%] h-px w-32 bg-gradient-to-r from-transparent via-white/25 to-transparent sm:w-48"
        animate={reduced ? {} : { opacity: [0.25, 0.55, 0.3, 0.25], scaleX: [0.85, 1, 0.92, 0.85] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute left-[14%] top-[26%] h-2 w-2 rounded-full bg-violet-400/50 blur-[1px]"
        animate={reduced ? {} : { y: [0, -20, 5, 0], opacity: [0.4, 0.9, 0.5, 0.4] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut", delay: 2 }}
      />
      <motion.div
        className="absolute left-[-5%] top-[42%] h-[min(55vw,380px)] w-[min(55vw,380px)] rounded-full border border-white/[0.06] sm:left-[2%]"
        animate={
          reduced
            ? {}
            : { rotate: [0, 8, -5, 0], scale: [1, 1.02, 0.99, 1] }
        }
        transition={{ duration: 28, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}
