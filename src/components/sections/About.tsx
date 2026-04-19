"use client";

import { motion } from "framer-motion";
import { Cpu, Radio, TrendingUp } from "lucide-react";

import { RevealChild, StaggerRoot } from "@/components/motion/SectionReveal";
import { TiltCard } from "@/components/motion/TiltCard";
import { profile } from "@/lib/data";
import { sectionHeader } from "@/lib/animation-variants";
import { IN_VIEW_MARGIN } from "@/lib/motion-config";

const highlights = [
  {
    icon: TrendingUp,
    title: `${profile.yearsExperience} years shipping`,
    body: "From MVPs to production systems with measurable reliability.",
  },
  {
    icon: Cpu,
    title: "Backend-first full stack",
    body: "APIs, data modeling, and performance before pixels — without sacrificing UX.",
  },
  {
    icon: Radio,
    title: "Realtime by default",
    body: "Socket.IO, Redis, and event-driven flows for collaborative experiences.",
  },
];

export function About() {
  return (
    <section id="about" className="section-shell">
      <div className="container-page">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: IN_VIEW_MARGIN }}
          variants={sectionHeader}
          className="mb-14 max-w-3xl"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-cyan-400/90">
            About
          </p>
          <h2 className="mt-4 font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight text-white sm:text-4xl md:text-5xl">
            Precision engineering for{" "}
            <span className="bg-gradient-to-r from-white to-white/60 bg-clip-text text-transparent">
              product velocity
            </span>
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-[var(--muted-foreground)]">
            I&apos;m {profile.name} — a full stack developer who thrives where systems meet
            users. Over the last {profile.yearsExperience} years I&apos;ve partnered with teams
            to ship resilient backends, polished interfaces, and realtime features that feel
            instant. I care about clear contracts between services, database design that ages
            well, and frontends that stay fast as complexity grows.
          </p>
        </motion.div>

        <StaggerRoot className="grid gap-5 md:grid-cols-3">
          {highlights.map((h) => {
            const Icon = h.icon;
            return (
              <RevealChild key={h.title}>
                <TiltCard intensity={7}>
                  <motion.div
                    className="glow-card group relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.07] to-white/[0.02] p-6 backdrop-blur-2xl"
                    whileHover={{ y: -3 }}
                    transition={{ duration: 0.25 }}
                  >
                    <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-cyan-500/10 blur-3xl transition group-hover:bg-violet-500/15" />
                    <Icon className="relative mb-4 h-8 w-8 text-cyan-300" aria-hidden />
                    <h3 className="relative font-[family-name:var(--font-display)] text-lg font-semibold text-white">
                      {h.title}
                    </h3>
                    <p className="relative mt-2 text-sm leading-relaxed text-[var(--muted-foreground)]">
                      {h.body}
                    </p>
                  </motion.div>
                </TiltCard>
              </RevealChild>
            );
          })}
        </StaggerRoot>
      </div>
    </section>
  );
}
