"use client";

import Link from "next/link";
import { useLenis } from "lenis/react";
import * as React from "react";

/** Offset for fixed nav (~88px bar + breathing room). */
export const NAV_SCROLL_OFFSET = 96;

export type HashLinkProps = React.ComponentProps<typeof Link>;

/**
 * In-page anchor navigation: uses Lenis when available, otherwise native scroll
 * with reduced-motion respect.
 */
export const HashLink = React.forwardRef<HTMLAnchorElement, HashLinkProps>(
  function HashLink({ href, onClick, ...props }, ref) {
    const lenis = useLenis();

    const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
      onClick?.(e);
      if (e.defaultPrevented) return;
      if (typeof href !== "string" || !href.startsWith("#")) return;
      const id = href.slice(1);
      const el = document.getElementById(id);
      if (!el) return;
      e.preventDefault();
      if (lenis) {
        lenis.scrollTo(el, { offset: -NAV_SCROLL_OFFSET, duration: 1.05 });
        return;
      }
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    };

    return <Link ref={ref} href={href} onClick={handleClick} {...props} />;
  },
);
HashLink.displayName = "HashLink";
