"use client";

import { Stars } from "@react-three/drei";
import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import type { Group } from "three";

export function Starfield({ count = 3000 }: { count?: number }) {
  const ref = useRef<Group>(null);

  useFrame((_, delta) => {
    if (ref.current) {
      ref.current.rotation.y += delta * 0.006;
      ref.current.rotation.x += delta * 0.0015;
    }
  });

  return (
    <group ref={ref}>
      <Stars
        radius={80}
        depth={50}
        count={count}
        factor={4}
        saturation={0}
        fade
        speed={0.4}
      />
    </group>
  );
}
