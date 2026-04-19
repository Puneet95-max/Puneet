"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Building2, Cpu, Radio, Shield } from "lucide-react";
import { useState } from "react";

import { skillsArchitecture, type ArchitectureNodeData } from "@/lib/data";
import { EASE_OUT, IN_VIEW_MARGIN } from "@/lib/motion-config";
import { cn } from "@/lib/utils";

import { useFlowConnectorPaths } from "@/hooks/useFlowConnectorPaths";

const icons = {
  realtime: Radio,
  backend: Cpu,
  api: Shield,
  multitenant: Building2,
} as const;

function ConnectorSvg({
  paths,
  hoveredNodeIndex,
}: {
  paths: string[];
  hoveredNodeIndex: number | null;
}) {
  return (
    <svg
      className="pointer-events-none absolute inset-0 z-0 h-full w-full overflow-visible"
      aria-hidden
    >
      <defs>
        <linearGradient id="arch-flow-grad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.95" />
          <stop offset="33%" stopColor="#a78bfa" stopOpacity="0.9" />
          <stop offset="66%" stopColor="#e879f9" stopOpacity="0.88" />
          <stop offset="100%" stopColor="#34d399" stopOpacity="0.9" />
        </linearGradient>
        <filter id="arch-glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="1.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      {paths.map((d, i) => {
        const j = hoveredNodeIndex;
        const active =
          j === null || i === j - 1 || i === j;
        return (
          <g key={i}>
            <motion.path
              d={d}
              fill="none"
              stroke="url(#arch-flow-grad)"
              strokeWidth={2.5}
              strokeLinecap="round"
              filter="url(#arch-glow)"
              opacity={active ? 1 : 0.2}
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true, margin: IN_VIEW_MARGIN }}
              transition={{ duration: 1.1, ease: EASE_OUT, delay: i * 0.07 }}
            />
            <motion.path
              d={d}
              fill="none"
              stroke="rgba(255,255,255,0.45)"
              strokeWidth={1}
              strokeLinecap="round"
              strokeDasharray="4 12"
              className="arch-flow-dash"
              opacity={active ? 0.45 : 0.12}
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true, margin: IN_VIEW_MARGIN }}
              transition={{ duration: 1.1, ease: EASE_OUT, delay: i * 0.07 }}
            />
          </g>
        );
      })}
    </svg>
  );
}

function SystemBlock({
  node,
  index,
  isHovered,
  anyHovered,
}: {
  node: ArchitectureNodeData;
  index: number;
  isHovered: boolean;
  anyHovered: boolean;
}) {
  const Icon = icons[node.id as keyof typeof icons] ?? Cpu;

  return (
    <motion.div
      layout
      className={cn(
        "relative z-10 flex min-h-[196px] flex-col rounded-2xl border bg-gradient-to-b p-5 shadow-[0_24px_80px_rgba(0,0,0,0.35)] backdrop-blur-xl transition-[border-color,box-shadow,opacity] duration-300",
        node.accent,
        isHovered
          ? "border-white/25 shadow-[0_0_0_1px_rgba(255,255,255,0.08),0_32px_100px_rgba(0,0,0,0.5)]"
          : "border-white/10",
        anyHovered && !isHovered && "opacity-[0.38]",
      )}
    >
      <div className="mb-3 flex items-start justify-between gap-2">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-white/40">
            {String(index + 1).padStart(2, "0")} · {node.shortLabel}
          </p>
          <h3 className="mt-1 font-[family-name:var(--font-display)] text-lg font-semibold leading-snug text-white sm:text-xl">
            {node.title}
          </h3>
        </div>
        <motion.span
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.06]"
          style={{ color: node.stroke }}
          animate={{ rotate: isHovered ? [0, -3, 3, 0] : 0 }}
          transition={{ duration: 0.5 }}
        >
          <Icon className="h-5 w-5" aria-hidden />
        </motion.span>
      </div>

      <div className="mt-auto flex flex-wrap gap-2 border-t border-white/10 pt-4">
        {node.items.map((item) => (
          <span
            key={item}
            className="rounded-md border border-white/10 bg-black/30 px-2 py-1 font-mono text-[11px] tracking-wide text-white/88"
          >
            {item}
          </span>
        ))}
      </div>

      <AnimatePresence initial={false}>
        {isHovered ? (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: EASE_OUT }}
            className="overflow-hidden"
          >
            <p className="mt-4 border-t border-white/10 pt-4 text-sm leading-relaxed text-[var(--muted-foreground)]">
              {node.description}
            </p>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <div className="pointer-events-none absolute -right-1 -top-1 h-16 w-16 rounded-full bg-white/5 blur-2xl" />
    </motion.div>
  );
}

export function ArchitectureFlowDiagram() {
  const nodes = skillsArchitecture;
  const { containerRef, setNodeRef, paths } = useFlowConnectorPaths(nodes.length);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const anyHovered = hoveredIndex !== null;

  return (
    <div
      ref={containerRef}
      className="relative min-h-[400px] w-full lg:min-h-[300px]"
    >
      <ConnectorSvg paths={paths} hoveredNodeIndex={hoveredIndex} />

      <div className="relative z-10 mb-6 hidden items-center gap-2 text-xs font-medium uppercase tracking-[0.35em] text-white/35 lg:flex">
        <span>Systems</span>
        <ArrowRight className="h-3.5 w-3.5 text-cyan-400/80" />
        <span>Architecture flow</span>
        <span className="ml-auto rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[10px] tracking-[0.2em] text-white/50">
          Logical pipeline
        </span>
      </div>

      <div className="relative z-10 grid grid-cols-1 gap-10 lg:grid-cols-4 lg:gap-5">
        {nodes.map((node, index) => (
          <motion.div
            key={node.id}
            ref={setNodeRef(index)}
            onHoverStart={() => setHoveredIndex(index)}
            onHoverEnd={() => setHoveredIndex(null)}
            className="relative"
          >
            <div
              className="absolute left-1/2 top-0 z-20 hidden h-4 w-px -translate-x-1/2 bg-gradient-to-b from-cyan-400/40 to-transparent lg:block"
              aria-hidden
            />
            <SystemBlock
              node={node}
              index={index}
              isHovered={hoveredIndex === index}
              anyHovered={anyHovered}
            />
          </motion.div>
        ))}
      </div>

      <p className="relative z-10 mt-8 text-center text-xs text-white/35 lg:text-left">
        Hover a layer to reveal how it connects to the rest of the stack.
      </p>
    </div>
  );
}
