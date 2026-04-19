"use client";

import { motion, useReducedMotion } from "framer-motion";

const PARTICLE_COUNT = 48;

/**
 * Stripe/Vercel-style soft gradient mesh + drifting particles (GPU-friendly).
 */
export function HeroMeshBackground() {
  const reduced = useReducedMotion();

  return (
    <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
      {/* Slow rotating aurora (Stripe/Vercel-style ambient color) */}
      {!reduced ? (
        <div
          className="hero-aurora absolute -inset-[100%] opacity-[0.22] mix-blend-screen"
          style={{
            background:
              "conic-gradient(from 180deg at 50% 50%, rgba(34,211,238,0.35) 0deg, rgba(99,102,241,0.2) 90deg, rgba(168,85,247,0.28) 180deg, rgba(52,211,153,0.15) 270deg, rgba(34,211,238,0.25) 360deg)",
          }}
        />
      ) : null}

      {/* Mesh grid */}
      <div
        className="absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)
          `,
          backgroundSize: "72px 72px",
          maskImage:
            "radial-gradient(ellipse 85% 70% at 50% 35%, black 15%, transparent 72%)",
        }}
      />

      {/* Gradient orbs — slow drift */}
      <motion.div
        className="absolute -left-[25%] top-[-20%] h-[min(90vw,720px)] w-[min(90vw,720px)] rounded-full bg-gradient-to-br from-cyan-500/30 via-sky-500/15 to-transparent blur-[100px]"
        animate={
          reduced
            ? undefined
            : {
                x: [0, 45, -20, 0],
                y: [0, 30, 15, 0],
                scale: [1, 1.08, 1.02, 1],
              }
        }
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute -right-[20%] top-[10%] h-[min(85vw,640px)] w-[min(85vw,640px)] rounded-full bg-gradient-to-bl from-violet-600/28 via-fuchsia-500/12 to-transparent blur-[95px]"
        animate={
          reduced
            ? undefined
            : {
                x: [0, -40, 25, 0],
                y: [0, 35, -15, 0],
                scale: [1, 1.06, 1, 1],
              }
        }
        transition={{ duration: 26, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-[-25%] left-[15%] h-[min(70vw,520px)] w-[min(70vw,520px)] rounded-full bg-gradient-to-t from-indigo-600/22 via-cyan-500/10 to-transparent blur-[90px]"
        animate={
          reduced
            ? undefined
            : {
                x: [0, 30, -35, 0],
                y: [0, -25, 10, 0],
              }
        }
        transition={{ duration: 24, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute left-[35%] top-[40%] h-[min(40vw,280px)] w-[min(40vw,280px)] rounded-full bg-gradient-to-tr from-white/[0.07] via-transparent to-violet-500/15 blur-[70px]"
        animate={
          reduced
            ? undefined
            : {
                scale: [1, 1.12, 0.95, 1],
                opacity: [0.35, 0.55, 0.4, 0.35],
              }
        }
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Fine noise texture overlay */}
      <div
        className="absolute inset-0 opacity-[0.07] mix-blend-overlay"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Particles */}
      {Array.from({ length: PARTICLE_COUNT }).map((_, i) => {
        const left = ((i * 17 + 11) % 100) + (i % 3) * 0.7;
        const top = ((i * 23 + 7) % 88) + (i % 5) * 0.5;
        const size = 1 + (i % 3);
        return (
          <motion.span
            key={i}
            className="absolute rounded-full bg-white will-change-transform"
            style={{
              left: `${left}%`,
              top: `${top}%`,
              width: size,
              height: size,
              opacity: 0.12 + (i % 5) * 0.06,
            }}
            animate={
              reduced
                ? undefined
                : {
                    y: [0, -18, 8, 0],
                    x: [0, 6, -4, 0],
                    opacity: [0.12, 0.45, 0.2, 0.12],
                    scale: [1, 1.5, 1.1, 1],
                  }
            }
            transition={{
              duration: 10 + (i % 8) * 1.2,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.08,
            }}
          />
        );
      })}

      {/* Bottom vignette */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#030014]/20 to-[#030014]/90" />
    </div>
  );
}
