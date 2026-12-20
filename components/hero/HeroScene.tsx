"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import type { Mesh } from "three";
import { dragState } from "./dragState";
import { FloatingPieces } from "./FloatingPieces";
import { PhoneModel } from "./PhoneModel";
import { makeShadowTexture } from "./textures";

const originalWarn = console.warn.bind(console);
console.warn = (...args: unknown[]) => {
  if (typeof args[0] === "string" && args[0].startsWith("THREE.Clock:")) return;
  originalWarn(...args);
};

function OrbitRing({ radius, color, rotation, speed }: { radius: number; color: string; rotation: [number, number, number]; speed: number }) {
  const ref = useRef<Mesh>(null);
  useFrame((_, delta) => { if (ref.current) ref.current.rotation.z += delta * speed; });
  return (
    <mesh ref={ref} rotation={rotation}>
      <torusGeometry args={[radius, 0.018, 12, 160]} />
      <meshStandardMaterial color={color} roughness={0.28} metalness={0.15} />
    </mesh>
  );
}

export default function HeroScene({ onReady, active = true }: { onReady?: () => void; active?: boolean }) {
  useEffect(() => {
    let secondFrame = 0;
    const firstFrame = window.requestAnimationFrame(() => {
      secondFrame = window.requestAnimationFrame(() => onReady?.());
    });
    return () => {
      window.cancelAnimationFrame(firstFrame);
      window.cancelAnimationFrame(secondFrame);
    };
  }, [onReady]);
  const shadowTexture = useMemo(() => (typeof document === "undefined" ? null : makeShadowTexture()), []);

  return (
    <div
      className="h-full w-full cursor-grab touch-none active:cursor-grabbing"
      role="img"
      aria-label="3D OnePlus 11R style phone showing the home screen. Drag left or right to spin it."
      onPointerDown={(event) => {
        dragState.dragging = true;
        dragState.lastX = event.clientX;
        dragState.lastY = event.clientY;
        dragState.lastInteraction = performance.now();
        dragState.velocity = 0;
        event.currentTarget.setPointerCapture(event.pointerId);
      }}
      onPointerMove={(event) => {
        if (!dragState.dragging) return;
        const dx = event.clientX - dragState.lastX;
        const dy = event.clientY - dragState.lastY;
        dragState.lastX = event.clientX;
        dragState.lastY = event.clientY;
        dragState.rotation += dx * 0.012;
        dragState.tilt += dy * 0.01;
        dragState.velocity = dx * 0.012 * 60;
        dragState.lastInteraction = performance.now();
      }}
      onPointerUp={() => { dragState.dragging = false; dragState.lastInteraction = performance.now(); }}
      onPointerCancel={() => { dragState.dragging = false; dragState.lastInteraction = performance.now(); }}
    >
      <Canvas camera={{ position: [0, 0.15, 7.4], fov: 42 }} dpr={[1, 1.6]} frameloop={active ? "always" : "never"} gl={{ antialias: true, alpha: true }}>
        <ambientLight intensity={1.55} />
        <directionalLight position={[4, 6, 5]} intensity={2.4} />
        <pointLight position={[-4, 2, 4]} intensity={18} color="#93c5fd" />
        <pointLight position={[4, -3, 3]} intensity={10} color="#ffc857" />
        <OrbitRing radius={2.85} color="#2563eb" rotation={[1.18, 0.25, 0.2]} speed={0.16} />
        <OrbitRing radius={3.18} color="#ffc857" rotation={[1.42, -0.35, -0.3]} speed={-0.11} />
        <OrbitRing radius={2.45} color="#19c37d" rotation={[0.92, 0.7, 0.55]} speed={0.2} />
        <PhoneModel />
        <FloatingPieces />
        <mesh position={[0, -2.75, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[5.2, 2.2]} />
          <meshBasicMaterial map={shadowTexture ?? undefined} transparent depthWrite={false} />
        </mesh>
      </Canvas>
    </div>
  );
}
