"use client";

import { useSmoothScroll } from "@/components/layout/SmoothScrollProvider";

export function ScrollProgress() {
  const { progress } = useSmoothScroll();

  return (
    <div className="fixed right-6 top-1/2 z-40 hidden -translate-y-1/2 lg:block">
      <div className="relative h-40 w-px bg-[var(--line)]">
        <div
          className="absolute left-1/2 top-0 w-px -translate-x-1/2 bg-gradient-to-b from-[var(--signal-cyan)] to-[var(--signal-violet)] transition-[height] duration-150"
          style={{ height: `${progress * 100}%` }}
        />
      </div>
      <span className="eyebrow mt-3 block -rotate-90 text-[10px] tabular-nums opacity-60">
        {String(Math.round(progress * 100)).padStart(2, "0")}
      </span>
    </div>
  );
}
