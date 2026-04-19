"use client";

import { motion } from "framer-motion";

import { ArchitectureFlowDiagram } from "@/components/skills/ArchitectureFlowDiagram";
import { sectionHeader } from "@/lib/animation-variants";
import { IN_VIEW_MARGIN } from "@/lib/motion-config";

export function Skills() {
  return (
    <section id="skills" className="section-shell">
      <div className="container-page">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: IN_VIEW_MARGIN }}
          variants={sectionHeader}
          className="mb-12 text-center md:text-left"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-violet-300/90">
            Systems
          </p>
          <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-semibold text-white sm:text-4xl">
            Architecture & delivery surface
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-[var(--muted-foreground)] md:mx-0">
            How requests move through realtime channels, services, APIs, and tenant boundaries —
            the same mental model I use when designing production systems.
          </p>
        </motion.div>

        <ArchitectureFlowDiagram />
      </div>
    </section>
  );
}
