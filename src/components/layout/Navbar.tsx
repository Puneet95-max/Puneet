"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useState } from "react";

import { AnimatedLink } from "@/components/ui/animated-button";
import { HashLink } from "@/components/ui/hash-link";
import { profile } from "@/lib/data";
import { cn } from "@/lib/utils";

import { Magnetic } from "@/components/motion/Magnetic";
import { SECTION_IDS } from "@/lib/section-ids";
import { useActiveSection } from "@/hooks/useActiveSection";
import { useScrollDirection } from "@/hooks/useScrollDirection";

const links = [
  { href: "#about", label: "About", id: "about" as const },
  { href: "#thinking", label: "Mindset", id: "thinking" as const },
  { href: "#skills", label: "Skills", id: "skills" as const },
  { href: "#projects", label: "Projects", id: "projects" as const },
  { href: "#experience", label: "Journey", id: "experience" as const },
  { href: "#contact", label: "Contact", id: "contact" as const },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const { direction, scrollY } = useScrollDirection();
  const { scrollYProgress } = useScroll();
  const progressScale = useTransform(scrollYProgress, [0, 0.12], [0, 1]);
  const active = useActiveSection(SECTION_IDS);

  const hidden = direction === "down" && scrollY > 96;

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{
          y: hidden ? -100 : 0,
          opacity: hidden ? 0 : 1,
        }}
        transition={{ type: "spring", stiffness: 260, damping: 28 }}
        className={cn(
          "fixed left-0 right-0 top-0 z-50 px-4 pt-4 transition-[pointer-events] sm:px-6",
          hidden ? "pointer-events-none" : "pointer-events-auto",
        )}
      >
        <div className="glow-nav mx-auto flex max-w-6xl items-center justify-between gap-4 rounded-2xl border border-white/10 bg-[#07051a]/55 px-4 py-3 backdrop-blur-2xl sm:px-6">
          <HashLink
            href="#hero"
            className="group flex items-center gap-2"
            onClick={() => setOpen(false)}
          >
            <motion.span
              layoutId="nav-brand-glow"
              className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400/30 to-violet-600/40 text-sm font-bold text-white shadow-inner ring-1 ring-white/15"
              whileHover={{ scale: 1.06 }}
              transition={{ type: "spring", stiffness: 400, damping: 24 }}
            >
              PV
            </motion.span>
            <span className="font-[family-name:var(--font-display)] text-sm font-semibold tracking-tight text-white/95 sm:text-base">
              {profile.name.split(" ")[0]}
              <span className="text-white/40">.</span>
            </span>
          </HashLink>

          <nav className="hidden items-center gap-0.5 md:flex">
            {links.map((l) => {
              const isActive = active === l.id;
              return (
                <HashLink
                  key={l.href}
                  href={l.href}
                  className={cn(
                    "relative rounded-lg px-3 py-2.5 text-sm transition-colors md:py-2",
                    isActive ? "text-white" : "text-[var(--muted-foreground)] hover:text-white",
                  )}
                >
                  {isActive ? (
                    <motion.span
                      layoutId="nav-active-pill"
                      className="absolute inset-0 z-0 rounded-lg bg-white/[0.09] shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
                      transition={{ type: "spring", stiffness: 400, damping: 34 }}
                    />
                  ) : null}
                  <span className="relative z-10">{l.label}</span>
                </HashLink>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <Magnetic strength={0.28} className="hidden sm:inline-flex">
              <AnimatedLink
                href="#contact"
                variant="default"
                size="default"
                className="rounded-xl px-4 py-2 text-sm font-medium shadow-lg shadow-cyan-500/20"
              >
                Let&apos;s talk
              </AnimatedLink>
            </Magnetic>
            <button
              type="button"
              className="inline-flex rounded-xl border border-white/10 bg-white/[0.04] p-2 text-white backdrop-blur transition hover:border-white/20 hover:bg-white/[0.08] md:hidden"
              aria-expanded={open}
              aria-label="Toggle menu"
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        <motion.div
          className="mx-auto mt-2 h-0.5 max-w-6xl origin-left rounded-full bg-gradient-to-r from-cyan-400/80 to-violet-500/80 will-change-transform"
          style={{ scaleX: progressScale }}
        />
      </motion.header>

      <motion.div
        initial={false}
        animate={{
          height: open ? "auto" : 0,
          opacity: open ? 1 : 0,
        }}
        className="fixed left-0 right-0 top-[88px] z-40 overflow-hidden px-4 md:hidden"
      >
        <div
          className={cn(
            "mx-auto max-w-6xl rounded-2xl border border-white/10 bg-[#07051a]/90 p-4 shadow-2xl backdrop-blur-2xl",
            !open && "pointer-events-none",
          )}
        >
          <div className="flex flex-col gap-1">
            {links.map((l) => (
              <HashLink
                key={l.href}
                href={l.href}
                className="min-h-[44px] rounded-xl px-3 py-3 text-sm text-white/80 transition hover:bg-white/[0.06]"
                onClick={() => setOpen(false)}
              >
                {l.label}
              </HashLink>
            ))}
            <AnimatedLink
              href="#contact"
              variant="default"
              size="default"
              className="mt-2 justify-center rounded-xl py-3 text-center text-sm font-medium"
              onClick={() => setOpen(false)}
            >
              Let&apos;s talk
            </AnimatedLink>
          </div>
        </div>
      </motion.div>
    </>
  );
}
