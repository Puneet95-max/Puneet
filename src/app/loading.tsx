import { Loader2 } from "lucide-react";

export default function Loading() {
  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center gap-4 px-6">
      <Loader2 className="h-10 w-10 animate-spin text-cyan-400/90" aria-hidden />
      <p className="text-sm font-medium tracking-wide text-white/50">Loading experience…</p>
    </div>
  );
}
