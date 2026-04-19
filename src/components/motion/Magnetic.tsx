"use client";

import { motion } from "framer-motion";

import { cn } from "@/lib/utils";

import { useMagnetic } from "@/hooks/useMagnetic";

type MagneticProps = {
  children: React.ReactNode;
  className?: string;
  strength?: number;
};

/**
 * Wraps interactive targets to add subtle cursor attraction (GPU-friendly translate).
 */
export function Magnetic({ children, className, strength = 0.32 }: MagneticProps) {
  const { ref, style, onMouseMove, onMouseLeave } = useMagnetic(strength);

  return (
    <motion.div
      ref={ref}
      style={style}
      className={cn("inline-flex will-change-transform", className)}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
    >
      {children}
    </motion.div>
  );
}
