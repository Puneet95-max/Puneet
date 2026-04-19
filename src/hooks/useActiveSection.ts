"use client";

import { useEffect, useState } from "react";

/**
 * Tracks which section id is nearest the upper viewport (scroll spy for nav).
 */
export function useActiveSection(ids: readonly string[]) {
  const [active, setActive] = useState<string>(ids[0] ?? "hero");

  useEffect(() => {
    let raf = 0;

    const tick = () => {
      const offset = Math.min(window.innerHeight * 0.28, 260);
      const pos = window.scrollY + offset;
      let current = ids[0] ?? "hero";
      for (const id of ids) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.offsetTop <= pos) current = id;
      }
      setActive(current);
    };

    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(tick);
    };

    tick();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [ids]);

  return active;
}
