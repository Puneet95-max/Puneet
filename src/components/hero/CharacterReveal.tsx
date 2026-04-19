"use client";

import { motion, useReducedMotion } from "framer-motion";

import { EASE_OUT } from "@/lib/motion-config";
import { cn } from "@/lib/utils";

type CharacterRevealProps = {
  text: string;
  className?: string;
  /** Applied to each character span (e.g. gradient text when parent bg-clip is unreliable). */
  charClassName?: string;
  /** Stagger delay between characters (seconds). */
  stagger?: number;
  /** Base delay before first character. */
  delay?: number;
};

/**
 * Character-by-character reveal (premium headline).
 */
export function CharacterReveal({
  text,
  className,
  charClassName,
  stagger = 0.022,
  delay = 0,
}: CharacterRevealProps) {
  const reduced = useReducedMotion();

  const chars = text.split("");

  return (
    <span className={cn("inline", className)}>
      {chars.map((c, i) => (
        <motion.span
          key={`${i}-${c}`}
          className={cn("inline-block will-change-transform", charClassName)}
          initial={
            reduced
              ? { opacity: 0 }
              : {
                  opacity: 0,
                  y: 22,
                  rotateX: -52,
                  scale: 0.92,
                  filter: "blur(10px)",
                }
          }
          animate={{ opacity: 1, y: 0, rotateX: 0, scale: 1, filter: "blur(0px)" }}
          transition={{
            delay: delay + i * stagger,
            duration: reduced ? 0.35 : 0.52,
            ease: EASE_OUT,
          }}
          style={{ transformStyle: "preserve-3d" }}
        >
          {c === " " ? "\u00A0" : c}
        </motion.span>
      ))}
    </span>
  );
}

type WordRevealProps = {
  text: string;
  className?: string;
  stagger?: number;
  delay?: number;
};

/** Word-by-word fade for subheadings. */
export function WordReveal({
  text,
  className,
  stagger = 0.06,
  delay = 0,
}: WordRevealProps) {
  const reduced = useReducedMotion();
  const words = text.split(" ");

  return (
    <span className={cn("inline", className)}>
      {words.map((word, i) => (
        <motion.span
          key={`${i}-${word}`}
          className="inline-block mr-[0.28em] last:mr-0"
          initial={reduced ? { opacity: 0 } : { opacity: 0, y: 12, filter: "blur(6px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{
            delay: delay + i * stagger,
            duration: 0.5,
            ease: EASE_OUT,
          }}
        >
          {word}
        </motion.span>
      ))}
    </span>
  );
}
