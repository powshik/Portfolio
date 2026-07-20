"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { MeshDistortMaterial, Icosahedron } from "@react-three/drei";
import * as THREE from "three";
import { lerp } from "@/lib/utils";

interface SignalCoreProps {
  progressRef: React.MutableRefObject<number>;
  mouseRef: React.MutableRefObject<{ x: number; y: number }>;
}

const COLOR_STOPS: { at: number; color: string }[] = [
  { at: 0.0, color: "#4c7cff" }, // hero — signal blue
  { at: 0.16, color: "#5eead4" }, // about — cyan
  { at: 0.32, color: "#8b5cf6" }, // education — violet
  { at: 0.48, color: "#4c7cff" }, // experience — blue
  { at: 0.64, color: "#5eead4" }, // skills — cyan
  { at: 0.8, color: "#8b5cf6" }, // projects/journey — violet
  { at: 1.0, color: "#4c7cff" }, // contact — blue
];

function colorAt(progress: number) {
  for (let i = 0; i < COLOR_STOPS.length - 1; i++) {
    const a = COLOR_STOPS[i];
    const b = COLOR_STOPS[i + 1];
    if (progress >= a.at && progress <= b.at) {
      const t = (progress - a.at) / (b.at - a.at || 1);
      return new THREE.Color(a.color).lerp(new THREE.Color(b.color), t);
    }
  }
  return new THREE.Color(COLOR_STOPS[0].color);
}

/**
 * A single glowing distorted icosahedron that persists across the whole
 * page — the "through-line" signature element. Its position, scale,
 * rotation speed and color all evolve with scroll progress so the
 * background genuinely feels like one continuous space being traveled
 * through, rather than eight disconnected canvases.
 */
export function SignalCore({ progressRef, mouseRef }: SignalCoreProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const materialRef = useRef<React.ComponentRef<typeof MeshDistortMaterial>>(null);
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    const p = progressRef.current;
    if (!meshRef.current || !groupRef.current) return;

    // Waypoints: x/z drift so the core seems to move through space.
    const targetX = Math.sin(p * Math.PI * 2.4) * 2.6;
    const targetZ = lerp(-2, -6, p) + Math.cos(p * Math.PI * 1.6) * 1.4;
    const targetScale = lerp(1.1, 2.4, Math.sin(p * Math.PI)) + 0.6;

    groupRef.current.position.x = lerp(groupRef.current.position.x, targetX, delta * 1.4);
    groupRef.current.position.z = lerp(groupRef.current.position.z, targetZ, delta * 1.4);
    const s = lerp(meshRef.current.scale.x, targetScale, delta * 1.4);
    meshRef.current.scale.setScalar(s);

    meshRef.current.rotation.x += delta * 0.08;
    meshRef.current.rotation.y += delta * 0.12;

    // Mouse parallax — subtle tilt toward cursor.
    groupRef.current.rotation.y = lerp(
      groupRef.current.rotation.y,
      mouseRef.current.x * 0.25,
      delta * 1.2
    );
    groupRef.current.rotation.x = lerp(
      groupRef.current.rotation.x,
      -mouseRef.current.y * 0.15,
      delta * 1.2
    );

    if (materialRef.current) {
      const col = colorAt(p);
      (materialRef.current as unknown as { color: THREE.Color }).color.lerp(col, delta * 2);
      materialRef.current.distort = 0.35 + Math.sin(state.clock.elapsedTime * 0.4) * 0.08;
    }
  });

  return (
    <group ref={groupRef}>
      <Icosahedron ref={meshRef} args={[1, 5]} position={[0, 0, -3]}>
        <MeshDistortMaterial
          ref={materialRef}
          color="#4c7cff"
          roughness={0.15}
          metalness={0.6}
          distort={0.35}
          speed={1.4}
          wireframe
          transparent
          opacity={0.55}
        />
      </Icosahedron>
      <pointLight position={[0, 0, -3]} intensity={8} color="#5eead4" distance={8} />
    </group>
  );
}
