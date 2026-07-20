"use client";

import { useFrame, useThree } from "@react-three/fiber";
import { lerp } from "@/lib/utils";

interface CameraRigProps {
  progressRef: React.MutableRefObject<number>;
  mouseRef: React.MutableRefObject<{ x: number; y: number }>;
  introComplete: boolean;
}

export function CameraRig({ progressRef, mouseRef, introComplete }: CameraRigProps) {
  const { camera } = useThree();

  useFrame((_, delta) => {
    const p = progressRef.current;

    // The camera "flies" forward through the field as the page scrolls,
    // with a gentle serpentine lateral path so it never feels linear.
    const targetZ = lerp(6, -2, p);
    const targetX = Math.sin(p * Math.PI * 3) * 0.8;
    const targetY = lerp(0, 0.6, p) + Math.cos(p * Math.PI * 2) * 0.3;

    const mouseInfluence = introComplete ? 1 : 0.2;

    camera.position.z = lerp(camera.position.z, targetZ, delta * 1.1);
    camera.position.x = lerp(
      camera.position.x,
      targetX + mouseRef.current.x * 0.5 * mouseInfluence,
      delta * 1.1
    );
    camera.position.y = lerp(
      camera.position.y,
      targetY - mouseRef.current.y * 0.3 * mouseInfluence,
      delta * 1.1
    );

    camera.lookAt(0, 0, -3);
  });

  return null;
}
