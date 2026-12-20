"use client";

import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import { Group, MathUtils } from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { dragState } from "./dragState";
import { makeBackTexture, makeHomeTexture, makeTnTexture } from "./textures";

export function PhoneModel() {
  const group = useRef<Group>(null);
  const texture = useMemo(() => (typeof document === "undefined" ? null : makeHomeTexture()), []);
  const backTexture = useMemo(() => (typeof document === "undefined" ? null : makeBackTexture()), []);
  const tnTexture = useMemo(() => (typeof document === "undefined" ? null : makeTnTexture()), []);
  const bodyGeometry = useMemo(() => new RoundedBoxGeometry(2.18, 4.55, 0.24, 8, 0.2), []);
  useFrame((state, delta) => {
    if (!group.current) return;
    if (!dragState.dragging) {
      dragState.rotation += dragState.velocity * delta;
      dragState.velocity *= Math.pow(0.08, delta);
      if (performance.now() - dragState.lastInteraction > 5000 && dragState.lastInteraction > 0) {
        const nearest = Math.round((dragState.rotation + 0.28) / (Math.PI * 2)) * Math.PI * 2 - 0.28;
        dragState.rotation = MathUtils.damp(dragState.rotation, nearest, 0.55, delta);
        const nearestTilt = Math.round(dragState.tilt / (Math.PI * 2)) * Math.PI * 2;
        dragState.tilt = MathUtils.damp(dragState.tilt, nearestTilt, 0.55, delta);
      }
    }
    group.current.rotation.y = dragState.rotation;
    group.current.rotation.x = dragState.tilt + state.pointer.y * -0.04;
    group.current.position.y = Math.sin(state.clock.elapsedTime * 1.15) * 0.08;
  });
  return (
    <group ref={group} rotation={[0, -0.28, -0.03]}>
      <mesh geometry={bodyGeometry}>
        <meshStandardMaterial color="#c7d3d8" roughness={0.28} metalness={0.55} />
      </mesh>
      <mesh position={[0, 0, 0.125]}>
        <planeGeometry args={[2.02, 4.38]} />
        <meshBasicMaterial map={texture ?? undefined} transparent toneMapped={false} />
      </mesh>
      <mesh position={[0, 2.02, 0.14]}>
        <circleGeometry args={[0.055, 32]} />
        <meshStandardMaterial color="#05070a" roughness={0.3} />
      </mesh>
      <mesh position={[1.11, 1.25, 0]}>
        <boxGeometry args={[0.035, 0.42, 0.1]} />
        <meshStandardMaterial color="#9aa3ad" roughness={0.3} metalness={0.7} />
      </mesh>
      <mesh position={[1.11, 0.62, 0]}>
        <boxGeometry args={[0.035, 0.62, 0.1]} />
        <meshStandardMaterial color="#6b7280" roughness={0.3} metalness={0.7} />
      </mesh>
      <mesh position={[0, 0, -0.125]} rotation={[0, Math.PI, 0]}>
        <planeGeometry args={[2.02, 4.38]} />
        <meshStandardMaterial map={backTexture ?? undefined} roughness={0.3} metalness={0.4} />
      </mesh>
      <mesh position={[0.42, 1.45, -0.145]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.72, 0.72, 0.045, 56]} />
        <meshStandardMaterial color="#10151c" roughness={0.18} metalness={0.45} />
      </mesh>
      <mesh position={[0.42, 1.45, -0.172]} rotation={[0, Math.PI, 0]}>
        <ringGeometry args={[0.68, 0.72, 56]} />
        <meshStandardMaterial color="#8fa5ad" roughness={0.25} metalness={0.7} />
      </mesh>
      {[[0.72, 1.75], [0.12, 1.75], [0.72, 1.15], [0.12, 1.15]].map(([x, y]) => (
        <group key={`${x}-${y}`} position={[x, y, -0.176]}>
          <mesh rotation={[0, Math.PI, 0]}>
            <circleGeometry args={[0.19, 40]} />
            <meshStandardMaterial color="#232a33" roughness={0.2} metalness={0.5} />
          </mesh>
          <mesh position={[0, 0, -0.012]} rotation={[0, Math.PI, 0]}>
            <circleGeometry args={[0.115, 40]} />
            <meshStandardMaterial color="#0a1420" roughness={0.1} metalness={0.3} />
          </mesh>
          <mesh position={[0.04, 0.04, -0.02]} rotation={[0, Math.PI, 0]}>
            <circleGeometry args={[0.035, 24]} />
            <meshStandardMaterial color="#7fb2d9" roughness={0.1} />
          </mesh>
        </group>
      ))}
      <mesh position={[0, -0.1, -0.135]} rotation={[0, Math.PI, 0]}>
        <planeGeometry args={[0.72, 0.72]} />
        <meshBasicMaterial map={tnTexture ?? undefined} transparent toneMapped={false} />
      </mesh>
    </group>
  );
}
