"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Github } from "lucide-react";

import { TiltCard } from "@/components/motion/TiltCard";
import { AnimatedLink } from "@/components/ui/animated-button";
import { projects } from "@/lib/data";
import { cn } from "@/lib/utils";
import { RevealChild, StaggerRoot } from "@/components/motion/SectionReveal";
import { sectionHeader } from "@/lib/animation-variants";
import { IN_VIEW_MARGIN } from "@/lib/motion-config";

export function Projects() {
  return (
    <section id="projects" className="section-shell">
      <div className="container-page">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: IN_VIEW_MARGIN }}
          variants={sectionHeader}
          className="mb-14 max-w-2xl"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-cyan-300/90">
            Selected work
          </p>
          <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-semibold text-white sm:text-4xl">
            Projects that demonstrate range
          </h2>
          <p className="mt-4 text-[var(--muted-foreground)]">
            Realtime collaboration, multi-tenant SaaS, content platforms, and API-first backends —
            each crafted with clear architecture and obsessive attention to detail.
          </p>
        </motion.div>

        <StaggerRoot className="grid gap-8 lg:grid-cols-2">
          {projects.map((project) => (
            <RevealChild key={project.title}>
              <TiltCard intensity={8}>
                <motion.article
                  className="glow-card group relative flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.08] to-white/[0.02] p-8 backdrop-blur-2xl"
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div
                    className={cn(
                      "pointer-events-none absolute -right-20 -top-24 h-56 w-56 rounded-full bg-gradient-to-br blur-3xl opacity-70 transition-opacity duration-300 group-hover:opacity-100",
                      project.accent,
                    )}
                  />
                  <div className="relative flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-[family-name:var(--font-display)] text-xl font-semibold text-white">
                        {project.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-[var(--muted-foreground)]">
                        {project.description}
                      </p>
                    </div>
                    <motion.span
                      className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.06] text-white/80"
                      whileHover={{ rotate: 10, scale: 1.06 }}
                      transition={{ type: "spring", stiffness: 380, damping: 22 }}
                    >
                      <ArrowUpRight className="h-5 w-5" />
                    </motion.span>
                  </div>

                  <div className="relative mt-6 flex flex-wrap gap-2">
                    {project.stack.map((t) => (
                      <span
                        key={t}
                        className="rounded-lg border border-white/10 bg-black/20 px-2.5 py-1 text-[11px] font-medium uppercase tracking-wide text-white/75"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="relative mt-8 flex flex-wrap gap-3">
                    <AnimatedLink
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="glass"
                      size="default"
                      className="flex-1 rounded-xl border-white/12 bg-white/[0.06] py-2.5 text-sm sm:flex-none"
                    >
                      <Github className="h-4 w-4" />
                      GitHub
                    </AnimatedLink>
                    <AnimatedLink
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="default"
                      size="default"
                      className="flex-1 rounded-xl py-2.5 text-sm font-semibold sm:flex-none"
                    >
                      Live demo
                      <ArrowUpRight className="h-4 w-4" />
                    </AnimatedLink>
                  </div>
                </motion.article>
              </TiltCard>
            </RevealChild>
          ))}
        </StaggerRoot>
      </div>
    </section>
  );
}
