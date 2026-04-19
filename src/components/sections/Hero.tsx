"use client";

import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";

import { CharacterReveal, WordReveal } from "@/components/hero/CharacterReveal";
import { HeroFloatingDecor } from "@/components/hero/HeroFloatingDecor";
import { HeroMeshBackground } from "@/components/hero/HeroMeshBackground";
import { HeroPerspective } from "@/components/hero/HeroPerspective";
import { Magnetic } from "@/components/motion/Magnetic";
import { TiltCard } from "@/components/motion/TiltCard";
import { AnimatedLink } from "@/components/ui/animated-button";
import { profile } from "@/lib/data";
import { EASE_OUT } from "@/lib/motion-config";
import { fadeUp } from "@/lib/animation-variants";
import { useMemo } from "react";

const CHAR = 0.02;
const HI = "Hi, I'm ";
const ROLE_LINE = "Full Stack Developer";

export function Hero() {
  const firstName = profile.name.split(" ")[0];
  const hiLen = HI.length;
  const nameDelay = hiLen * CHAR;
  /** Start second line after first line’s characters finish + small gap. */
  const roleLineDelay = nameDelay + firstName.length * CHAR + 0.1;
  const taglineDelay = roleLineDelay + ROLE_LINE.length * CHAR + 0.12;

  const headlineLabel = `Hi, I'm ${firstName} — ${ROLE_LINE}`;

  const statsStagger = useMemo(
    () => ({
      hidden: { opacity: 0 },
      show: {
        opacity: 1,
        transition: {
          staggerChildren: 0.1,
          delayChildren: taglineDelay + 0.28,
        },
      },
    }),
    [taglineDelay],
  );

  return (
    <section
      id="hero"
      className="relative flex min-h-[100svh] scroll-mt-24 flex-col justify-center overflow-x-hidden overflow-y-visible px-4 pb-24 pt-28 sm:px-6 sm:pt-32"
    >
      <HeroMeshBackground />
      <HeroFloatingDecor />

      <HeroPerspective className="relative z-10 mx-auto w-full max-w-5xl" maxTilt={4.25}>
        <div className="flex flex-col gap-8 md:gap-10">
          <motion.div
            initial={{ opacity: 0, y: 14, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.65, ease: EASE_OUT, delay: 0.08 }}
            className="inline-flex w-fit items-center gap-2 rounded-full border border-white/10 bg-white/[0.05] px-4 py-1.5 text-xs font-medium text-[var(--muted-foreground)] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-xl sm:text-sm"
          >
            <motion.span
              animate={{ rotate: [0, 12, -8, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            >
              <Sparkles className="h-3.5 w-3.5 text-cyan-400" aria-hidden />
            </motion.span>
            Open to senior full-stack roles · Product companies
          </motion.div>

          <h1
            className="font-[family-name:var(--font-display)] text-4xl font-semibold leading-[1.15] tracking-tight sm:text-6xl md:text-7xl [&_span]:align-middle"
            aria-label={headlineLabel}
          >
            {/* Two lines: avoids cramped wrap + bg-clip-text bugs with nested inline-blocks */}
            <span className="block text-balance pb-1">
              <CharacterReveal text={HI} delay={0} stagger={CHAR} />
              {/* Per-char gradient: parent-only bg-clip-text is unreliable when children are only element nodes */}
              <CharacterReveal
                text={firstName}
                delay={nameDelay}
                stagger={CHAR}
                charClassName="bg-gradient-to-r from-cyan-200 via-sky-400 to-violet-400 bg-clip-text text-transparent"
              />
            </span>
            <span className="mt-2 block pb-1 text-balance text-white/92 sm:mt-3">
              <CharacterReveal text={ROLE_LINE} delay={roleLineDelay} stagger={CHAR} />
            </span>
          </h1>

          <p className="max-w-2xl text-lg text-[var(--muted-foreground)] sm:text-xl">
            <WordReveal text={profile.tagline} delay={taglineDelay} stagger={0.055} />
          </p>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <motion.div
              className="w-full sm:w-auto"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: taglineDelay + 0.08,
                duration: 0.45,
                ease: EASE_OUT,
              }}
            >
              <Magnetic strength={0.42} className="w-full sm:w-auto">
                <AnimatedLink
                  href="#projects"
                  size="lg"
                  variant="default"
                  className="group relative w-full justify-center overflow-hidden rounded-2xl px-8 shadow-[0_20px_60px_-12px_rgba(34,211,238,0.35)] ring-1 ring-white/10 sm:w-auto"
                >
                  <span className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 via-transparent to-violet-500/15 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                  <span className="relative flex items-center justify-center gap-2">
                    View Projects
                    <ArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </AnimatedLink>
              </Magnetic>
            </motion.div>
            <motion.div
              className="w-full sm:w-auto"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: taglineDelay + 0.14,
                duration: 0.45,
                ease: EASE_OUT,
              }}
            >
              <Magnetic strength={0.36} className="w-full sm:w-auto">
                <AnimatedLink
                  href="#contact"
                  size="lg"
                  variant="glass"
                  className="group relative w-full justify-center rounded-2xl border-white/15 px-8 shadow-[0_12px_40px_rgba(0,0,0,0.25)] ring-1 ring-white/5 transition-[box-shadow] duration-300 hover:shadow-[0_16px_50px_rgba(0,0,0,0.35)] sm:w-auto"
                >
                  <span className="relative">Contact Me</span>
                </AnimatedLink>
              </Magnetic>
            </motion.div>
          </div>

          <motion.div
            variants={statsStagger}
            initial="hidden"
            animate="show"
            className="mt-2 grid max-w-3xl grid-cols-2 gap-4 sm:grid-cols-3"
          >
            {[
              { k: "Experience", v: `${profile.yearsExperience}+ yrs` },
              { k: "Focus", v: "Backend-heavy FS" },
              { k: "Edge", v: "Realtime systems" },
            ].map((s) => (
              <motion.div key={s.k} variants={fadeUp} className="h-full">
                <TiltCard intensity={5} className="h-full">
                  <motion.div
                    className="h-full rounded-2xl border border-white/10 bg-white/[0.04] p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-xl transition-colors hover:border-cyan-400/30 hover:bg-white/[0.07]"
                    whileHover={{ scale: 1.02 }}
                    transition={{ duration: 0.25, ease: EASE_OUT }}
                  >
                    <p className="text-xs uppercase tracking-[0.2em] text-[var(--muted-foreground)]">
                      {s.k}
                    </p>
                    <p className="mt-2 font-[family-name:var(--font-display)] text-lg font-semibold text-white">
                      {s.v}
                    </p>
                  </motion.div>
                </TiltCard>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </HeroPerspective>

      <motion.div
        className="pointer-events-none absolute bottom-10 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.35, duration: 0.6, ease: EASE_OUT }}
      >
        <span className="text-[10px] uppercase tracking-[0.35em] text-white/35">
          Scroll
        </span>
        <motion.div
          className="h-10 w-px origin-top bg-gradient-to-b from-cyan-400/90 to-transparent will-change-transform"
          animate={{ scaleY: [0.35, 1, 0.35] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>
    </section>
  );
}
