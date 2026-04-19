"use client";

import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { usePathname } from "next/navigation";

import { DURATION, EASE_OUT } from "@/lib/motion-config";

/**
 * Route-level enter/exit + shared layout scope for `layoutId` (navbar pill, etc.).
 */
export default function Template({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <LayoutGroup id="site">
      <AnimatePresence mode="wait">
        <motion.div
          key={pathname}
          layoutId="route-transition-surface"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: DURATION.base, ease: EASE_OUT }}
          className="min-h-full"
        >
          {children}
        </motion.div>
      </AnimatePresence>
    </LayoutGroup>
  );
}
