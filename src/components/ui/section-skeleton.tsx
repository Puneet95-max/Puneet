import { cn } from "@/lib/utils";

/** Lightweight placeholder for lazy-loaded sections (reduces perceived wait without large CLS). */
export function SectionSkeleton({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "animate-pulse rounded-3xl border border-white/[0.06] bg-white/[0.02]",
        className,
      )}
      aria-hidden
    />
  );
}
