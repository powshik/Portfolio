"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

interface LoaderProps {
  onComplete: () => void;
}

/**
 * Cinematic loader: progress ring fills 0->100, then the panel
 * splits open (two halves slide apart) to reveal the hero underneath.
 */
export function Loader({ onComplete }: LoaderProps) {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState<"loading" | "reveal" | "done">("loading");

  useEffect(() => {
    let raf: number;
    const start = performance.now();
    const duration = 1800;

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.round(eased * 100));
      if (t < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setPhase("reveal");
        setTimeout(() => setPhase("done"), 900);
        setTimeout(onComplete, 1500);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [onComplete]);

  const circumference = 2 * Math.PI * 44;

  return (
    <AnimatePresence>
      {phase !== "done" && (
        <div className="fixed inset-0 z-[100] flex">
          <motion.div
            className="relative flex h-full w-1/2 items-center justify-end bg-[var(--void)]"
            animate={phase === "reveal" ? { x: "-100%" } : { x: 0 }}
            transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
          >
            <LoaderMark progress={progress} circumference={circumference} side="left" />
          </motion.div>
          <motion.div
            className="relative flex h-full w-1/2 items-center justify-start bg-[var(--void)]"
            animate={phase === "reveal" ? { x: "100%" } : { x: 0 }}
            transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
          >
            <LoaderMark progress={progress} circumference={circumference} side="right" />
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

function LoaderMark({
  progress,
  circumference,
  side,
}: {
  progress: number;
  circumference: number;
  side: "left" | "right";
}) {
  return (
    <div
      className="absolute top-1/2 flex -translate-y-1/2 flex-col items-center gap-6"
      style={{ [side === "left" ? "right" : "left"]: "-56px" } as React.CSSProperties}
    >
      <svg width="100" height="100" viewBox="0 0 100 100" className="-rotate-90">
        <circle
          cx="50"
          cy="50"
          r="44"
          fill="none"
          stroke="var(--line)"
          strokeWidth="1"
        />
        <circle
          cx="50"
          cy="50"
          r="44"
          fill="none"
          stroke="url(#loader-gradient)"
          strokeWidth="1.5"
          strokeDasharray={circumference}
          strokeDashoffset={circumference - (progress / 100) * circumference}
          strokeLinecap="round"
        />
        <defs>
          <linearGradient id="loader-gradient" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="var(--signal-cyan)" />
            <stop offset="100%" stopColor="var(--signal-violet)" />
          </linearGradient>
        </defs>
      </svg>
      <span className="eyebrow tabular-nums">{progress}%</span>
      <span className="eyebrow whitespace-nowrap">Initializing Signal</span>
    </div>
  );
}
