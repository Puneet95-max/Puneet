"use client";

import { motion } from "framer-motion";

import { cn } from "@/lib/utils";

import { useCardTilt } from "@/hooks/useCardTilt";

type TiltCardProps = {
  children: React.ReactNode;
  className?: string;
  /** Max tilt in degrees (lower = subtler). */
  intensity?: number;
};

/**
 * Perspective tilt driven by pointer position inside the card.
 */
export function TiltCard({ children, className, intensity = 9 }: TiltCardProps) {
  const { ref, style, onMouseMove, onMouseLeave } = useCardTilt(intensity);

  return (
    <motion.div
      ref={ref}
      style={style}
      className={cn("will-change-transform [transform-style:preserve-3d]", className)}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
    >
      {children}
    </motion.div>
  );
}
