"use client";

import { Suspense, useEffect, useRef } from "react";
import { Canvas } from "@react-three/fiber";
import { EffectComposer, Bloom, Vignette, Noise } from "@react-three/postprocessing";
import { useSmoothScroll } from "@/components/layout/SmoothScrollProvider";
import { useDeviceTier } from "@/hooks/useDeviceTier";
import { Starfield } from "./Starfield";
import { ParticleField } from "./ParticleField";
import { SignalCore } from "./SignalCore";
import { CameraRig } from "./CameraRig";

export function BackgroundScene({ introComplete }: { introComplete: boolean }) {
  const { progress } = useSmoothScroll();
  const tier = useDeviceTier();

  const progressRef = useRef(0);
  const mouseRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    progressRef.current = progress;
  }, [progress]);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      mouseRef.current = {
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: (e.clientY / window.innerHeight) * 2 - 1,
      };
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <div className="fixed inset-0 z-0" aria-hidden>
      <Canvas
        dpr={tier.dpr}
        gl={{ antialias: false, powerPreference: "high-performance", alpha: false }}
        camera={{ fov: 55, position: [0, 0, 6], near: 0.1, far: 100 }}
      >
        <color attach="background" args={["#05060a"]} />
        <fog attach="fog" args={["#05060a", 4, 14]} />
        <ambientLight intensity={0.3} />

        <Suspense fallback={null}>
          <Starfield count={tier.tier === "low" ? 1200 : 2600} />
          <ParticleField
            count={tier.particleCount}
            color="#5eead4"
            spread={16}
          />
          <ParticleField
            count={Math.round(tier.particleCount * 0.4)}
            color="#8b5cf6"
            spread={22}
            size={0.05}
          />
          <SignalCore progressRef={progressRef} mouseRef={mouseRef} />
        </Suspense>

        <CameraRig progressRef={progressRef} mouseRef={mouseRef} introComplete={introComplete} />

        {tier.postprocessing && (
          <EffectComposer multisampling={0}>
            <Bloom
              intensity={0.65}
              luminanceThreshold={0.15}
              luminanceSmoothing={0.9}
              mipmapBlur
            />
            <Noise opacity={0.02} />
            <Vignette eskil={false} offset={0.15} darkness={0.9} />
          </EffectComposer>
        )}
      </Canvas>
    </div>
  );
}
