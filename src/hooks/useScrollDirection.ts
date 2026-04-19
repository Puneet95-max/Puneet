"use client";

import { useEffect, useState } from "react";

type Direction = "up" | "down" | null;

export function useScrollDirection(threshold = 8) {
  const [direction, setDirection] = useState<Direction>(null);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    let last = window.scrollY;

    const onScroll = () => {
      const y = window.scrollY;
      setScrollY(y);
      const delta = y - last;
      if (Math.abs(delta) < threshold) return;
      setDirection(delta > 0 ? "down" : "up");
      last = y;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [threshold]);

  return { direction, scrollY };
}
