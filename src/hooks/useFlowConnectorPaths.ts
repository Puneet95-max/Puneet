"use client";

import { useCallback, useLayoutEffect, useRef, useState } from "react";

const LG_BREAKPOINT = 1024;

function cubicHorizontal(x1: number, y1: number, x2: number, y2: number) {
  const t = 0.45;
  const cx1 = x1 + (x2 - x1) * t;
  const cx2 = x1 + (x2 - x1) * (1 - t);
  return `M ${x1} ${y1} C ${cx1} ${y1} ${cx2} ${y2} ${x2} ${y2}`;
}

function cubicVertical(x1: number, y1: number, x2: number, y2: number) {
  const t = 0.45;
  const cy1 = y1 + (y2 - y1) * t;
  const cy2 = y1 + (y2 - y1) * (1 - t);
  return `M ${x1} ${y1} C ${x1} ${cy1} ${x2} ${cy2} ${x2} ${y2}`;
}

/**
 * Builds cubic Bézier paths between sequential DOM nodes (horizontal row or vertical stack).
 */
export function useFlowConnectorPaths(nodeCount: number) {
  const containerRef = useRef<HTMLDivElement>(null);
  const nodeRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [paths, setPaths] = useState<string[]>([]);

  const measure = useCallback(() => {
    const container = containerRef.current;
    if (!container || nodeCount < 2) {
      setPaths([]);
      return;
    }

    const cr = container.getBoundingClientRect();
    if (cr.width < 8 || cr.height < 8) return;

    const horizontal =
      typeof window !== "undefined" && window.innerWidth >= LG_BREAKPOINT;

    const els = nodeRefs.current.slice(0, nodeCount).filter(Boolean) as HTMLDivElement[];
    if (els.length < 2) {
      setPaths([]);
      return;
    }

    const next: string[] = [];
    for (let i = 0; i < els.length - 1; i++) {
      const a = els[i]!.getBoundingClientRect();
      const b = els[i + 1]!.getBoundingClientRect();

      if (horizontal) {
        const x1 = a.right - cr.left;
        const y1 = a.top + a.height / 2 - cr.top;
        const x2 = b.left - cr.left;
        const y2 = b.top + b.height / 2 - cr.top;
        next.push(cubicHorizontal(x1, y1, x2, y2));
      } else {
        const x1 = a.left + a.width / 2 - cr.left;
        const y1 = a.bottom - cr.top;
        const x2 = b.left + b.width / 2 - cr.left;
        const y2 = b.top - cr.top;
        next.push(cubicVertical(x1, y1, x2, y2));
      }
    }
    setPaths(next);
  }, [nodeCount]);

  const setNodeRef = useCallback(
    (index: number) => (el: HTMLDivElement | null) => {
      nodeRefs.current[index] = el;
      requestAnimationFrame(() => measure());
    },
    [measure],
  );

  useLayoutEffect(() => {
    measure();
    const ro = new ResizeObserver(() => measure());
    const el = containerRef.current;
    if (el) ro.observe(el);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [measure]);

  return { containerRef, setNodeRef, paths, remeasure: measure };
}
