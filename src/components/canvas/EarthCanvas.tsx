"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useDeviceTier } from "@/hooks/useDeviceTier";

function Globe() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (groupRef.current) groupRef.current.rotation.y += delta * 0.15;
  });

  return (
    <group ref={groupRef}>
      <mesh>
        <icosahedronGeometry args={[1.6, 3]} />
        <meshBasicMaterial color="#4c7cff" wireframe transparent opacity={0.35} />
      </mesh>
      <mesh scale={1.001}>
        <icosahedronGeometry args={[1.6, 1]} />
        <meshBasicMaterial color="#5eead4" wireframe transparent opacity={0.5} />
      </mesh>
      <points>
        <icosahedronGeometry args={[1.62, 5]} />
        <pointsMaterial color="#8b5cf6" size={0.02} transparent opacity={0.7} />
      </points>
    </group>
  );
}

export function EarthCanvas() {
  const tier = useDeviceTier();
  return (
    <Canvas
      dpr={tier.dpr}
      gl={{ antialias: false, alpha: true }}
      camera={{ position: [0, 0, 4.2], fov: 45 }}
    >
      <ambientLight intensity={0.6} />
      <Globe />
    </Canvas>
  );
}
