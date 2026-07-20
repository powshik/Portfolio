"use client";

import { useEffect, useState } from "react";

export type DeviceTier = "high" | "mid" | "low";

export interface TierConfig {
  tier: DeviceTier;
  particleCount: number;
  dpr: [number, number];
  postprocessing: boolean;
  shadows: boolean;
  reducedMotion: boolean;
}

const TIER_CONFIGS: Record<DeviceTier, Omit<TierConfig, "tier" | "reducedMotion">> = {
  high: { particleCount: 4200, dpr: [1, 1.75], postprocessing: true, shadows: true },
  mid: { particleCount: 1800, dpr: [1, 1.25], postprocessing: true, shadows: false },
  low: { particleCount: 700, dpr: [1, 1], postprocessing: false, shadows: false },
};

function detectTier(): DeviceTier {
  if (typeof window === "undefined") return "mid";

  const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
  const cores = navigator.hardwareConcurrency ?? 4;
  const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 4;
  const smallViewport = window.innerWidth < 768;

  // Cheap heuristic — no WebGL context probing on mount to avoid extra cost.
  if (isMobile || smallViewport) {
    if (cores <= 4 || memory <= 4) return "low";
    return "mid";
  }

  if (cores >= 8 && memory >= 8) return "high";
  if (cores >= 4) return "mid";
  return "low";
}

/**
 * Detects a coarse device performance tier once on mount and exposes
 * quality knobs (particle counts, DPR ceiling, postprocessing toggle)
 * that every 3D scene reads from instead of hardcoding "high" settings.
 * Also respects prefers-reduced-motion globally.
 */
export function useDeviceTier(): TierConfig {
  const [tier, setTier] = useState<DeviceTier>("mid");
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    setTier(detectTier());
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  return { tier, reducedMotion, ...TIER_CONFIGS[tier] };
}
