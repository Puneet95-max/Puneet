"use client";

import { motion } from "framer-motion";

import { fadeUp, staggerContainer } from "@/lib/animation-variants";
import { IN_VIEW_MARGIN } from "@/lib/motion-config";
import { cn } from "@/lib/utils";

type StaggerRootProps = {
  children: React.ReactNode;
  className?: string;
};

/** Viewport-triggered stagger parent for section content. */
export function StaggerRoot({ children, className }: StaggerRootProps) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: IN_VIEW_MARGIN, amount: 0.15 }}
      variants={staggerContainer}
    >
      {children}
    </motion.div>
  );
}

type RevealChildProps = {
  children: React.ReactNode;
  className?: string;
};

export function RevealChild({ children, className }: RevealChildProps) {
  return (
    <motion.div variants={fadeUp} className={cn(className)}>
      {children}
    </motion.div>
  );
}
