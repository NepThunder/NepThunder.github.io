"use client";

import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import type { Group } from "three";

const PIECES = [
  { position: [-2.25, 1.55, -0.4] as const, color: "#ffc857", scale: 0.24 },
  { position: [2.15, 1.35, -0.2] as const, color: "#ff6b5e", scale: 0.19 },
  { position: [-2.05, -1.35, 0.2] as const, color: "#19c37d", scale: 0.17 },
  { position: [2.28, -1.15, 0.1] as const, color: "#7c5cff", scale: 0.22 },
];

function FloatingPiece({ piece, index }: { piece: (typeof PIECES)[number]; index: number }) {
  const ref = useRef<Group>(null);
  const speed = 1.6 + index * 0.25;
  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime * speed + index * 1.7;
    ref.current.position.y = piece.position[1] + Math.sin(t) * 0.09;
    ref.current.rotation.x = Math.sin(t * 0.7) * 0.35;
    ref.current.rotation.y = Math.cos(t * 0.6) * 0.35;
  });
  return (
    <group ref={ref} position={[piece.position[0], piece.position[1], piece.position[2]]}>
      <mesh scale={piece.scale}>
        {index % 2 === 0 ? <icosahedronGeometry args={[1, 0]} /> : <octahedronGeometry args={[1, 0]} />}
        <meshStandardMaterial color={piece.color} roughness={0.24} metalness={0.08} flatShading />
      </mesh>
    </group>
  );
}

export function FloatingPieces() {
  return (
    <>
      {PIECES.map((piece, index) => (
        <FloatingPiece key={piece.color} piece={piece} index={index} />
      ))}
    </>
  );
}
