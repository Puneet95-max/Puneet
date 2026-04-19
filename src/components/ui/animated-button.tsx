"use client";

import { motion, type HTMLMotionProps } from "framer-motion";
import Link from "next/link";
import * as React from "react";
import { type VariantProps } from "class-variance-authority";

import { buttonVariants } from "@/components/ui/button";
import { HashLink } from "@/components/ui/hash-link";
import { cn } from "@/lib/utils";

import { hoverScale, tapScale } from "@/lib/animation-variants";
import { DURATION, EASE_OUT } from "@/lib/motion-config";

type ButtonVariantProps = VariantProps<typeof buttonVariants>;

export type AnimatedButtonProps = ButtonVariantProps &
  Omit<HTMLMotionProps<"button">, "className" | "children"> & {
    className?: string;
    children?: React.ReactNode;
  };

export const AnimatedButton = React.forwardRef<HTMLButtonElement, AnimatedButtonProps>(
  ({ className, variant, size, children, ...props }, ref) => {
    return (
      <motion.button
        ref={ref}
        className={cn(buttonVariants({ variant, size, className }))}
        whileHover={hoverScale}
        whileTap={tapScale}
        transition={{ duration: DURATION.fast, ease: EASE_OUT }}
        {...props}
      >
        {children}
      </motion.button>
    );
  },
);
AnimatedButton.displayName = "AnimatedButton";

export type AnimatedLinkProps = ButtonVariantProps &
  Omit<React.ComponentProps<typeof Link>, "className" | "children"> & {
    className?: string;
    children?: React.ReactNode;
  };

export const AnimatedLink = React.forwardRef<HTMLAnchorElement, AnimatedLinkProps>(
  ({ className, variant, size, children, href, ...props }, ref) => {
    const Comp =
      typeof href === "string" && href.startsWith("#") ? HashLink : Link;
    return (
      <Comp
        ref={ref}
        href={href}
        className={cn(buttonVariants({ variant, size, className }))}
        {...props}
      >
        <motion.span
          className="flex items-center justify-center gap-2"
          whileHover={hoverScale}
          whileTap={tapScale}
          transition={{ duration: DURATION.fast, ease: EASE_OUT }}
        >
          {children}
        </motion.span>
      </Comp>
    );
  },
);
AnimatedLink.displayName = "AnimatedLink";
