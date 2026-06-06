"use client";

import { useFrame } from "@react-three/fiber";
import { useRef } from "react";

export default function PirateShip() {
  const ref = useRef<any>();

  useFrame((state) => {
    if (!ref.current) return;

    ref.current.position.y =
      Math.sin(state.clock.elapsedTime) * 0.2;

    ref.current.rotation.z =
      Math.sin(state.clock.elapsedTime) * 0.05;
  });

  return (
    <mesh ref={ref} position={[0, 1, 0]}>
      <boxGeometry args={[2, 1, 5]} />
      <meshStandardMaterial color="#d4af37" />
    </mesh>
  );
}