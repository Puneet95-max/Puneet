"use client";

import { motion } from "framer-motion";
import { Sparkle } from "lucide-react";

import { TiltCard } from "@/components/motion/TiltCard";
import { timeline } from "@/lib/data";
import { RevealChild, StaggerRoot } from "@/components/motion/SectionReveal";
import { sectionHeader } from "@/lib/animation-variants";
import { IN_VIEW_MARGIN } from "@/lib/motion-config";

export function Experience() {
  return (
    <section id="experience" className="section-shell">
      <div className="container-page">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: IN_VIEW_MARGIN }}
          variants={sectionHeader}
          className="mb-14 max-w-2xl"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-fuchsia-300/90">
            Journey
          </p>
          <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-semibold text-white sm:text-4xl">
            From foundations to advanced delivery
          </h2>
          <p className="mt-4 text-[var(--muted-foreground)]">
            A condensed arc of how I evolved from shipping basics to owning complex, realtime
            systems.
          </p>
        </motion.div>

        <div className="relative pl-8 sm:pl-10">
          <div className="absolute left-[15px] top-3 bottom-3 w-px bg-gradient-to-b from-cyan-400/60 via-violet-500/50 to-fuchsia-500/40 sm:left-[19px]" />

          <StaggerRoot className="space-y-10">
            {timeline.map((step) => (
              <RevealChild key={step.period}>
                <div className="relative">
                  <motion.div
                    className="absolute -left-[23px] top-2 flex h-8 w-8 items-center justify-center rounded-full border border-cyan-400/35 bg-[#07051a] shadow-[0_0_28px_rgba(34,211,238,0.35)] sm:-left-[27px]"
                    whileHover={{ scale: 1.08, rotate: 8 }}
                    transition={{ type: "spring", stiffness: 400, damping: 22 }}
                  >
                    <Sparkle className="h-3.5 w-3.5 text-cyan-200" aria-hidden />
                  </motion.div>

                  <TiltCard intensity={5}>
                    <motion.div
                      className="glow-card rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.08] to-white/[0.02] p-6 backdrop-blur-2xl sm:p-8"
                      whileHover={{ y: -3 }}
                      transition={{ duration: 0.25 }}
                    >
                      <p className="text-xs font-semibold uppercase tracking-[0.28em] text-cyan-300/90">
                        {step.period}
                      </p>
                      <h3 className="mt-2 font-[family-name:var(--font-display)] text-xl font-semibold text-white sm:text-2xl">
                        {step.title}
                      </h3>
                      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--muted-foreground)] sm:text-base">
                        {step.description}
                      </p>
                    </motion.div>
                  </TiltCard>
                </div>
              </RevealChild>
            ))}
          </StaggerRoot>
        </div>
      </div>
    </section>
  );
}
