"use client";

import { motion } from "framer-motion";
import { Layers, Lightbulb, TrendingUp, Zap } from "lucide-react";

import { engineerThinking } from "@/lib/data";
import { sectionHeader } from "@/lib/animation-variants";
import { EASE_OUT, IN_VIEW_MARGIN } from "@/lib/motion-config";
import { cn } from "@/lib/utils";

const icons = [TrendingUp, Zap, Layers, Lightbulb] as const;

export function EngineerThinking() {
  return (
    <section id="thinking" className="section-shell">
      <div className="container-page max-w-3xl">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: IN_VIEW_MARGIN }}
          variants={sectionHeader}
          className="mb-14 text-center md:text-left"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-white/40">
            Philosophy
          </p>
          <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            How I think as an engineer
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-[var(--muted-foreground)] md:mx-0">
            Principles that guide how I design systems, write code, and ship under real constraints.
          </p>
        </motion.div>

        <div className="relative">
          <div
            className="absolute left-[15px] top-3 bottom-3 w-px bg-gradient-to-b from-cyan-400/50 via-white/15 to-violet-500/40 sm:left-[19px]"
            aria-hidden
          />

          <ol className="relative space-y-6 sm:space-y-8">
            {engineerThinking.map((entry, i) => {
              const Icon = icons[i] ?? Layers;
              return (
                <motion.li
                  key={entry.id}
                  initial={{ opacity: 0, x: -14 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-8%" }}
                  transition={{ duration: 0.48, ease: EASE_OUT, delay: i * 0.07 }}
                  className="relative pl-10 sm:pl-12"
                >
                  <motion.span
                    className="absolute left-[7px] top-5 flex h-4 w-4 items-center justify-center rounded-full border border-white/20 bg-[#07051a] shadow-[0_0_20px_rgba(34,211,238,0.25)] sm:left-[11px]"
                    initial={{ scale: 0.6, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.06 + 0.1, duration: 0.35, ease: EASE_OUT }}
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-cyan-400/90" />
                  </motion.span>

                  <motion.article
                    className={cn(
                      "rounded-2xl border border-white/10 bg-white/[0.03] p-5 shadow-[0_20px_60px_rgba(0,0,0,0.25)] backdrop-blur-xl transition-colors duration-300",
                      "hover:border-white/15 hover:bg-white/[0.05]",
                    )}
                    whileHover={{ y: -2 }}
                    transition={{ duration: 0.25, ease: EASE_OUT }}
                  >
                    <div className="flex items-start gap-4">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-cyan-300/90">
                        <Icon className="h-4 w-4" aria-hidden />
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="text-[10px] font-medium uppercase tracking-[0.28em] text-white/35">
                          {String(i + 1).padStart(2, "0")}
                        </p>
                        <h3 className="mt-1 font-[family-name:var(--font-display)] text-lg font-semibold text-white sm:text-xl">
                          {entry.title}
                        </h3>
                        <p className="mt-3 text-sm leading-relaxed text-[var(--muted-foreground)] sm:text-[15px]">
                          {entry.body}
                        </p>
                      </div>
                    </div>
                  </motion.article>
                </motion.li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
