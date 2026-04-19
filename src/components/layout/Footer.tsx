"use client";

import { motion } from "framer-motion";
import Link from "next/link";

import { HashLink } from "@/components/ui/hash-link";
import { profile } from "@/lib/data";
import { DURATION, EASE_OUT } from "@/lib/motion-config";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#050212]/80 px-4 py-10 backdrop-blur-xl sm:px-6">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 sm:flex-row">
        <p className="text-sm text-white/45">
          © {new Date().getFullYear()} {profile.name}. Crafted with Next.js & Framer Motion.
        </p>
        <div className="flex items-center gap-6 text-sm text-white/55">
          <HashLink href="#projects" className="transition-colors hover:text-white">
            <motion.span className="inline-block" whileHover={{ y: -1 }} transition={{ duration: DURATION.fast, ease: EASE_OUT }}>
              Work
            </motion.span>
          </HashLink>
          <HashLink href="#contact" className="transition-colors hover:text-white">
            <motion.span className="inline-block" whileHover={{ y: -1 }} transition={{ duration: DURATION.fast, ease: EASE_OUT }}>
              Contact
            </motion.span>
          </HashLink>
          <Link
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-white"
          >
            <motion.span className="inline-block" whileHover={{ y: -1 }} transition={{ duration: DURATION.fast, ease: EASE_OUT }}>
              GitHub
            </motion.span>
          </Link>
        </div>
      </div>
    </footer>
  );
}
