"use client";

import { useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Html, OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import { skills, type Skill } from "@/data/content";
import { useDeviceTier } from "@/hooks/useDeviceTier";

const CATEGORY_COLOR: Record<Skill["category"], string> = {
  Language: "#4c7cff",
  Web: "#5eead4",
  AI: "#8b5cf6",
  Tooling: "#f0abfc",
  Core: "#fbbf24",
};

/** Even distribution of N points on a sphere surface. */
function fibonacciSphere(count: number, radius: number) {
  const points: [number, number, number][] = [];
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const theta = goldenAngle * i;
    points.push([Math.cos(theta) * r * radius, y * radius, Math.sin(theta) * r * radius]);
  }
  return points;
}

function SkillNode({
  skill,
  position,
  hovered,
  onHover,
}: {
  skill: Skill;
  position: [number, number, number];
  hovered: boolean;
  onHover: (name: string | null) => void;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const color = CATEGORY_COLOR[skill.category];

  useFrame((state) => {
    if (!meshRef.current) return;
    const pulse = 1 + Math.sin(state.clock.elapsedTime * 2 + position[0]) * 0.05;
    const targetScale = (hovered ? 2.2 : 1) * pulse;
    meshRef.current.scale.setScalar(
      THREE.MathUtils.lerp(meshRef.current.scale.x, targetScale, 0.15)
    );
  });

  return (
    <group position={position}>
      <mesh
        ref={meshRef}
        onPointerOver={(e) => {
          e.stopPropagation();
          onHover(skill.name);
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={() => {
          onHover(null);
          document.body.style.cursor = "auto";
        }}
      >
        <sphereGeometry args={[0.14, 16, 16]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={hovered ? 2.2 : 0.9}
          toneMapped={false}
        />
      </mesh>
      {hovered && (
        <Html center distanceFactor={8} style={{ pointerEvents: "none" }}>
          <div className="glass-strong whitespace-nowrap rounded-full px-4 py-1.5 text-xs font-medium text-ink">
            {skill.name}
          </div>
        </Html>
      )}
    </group>
  );
}

function Galaxy({ interactive }: { interactive: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState<string | null>(null);
  const positions = useMemo(() => fibonacciSphere(skills.length, 2.4), []);

  useFrame((_, delta) => {
    if (groupRef.current && !hovered) {
      groupRef.current.rotation.y += delta * 0.12;
    }
  });

  return (
    <group ref={groupRef}>
      {skills.map((skill, i) => (
        <SkillNode
          key={skill.name}
          skill={skill}
          position={positions[i]}
          hovered={hovered === skill.name}
          onHover={interactive ? setHovered : () => {}}
        />
      ))}
      {/* connective lines for a "constellation" feel */}
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[buildConnections(positions), 3]}
          />
        </bufferGeometry>
        <lineBasicMaterial color="#2a3050" transparent opacity={0.4} />
      </lineSegments>
    </group>
  );
}

function buildConnections(points: [number, number, number][]) {
  const arr: number[] = [];
  for (let i = 0; i < points.length; i++) {
    const next = points[(i + 3) % points.length];
    arr.push(...points[i], ...next);
  }
  return new Float32Array(arr);
}

export function SkillsGalaxyCanvas() {
  const tier = useDeviceTier();
  const interactive = tier.tier !== "low";

  return (
    <div className="h-[70vh] w-full">
      <Canvas
        dpr={tier.dpr}
        gl={{ antialias: false, powerPreference: "high-performance" }}
        camera={{ position: [0, 0, 6], fov: 50 }}
      >
        <color attach="background" args={["transparent" as unknown as THREE.ColorRepresentation]} />
        <ambientLight intensity={0.4} />
        <pointLight position={[5, 5, 5]} intensity={1.2} />
        <Galaxy interactive={interactive} />
        {interactive && (
          <OrbitControls
            enablePan={false}
            enableZoom={false}
            autoRotate={false}
            rotateSpeed={0.5}
          />
        )}
      </Canvas>
    </div>
  );
}
