"use client";

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { useEffect, useState } from "react";

import { SPRING_CURSOR, SPRING_CURSOR_OUTER } from "@/lib/motion-config";

/**
 * Custom cursor: dot + soft ring + glow. Desktop only; disabled when prefers-reduced-motion.
 */
export function CustomCursor() {
  const reduced = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, SPRING_CURSOR);
  const sy = useSpring(y, SPRING_CURSOR);
  const sxOuter = useSpring(x, SPRING_CURSOR_OUTER);
  const syOuter = useSpring(y, SPRING_CURSOR_OUTER);

  useEffect(() => {
    if (reduced) return;
    const mq = window.matchMedia("(min-width: 768px)");
    const apply = () => {
      const on = mq.matches;
      setEnabled(on);
      document.documentElement.classList.toggle("has-custom-cursor", on);
    };
    apply();
    mq.addEventListener("change", apply);
    return () => {
      mq.removeEventListener("change", apply);
      document.documentElement.classList.remove("has-custom-cursor");
    };
  }, [reduced]);

  useEffect(() => {
    if (!enabled || reduced) return;

    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);
    };
    const leave = () => setVisible(false);
    const enter = () => setVisible(true);

    window.addEventListener("mousemove", move, { passive: true });
    document.documentElement.addEventListener("mouseleave", leave);
    document.documentElement.addEventListener("mouseenter", enter);
    return () => {
      window.removeEventListener("mousemove", move);
      document.documentElement.removeEventListener("mouseleave", leave);
      document.documentElement.removeEventListener("mouseenter", enter);
    };
  }, [enabled, reduced, x, y]);

  if (reduced || !enabled) return null;

  return (
    <motion.div
      className="pointer-events-none fixed inset-0 z-[100] hidden md:block"
      style={{ opacity: visible ? 1 : 0 }}
      transition={{ duration: 0.2 }}
      aria-hidden
    >
      <motion.div
        className="absolute h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-400/12 blur-[100px] will-change-transform"
        style={{ left: sxOuter, top: syOuter }}
      />
      <motion.div
        className="absolute h-9 w-9 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/25 bg-white/[0.07] shadow-[0_0_40px_rgba(34,211,238,0.25)] backdrop-blur-sm will-change-transform"
        style={{ left: sxOuter, top: syOuter }}
      />
      <motion.div
        className="absolute h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-[0_0_20px_rgba(255,255,255,0.9)] will-change-transform"
        style={{ left: sx, top: sy }}
      />
    </motion.div>
  );
}
