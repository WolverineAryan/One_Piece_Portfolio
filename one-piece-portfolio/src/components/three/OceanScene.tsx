"use client";

import { Canvas } from "@react-three/fiber";
import { Float } from "@react-three/drei";

import PirateShip from "./PirateShip";
import Moon from "./Moon";

function Ocean() {
  return (
    <mesh
      rotation={[-Math.PI / 2, 0, 0]}
      position={[0, -1, 0]}
    >
      <planeGeometry args={[500, 500]} />

      <meshStandardMaterial
        color="#071b2f"
        metalness={0.6}
        roughness={0.2}
      />
    </mesh>
  );
}

export default function OceanScene() {
  return (
    <Canvas camera={{ position: [0, 5, 10] }}>
      <fog attach="fog" args={["#050505", 10, 100]} />

      <ambientLight intensity={0.2} />

      <directionalLight
        position={[5, 15, 5]}
        intensity={2}
      />

      <Moon />

      <Ocean />

      <Float speed={1}>
        <PirateShip />
      </Float>
    </Canvas>
  );
}