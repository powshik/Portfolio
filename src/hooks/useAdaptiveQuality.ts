"use client";

import { useFrame } from "@react-three/fiber";
import { useRef, useState } from "react";

/**
 * Watches real rendered FPS and flips `degraded` true if it stays
 * below threshold for a sustained window — the runtime fallback that
 * complements the static device-tier detection. Consumers can use
 * `degraded` to drop particle counts, disable bloom, etc. on the fly.
 */
export function useAdaptiveQuality(thresholdFps = 42, sustainedFrames = 90) {
  const [degraded, setDegraded] = useState(false);
  const lowFrameCount = useRef(0);
  const lastTime = useRef(performance.now());

  useFrame(() => {
    if (degraded) return;
    const now = performance.now();
    const delta = now - lastTime.current;
    lastTime.current = now;
    const fps = 1000 / Math.max(delta, 0.0001);

    if (fps < thresholdFps) {
      lowFrameCount.current += 1;
    } else {
      lowFrameCount.current = Math.max(0, lowFrameCount.current - 1);
    }

    if (lowFrameCount.current > sustainedFrames) {
      setDegraded(true);
    }
  });

  return degraded;
}
