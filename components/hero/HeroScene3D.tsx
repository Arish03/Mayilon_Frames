"use client";

import { useRef, useMemo, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import * as THREE from "three";

/* ── Single Floating Frame ───────────────────── */
function PhotoFrame({
  position,
  rotation,
  color,
  scale = 1,
}: {
  position: [number, number, number];
  rotation: [number, number, number];
  color: string;
  scale?: number;
}) {
  const meshRef = useRef<THREE.Group>(null);
  const { pointer } = useThree();

  useFrame((_, delta) => {
    if (!meshRef.current) return;
    // Gentle mouse-follow parallax
    meshRef.current.rotation.y = THREE.MathUtils.lerp(
      meshRef.current.rotation.y,
      pointer.x * 0.15 + rotation[1],
      delta * 2
    );
    meshRef.current.rotation.x = THREE.MathUtils.lerp(
      meshRef.current.rotation.x,
      -pointer.y * 0.1 + rotation[0],
      delta * 2
    );
  });

  // Frame border geometry (4 thin boxes forming a rectangle)
  const frameWidth = 2.4 * scale;
  const frameHeight = 3.0 * scale;
  const borderThickness = 0.15 * scale;
  const borderDepth = 0.12 * scale;

  return (
    <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.8}>
      <group ref={meshRef} position={position}>
        {/* Frame border - Top */}
        <mesh position={[0, frameHeight / 2, 0]}>
          <boxGeometry args={[frameWidth + borderThickness, borderThickness, borderDepth]} />
          <meshStandardMaterial color={color} roughness={0.3} metalness={0.6} />
        </mesh>
        {/* Frame border - Bottom */}
        <mesh position={[0, -frameHeight / 2, 0]}>
          <boxGeometry args={[frameWidth + borderThickness, borderThickness, borderDepth]} />
          <meshStandardMaterial color={color} roughness={0.3} metalness={0.6} />
        </mesh>
        {/* Frame border - Left */}
        <mesh position={[-frameWidth / 2, 0, 0]}>
          <boxGeometry args={[borderThickness, frameHeight + borderThickness, borderDepth]} />
          <meshStandardMaterial color={color} roughness={0.3} metalness={0.6} />
        </mesh>
        {/* Frame border - Right */}
        <mesh position={[frameWidth / 2, 0, 0]}>
          <boxGeometry args={[borderThickness, frameHeight + borderThickness, borderDepth]} />
          <meshStandardMaterial color={color} roughness={0.3} metalness={0.6} />
        </mesh>
        {/* Glass/Photo placeholder inside frame */}
        <mesh position={[0, 0, -0.02]}>
          <planeGeometry args={[frameWidth - borderThickness * 0.5, frameHeight - borderThickness * 0.5]} />
          <GradientMaterial />
        </mesh>
      </group>
    </Float>
  );
}

/* ── Gradient placeholder material for "photo" inside frame ── */
function GradientMaterial() {
  const texture = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 256;
    canvas.height = 320;
    const ctx = canvas.getContext("2d")!;
    const gradient = ctx.createLinearGradient(0, 0, 256, 320);
    gradient.addColorStop(0, "#e8d5b7");
    gradient.addColorStop(0.5, "#f5e6d3");
    gradient.addColorStop(1, "#d4c4a8");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 256, 320);

    // Add subtle photo icon hint
    ctx.fillStyle = "rgba(180, 160, 130, 0.3)";
    ctx.beginPath();
    ctx.arc(128, 140, 30, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(60, 260);
    ctx.lineTo(128, 190);
    ctx.lineTo(196, 260);
    ctx.closePath();
    ctx.fill();

    const tex = new THREE.CanvasTexture(canvas);
    return tex;
  }, []);

  return <meshBasicMaterial map={texture} />;
}

/* ── Subtle ambient particles ────────────────── */
function Particles() {
  const count = 40;
  const [positions] = useState(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 16;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 10;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 8;
    }
    return pos;
  });

  const ref = useRef<THREE.Points>(null);
  useFrame((_, delta) => {
    if (!ref.current) return;
    ref.current.rotation.y += delta * 0.02;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
          count={count}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.04}
        color="#d4a900"
        transparent
        opacity={0.4}
        sizeAttenuation
      />
    </points>
  );
}

/* ── Main 3D Scene ───────────────────────────── */
export default function HeroScene3D() {
  return (
    <div className="absolute inset-0 w-full h-full">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 45 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
        style={{ background: "transparent" }}
      >
        <ambientLight intensity={0.5} />
        <directionalLight position={[5, 5, 5]} intensity={1} color="#fffef5" />
        <directionalLight position={[-3, 2, -2]} intensity={0.3} color="#1a6abf" />

        {/* 5 Floating frames at different positions */}
        <PhotoFrame
          position={[-3.5, 0.8, -1]}
          rotation={[0.1, 0.3, 0]}
          color="#8B4513"
          scale={0.8}
        />
        <PhotoFrame
          position={[-1.2, -0.5, 0.5]}
          rotation={[-0.1, -0.2, 0]}
          color="#1a2340"
          scale={0.9}
        />
        <PhotoFrame
          position={[1.3, 0.6, 0]}
          rotation={[0.05, 0.15, 0]}
          color="#d4a900"
          scale={1.0}
        />
        <PhotoFrame
          position={[3.5, -0.3, -0.5]}
          rotation={[-0.05, -0.25, 0]}
          color="#5c3317"
          scale={0.75}
        />
        <PhotoFrame
          position={[0.2, -1.8, -1.5]}
          rotation={[0.15, 0.1, 0]}
          color="#2c2c2c"
          scale={0.65}
        />

        <Particles />
      </Canvas>
    </div>
  );
}
