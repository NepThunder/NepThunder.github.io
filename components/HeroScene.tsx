"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, Float, RoundedBox } from "@react-three/drei";
import { useMemo, useRef } from "react";
import * as THREE from "three";

const originalWarn = console.warn.bind(console);
console.warn = (...args: unknown[]) => {
  if (typeof args[0] === "string" && args[0].startsWith("THREE.Clock:")) return;
  originalWarn(...args);
};

function OrbitRing({ radius, color, rotation, speed }: { radius: number; color: string; rotation: [number, number, number]; speed: number }) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((_, delta) => { if (ref.current) ref.current.rotation.z += delta * speed; });
  return (
    <mesh ref={ref} rotation={rotation}>
      <torusGeometry args={[radius, 0.018, 12, 160]} />
      <meshStandardMaterial color={color} roughness={0.28} metalness={0.15} />
    </mesh>
  );
}

function makeHomeTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 540;
  canvas.height = 1170;
  const ctx = canvas.getContext("2d")!;
  ctx.beginPath();
  ctx.roundRect(0, 0, 540, 1170, 64);
  ctx.clip();
  const grad = ctx.createLinearGradient(0, 0, 540, 1170);
  grad.addColorStop(0, "#0f2a5c");
  grad.addColorStop(0.55, "#1450a0");
  grad.addColorStop(1, "#0aa6a6");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 540, 1170);
  ctx.fillStyle = "rgba(255,255,255,0.14)";
  ctx.beginPath(); ctx.arc(470, 180, 210, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(40, 980, 240, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#ffffff";
  ctx.font = "600 30px system-ui, sans-serif";
  ctx.fillText("7:45", 34, 52);
  ctx.textAlign = "right";
  ctx.fillText("5G  ▰", 506, 52);
  ctx.textAlign = "left";
  ctx.font = "300 118px system-ui, sans-serif";
  ctx.fillText("7:45", 36, 215);
  ctx.font = "500 34px system-ui, sans-serif";
  ctx.fillText("Sat, 19 Dec · 18° Kathmandu", 40, 268);
  const round = (x: number, y: number, w: number, h: number, r: number, fill: string) => {
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, r);
    ctx.fillStyle = fill;
    ctx.fill();
  };
  round(36, 310, 468, 72, 36, "rgba(255,255,255,0.96)");
  ctx.font = "700 40px system-ui, sans-serif";
  ctx.fillStyle = "#4285f4"; ctx.fillText("G", 66, 360);
  ctx.fillStyle = "#5f6368"; ctx.font = "400 32px system-ui, sans-serif";
  ctx.fillText("Search", 122, 359);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  const apps: [string, string, string][] = [
    ["GGStream", "#1a1617", "G"], ["Post Scheduler", "#216ccc", "▦"],
  ];
  const realIcons: Record<string, string> = { GGStream: "/projects/ggstream-icon.webp", "Post Scheduler": "/projects/post-scheduler-icon.webp" };
  apps.forEach(([label, color, glyph], index) => {
    const col = index % 4;
    const row = Math.floor(index / 4);
    const x = 48 + col * 122;
    const y = 450 + row * 176;
    round(x, y, 92, 92, 26, color);
    const iconSrc = realIcons[label];
    if (iconSrc) {
      const img = new Image();
      img.onload = () => {
        ctx.save();
        ctx.beginPath();
        ctx.roundRect(x, y, 92, 92, 26);
        ctx.clip();
        ctx.drawImage(img, x, y, 92, 92);
        ctx.restore();
        texture.needsUpdate = true;
      };
      img.src = iconSrc;
    }
    ctx.fillStyle = label === "Browser" ? "#2563eb" : "#ffffff";
    ctx.font = "700 48px system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(glyph, x + 46, y + 64);
    ctx.font = "500 21px system-ui, sans-serif";
    ctx.fillStyle = "#ffffff";
    ctx.fillText(label.length > 11 ? label.slice(0, 10) + "…" : label, x + 46, y + 128);
    ctx.textAlign = "left";
  });
  round(28, 1012, 484, 118, 34, "rgba(255,255,255,0.22)");
  ["☎", "◉", "✉", "◎", "◐"].forEach((glyph, index) => {
    const x = 58 + index * 94;
    round(x, 1032, 76, 76, 22, ["#1a9e4b", "#374151", "#2563eb", "#f59e0b", "#ffffff"][index]);
    ctx.fillStyle = index === 4 ? "#2563eb" : "#ffffff";
    ctx.font = "700 40px system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(glyph, x + 38, 1084);
    ctx.textAlign = "left";
  });
  return texture;
}

function makeBackTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 540;
  canvas.height = 1170;
  const ctx = canvas.getContext("2d")!;
  const grad = ctx.createLinearGradient(0, 0, 540, 1170);
  grad.addColorStop(0, "#d7e4e8");
  grad.addColorStop(0.45, "#aec6cd");
  grad.addColorStop(1, "#c9d9de");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 540, 1170);
  ctx.fillStyle = "rgba(255,255,255,0.35)";
  ctx.fillRect(0, 0, 150, 1170);
  ctx.strokeStyle = "rgba(90,115,125,0.55)";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(0, 392);
  ctx.lineTo(540, 392);
  ctx.stroke();
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

function makeTnTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 360;
  canvas.height = 360;
  const ctx = canvas.getContext("2d")!;
  ctx.strokeStyle = "#33424a";
  ctx.lineWidth = 13;
  ctx.strokeRect(78, 92, 176, 176);
  ctx.fillStyle = "#33424a";
  ctx.font = "700 118px system-ui, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("TN", 166, 222);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

type DragState = { dragging: boolean; lastX: number; lastY: number; rotation: number; tilt: number; velocity: number; lastInteraction: number };
const dragState: DragState = { dragging: false, lastX: 0, lastY: 0, rotation: -0.28, tilt: 0, velocity: 0, lastInteraction: 0 };

function PhoneCore() {
  const group = useRef<THREE.Group>(null);
  const texture = useMemo(() => (typeof document === "undefined" ? null : makeHomeTexture()), []);
  const backTexture = useMemo(() => (typeof document === "undefined" ? null : makeBackTexture()), []);
  const tnTexture = useMemo(() => (typeof document === "undefined" ? null : makeTnTexture()), []);
  useFrame((state, delta) => {
    if (!group.current) return;
    if (!dragState.dragging) {
      dragState.rotation += dragState.velocity * delta;
      dragState.velocity *= Math.pow(0.08, delta);
      if (performance.now() - dragState.lastInteraction > 5000 && dragState.lastInteraction > 0) {
        const nearest = Math.round((dragState.rotation + 0.28) / (Math.PI * 2)) * Math.PI * 2 - 0.28;
        dragState.rotation = THREE.MathUtils.damp(dragState.rotation, nearest, 0.55, delta);
        const nearestTilt = Math.round(dragState.tilt / (Math.PI * 2)) * Math.PI * 2;
        dragState.tilt = THREE.MathUtils.damp(dragState.tilt, nearestTilt, 0.55, delta);
      }
    }
    group.current.rotation.y = dragState.rotation;
    group.current.rotation.x = dragState.tilt + state.pointer.y * -0.04;
    group.current.position.y = Math.sin(state.clock.elapsedTime * 1.15) * 0.08;
  });
  return (
    <group ref={group} rotation={[0, -0.28, -0.03]}>
      <RoundedBox args={[2.18, 4.55, 0.24]} radius={0.2} smoothness={8}>
        <meshStandardMaterial color="#c7d3d8" roughness={0.28} metalness={0.55} />
      </RoundedBox>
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

function FloatingPieces() {
  const pieces = [
    { position: [-2.25, 1.55, -0.4] as const, color: "#ffc857", scale: 0.24 },
    { position: [2.15, 1.35, -0.2] as const, color: "#ff6b5e", scale: 0.19 },
    { position: [-2.05, -1.35, 0.2] as const, color: "#19c37d", scale: 0.17 },
    { position: [2.28, -1.15, 0.1] as const, color: "#7c5cff", scale: 0.22 },
  ];
  return (
    <>
      {pieces.map((piece, index) => (
        <Float key={piece.color} speed={1.6 + index * 0.25} rotationIntensity={0.7} floatIntensity={0.9}>
          <mesh position={piece.position} scale={piece.scale}>
            {index % 2 === 0 ? <icosahedronGeometry args={[1, 0]} /> : <octahedronGeometry args={[1, 0]} />}
            <meshStandardMaterial color={piece.color} roughness={0.24} metalness={0.08} flatShading />
          </mesh>
        </Float>
      ))}
    </>
  );
}

export default function HeroScene() {
  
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
      <Canvas camera={{ position: [0, 0.15, 7.4], fov: 42 }} dpr={[1, 1.8]} gl={{ antialias: true, alpha: true }}>
        <ambientLight intensity={1.55} />
        <directionalLight position={[4, 6, 5]} intensity={2.4} />
        <pointLight position={[-4, 2, 4]} intensity={18} color="#93c5fd" />
        <pointLight position={[4, -3, 3]} intensity={10} color="#ffc857" />
        <OrbitRing radius={2.85} color="#2563eb" rotation={[1.18, 0.25, 0.2]} speed={0.16} />
        <OrbitRing radius={3.18} color="#ffc857" rotation={[1.42, -0.35, -0.3]} speed={-0.11} />
        <OrbitRing radius={2.45} color="#19c37d" rotation={[0.92, 0.7, 0.55]} speed={0.2} />
        <PhoneCore />
        <FloatingPieces />
        <ContactShadows position={[0, -2.75, 0]} opacity={0.28} scale={8} blur={2.8} far={3.2} color="#111827" />
      </Canvas>
    </div>
  );
}
