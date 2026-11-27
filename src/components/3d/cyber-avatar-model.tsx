"use client";

import * as React from "react";
import { useFrame } from "@react-three/fiber";
import { Float, Sparkles } from "@react-three/drei";
import * as THREE from "three";

export type AvatarState = "idle" | "listening" | "thinking" | "speaking";

interface CyberAvatarModelProps {
  state?: AvatarState;
  amplitude?: number; // 0.0 to 1.0 (from Web Audio or simulated voice)
  interactiveCursor?: boolean;
}

export function CyberAvatarModel({
  state = "idle",
  amplitude = 0,
  interactiveCursor = true,
}: CyberAvatarModelProps) {
  // References for animated meshes
  const groupRef = React.useRef<THREE.Group>(null);
  const headRef = React.useRef<THREE.Group>(null);
  const leftEyeRef = React.useRef<THREE.Mesh>(null);
  const rightEyeRef = React.useRef<THREE.Mesh>(null);
  const mouthBarsRef = React.useRef<(THREE.Mesh | null)[]>([]);
  const haloRing1Ref = React.useRef<THREE.Mesh>(null);
  const haloRing2Ref = React.useRef<THREE.Mesh>(null);
  const coreRef = React.useRef<THREE.Mesh>(null);

  // Mouse cursor tracking
  const mouse = React.useRef({ x: 0, y: 0 });
  const blinkTimer = React.useRef(0);
  const isBlinking = React.useRef(false);

  React.useEffect(() => {
    if (!interactiveCursor) return;

    const handleMouseMove = (e: MouseEvent) => {
      mouse.current = {
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: -(e.clientY / window.innerHeight) * 2 + 1,
      };
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [interactiveCursor]);

  // Color schemes based on avatar state
  const stateColors = React.useMemo(() => {
    switch (state) {
      case "listening":
        return {
          eye: "#10b981",
          mouth: "#34d399",
          ring: "#10b981",
          core: "#059669",
          light: "#34d399",
        };
      case "thinking":
        return {
          eye: "#f59e0b",
          mouth: "#fbbf24",
          ring: "#f59e0b",
          core: "#d97706",
          light: "#f59e0b",
        };
      case "speaking":
        return {
          eye: "#00f2fe",
          mouth: "#38bdf8",
          ring: "#06b6d4",
          core: "#0284c7",
          light: "#38bdf8",
        };
      case "idle":
      default:
        return {
          eye: "#00f2fe",
          mouth: "#22d3ee",
          ring: "#0891b2",
          core: "#0f766e",
          light: "#22d3ee",
        };
    }
  }, [state]);

  useFrame((stateObj, delta) => {
    const time = stateObj.clock.elapsedTime;

    // 1. Head rotation tracking mouse smoothly
    if (headRef.current) {
      const targetRotY = interactiveCursor ? mouse.current.x * 0.45 : Math.sin(time * 0.5) * 0.15;
      const targetRotX = interactiveCursor ? -mouse.current.y * 0.35 : Math.cos(time * 0.6) * 0.08;

      headRef.current.rotation.y = THREE.MathUtils.lerp(headRef.current.rotation.y, targetRotY, delta * 3.5);
      headRef.current.rotation.x = THREE.MathUtils.lerp(headRef.current.rotation.x, targetRotX, delta * 3.5);
      headRef.current.rotation.z = THREE.MathUtils.lerp(headRef.current.rotation.z, -targetRotY * 0.2, delta * 3.0);
    }

    // 2. Eye Blinking Logic (every ~3.5 seconds)
    blinkTimer.current += delta;
    if (blinkTimer.current > 3.5 && !isBlinking.current) {
      isBlinking.current = true;
      blinkTimer.current = 0;
    }

    if (isBlinking.current && leftEyeRef.current && rightEyeRef.current) {
      leftEyeRef.current.scale.y = THREE.MathUtils.lerp(leftEyeRef.current.scale.y, 0.1, delta * 25);
      rightEyeRef.current.scale.y = THREE.MathUtils.lerp(rightEyeRef.current.scale.y, 0.1, delta * 25);
      if (leftEyeRef.current.scale.y < 0.15) {
        isBlinking.current = false;
      }
    } else if (leftEyeRef.current && rightEyeRef.current) {
      leftEyeRef.current.scale.y = THREE.MathUtils.lerp(leftEyeRef.current.scale.y, 1.0, delta * 15);
      rightEyeRef.current.scale.y = THREE.MathUtils.lerp(rightEyeRef.current.scale.y, 1.0, delta * 15);
    }

    // 3. Animated Digital Mouth Bars (Equalizer Lip-Sync)
    mouthBarsRef.current.forEach((bar, idx) => {
      if (!bar) return;
      let targetHeight = 0.08;
      if (state === "speaking") {
        // High frequency modulation based on speech amplitude
        const wave = Math.sin(time * 18 + idx * 1.5) * 0.5 + 0.5;
        targetHeight = THREE.MathUtils.lerp(0.1, 0.45, (amplitude * 0.7 + wave * 0.3));
      } else if (state === "thinking") {
        // Scanning sine wave across bars
        targetHeight = 0.1 + Math.sin(time * 6 + idx * 0.8) * 0.08;
      } else if (state === "listening") {
        // Subtle rhythmic heartbeat
        targetHeight = 0.08 + Math.sin(time * 3 + idx) * 0.04;
      } else {
        // Idle gentle pulse
        targetHeight = 0.06 + Math.sin(time * 2 + idx * 0.5) * 0.03;
      }
      bar.scale.y = THREE.MathUtils.lerp(bar.scale.y, targetHeight * 8, delta * 14);
    });

    // 4. Holographic Halo Rings Animation
    if (haloRing1Ref.current) {
      haloRing1Ref.current.rotation.z += delta * (state === "thinking" ? 1.8 : 0.5);
      haloRing1Ref.current.rotation.x = Math.PI / 2.3 + Math.sin(time * 0.4) * 0.08;
    }
    if (haloRing2Ref.current) {
      haloRing2Ref.current.rotation.y += delta * (state === "thinking" ? -1.5 : -0.4);
      haloRing2Ref.current.rotation.z = Math.sin(time * 0.5) * 0.2;
    }

    // 5. Central Neural Core Pulse
    if (coreRef.current) {
      coreRef.current.rotation.x += delta * 0.8;
      coreRef.current.rotation.y += delta * 1.2;
      const corePulse = 1.0 + Math.sin(time * 4) * 0.15 + (state === "speaking" ? amplitude * 0.25 : 0);
      coreRef.current.scale.set(corePulse, corePulse, corePulse);
    }
  });

  return (
    <group ref={groupRef} position={[0, -0.05, 0]}>
      {/* Sci-Fi Lighting Setup */}
      <ambientLight intensity={1.2} />
      {/* Front Soft Fill Light */}
      <directionalLight position={[0, 2, 4]} intensity={2.5} color="#e0f2fe" />
      {/* State-driven Accent Lights */}
      <pointLight position={[-3, 2, 2]} intensity={3.5} color={stateColors.light} distance={12} />
      <pointLight position={[3, 2, -2]} intensity={2.5} color={stateColors.ring} distance={12} />
      {/* Under-glow Accent */}
      <pointLight position={[0, -1.8, 1.5]} intensity={2.0} color="#38bdf8" distance={6} />

      <Float speed={2.5} rotationIntensity={0.25} floatIntensity={0.5}>
        {/* ========================================================
            HEAD & CYBER HELMET ASSEMBLY
           ======================================================== */}
        <group ref={headRef} position={[0, 0.45, 0]}>
          {/* Main Cranial Shell (Ceramic Cyber Pearl / Slate) */}
          <mesh castShadow receiveShadow position={[0, 0, 0]} scale={[0.9, 1.12, 0.95]}>
            <sphereGeometry args={[1, 48, 48]} />
            <meshStandardMaterial
              color="#0f172a"
              emissive="#082f49"
              emissiveIntensity={0.4}
              roughness={0.2}
              metalness={0.6}
            />
          </mesh>

          {/* Cranial Top Aerodynamic Crest */}
          <mesh position={[0, 0.88, -0.05]} scale={[0.16, 0.22, 0.7]}>
            <boxGeometry args={[1, 1, 1]} />
            <meshStandardMaterial
              color="#0284c7"
              emissive={stateColors.light}
              emissiveIntensity={1.2}
              roughness={0.2}
              metalness={0.5}
            />
          </mesh>

          {/* Side Cybernetic Ear Pods / Audio Transducers */}
          {/* Left Ear */}
          <group position={[-0.92, 0.05, 0]} rotation={[0, 0, Math.PI / 2]}>
            <mesh>
              <cylinderGeometry args={[0.26, 0.28, 0.16, 32]} />
              <meshStandardMaterial color="#1e293b" roughness={0.3} metalness={0.7} />
            </mesh>
            <mesh position={[0, 0.09, 0]}>
              <ringGeometry args={[0.1, 0.22, 32]} />
              <meshBasicMaterial color={stateColors.ring} side={THREE.DoubleSide} />
            </mesh>
          </group>

          {/* Right Ear */}
          <group position={[0.92, 0.05, 0]} rotation={[0, 0, -Math.PI / 2]}>
            <mesh>
              <cylinderGeometry args={[0.26, 0.28, 0.16, 32]} />
              <meshStandardMaterial color="#1e293b" roughness={0.3} metalness={0.7} />
            </mesh>
            <mesh position={[0, 0.09, 0]}>
              <ringGeometry args={[0.1, 0.22, 32]} />
              <meshBasicMaterial color={stateColors.ring} side={THREE.DoubleSide} />
            </mesh>
          </group>

          {/* ========================================================
              CURVED HOLOGRAPHIC VISOR & DIGITAL FACE
             ======================================================== */}
          {/* Outer Translucent Glass Visor */}
          <mesh position={[0, -0.02, 0.42]} scale={[0.78, 0.86, 0.68]} rotation={[0.06, 0, 0]}>
            <sphereGeometry args={[1, 36, 36, 0, Math.PI * 2, 0, Math.PI / 1.7]} />
            <meshPhysicalMaterial
              color="#020617"
              roughness={0.08}
              metalness={0.3}
              transmission={0.55}
              transparent
              opacity={0.88}
              clearcoat={1.0}
              clearcoatRoughness={0.1}
            />
          </mesh>

          {/* Left Digital Ocular Eye */}
          <group position={[-0.26, 0.12, 0.9]}>
            <mesh ref={leftEyeRef}>
              <capsuleGeometry args={[0.05, 0.13, 16, 16]} />
              <meshBasicMaterial color={stateColors.eye} />
            </mesh>
            {/* Eye Glow Halo */}
            <mesh scale={1.8}>
              <circleGeometry args={[0.08, 16]} />
              <meshBasicMaterial color={stateColors.eye} transparent opacity={0.4} />
            </mesh>
          </group>

          {/* Right Digital Ocular Eye */}
          <group position={[0.26, 0.12, 0.9]}>
            <mesh ref={rightEyeRef}>
              <capsuleGeometry args={[0.05, 0.13, 16, 16]} />
              <meshBasicMaterial color={stateColors.eye} />
            </mesh>
            {/* Eye Glow Halo */}
            <mesh scale={1.8}>
              <circleGeometry args={[0.08, 16]} />
              <meshBasicMaterial color={stateColors.eye} transparent opacity={0.4} />
            </mesh>
          </group>

          {/* Digital Voice Waveform Equalizer (Lip-Sync Mouth) */}
          <group position={[0, -0.26, 0.88]}>
            {[-0.2, -0.1, 0, 0.1, 0.2].map((xOffset, idx) => (
              <mesh
                key={idx}
                ref={(el) => {
                  mouthBarsRef.current[idx] = el;
                }}
                position={[xOffset, 0, 0]}
              >
                <boxGeometry args={[0.04, 0.05, 0.02]} />
                <meshBasicMaterial color={stateColors.mouth} />
              </mesh>
            ))}
          </group>
        </group>

        {/* ========================================================
            SLEEK STREAMLINED CYBER PEDESTAL (NO FLAT BOX)
           ======================================================== */}
        <group position={[0, -0.65, 0]}>
          {/* Hydraulic Neck Joint */}
          <mesh position={[0, 0.38, -0.05]}>
            <cylinderGeometry args={[0.26, 0.32, 0.32, 24]} />
            <meshStandardMaterial
              color="#1e293b"
              emissive="#082f49"
              emissiveIntensity={0.2}
              roughness={0.3}
              metalness={0.7}
            />
          </mesh>

          {/* Aerodynamic Streamlined Collar Base (Curved Cyber Disc) */}
          <mesh position={[0, 0.15, 0]}>
            <cylinderGeometry args={[0.65, 0.85, 0.18, 36]} />
            <meshStandardMaterial
              color="#0f172a"
              emissive="#0369a1"
              emissiveIntensity={0.35}
              roughness={0.2}
              metalness={0.6}
            />
          </mesh>

          {/* Glowing Collar Trim Ring */}
          <mesh position={[0, 0.24, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.66, 0.02, 16, 64]} />
            <meshBasicMaterial color={stateColors.ring} />
          </mesh>

          {/* Central Neural Quantum Core (Floating Faceted Gem) */}
          <group position={[0, 0.15, 0.52]}>
            <mesh ref={coreRef} scale={0.18}>
              <octahedronGeometry args={[1, 0]} />
              <meshStandardMaterial
                color={stateColors.core}
                emissive={stateColors.core}
                emissiveIntensity={3.0}
                roughness={0.1}
                metalness={0.9}
              />
            </mesh>
            <pointLight intensity={2.5} distance={3} color={stateColors.core} />
          </group>
        </group>

        {/* ========================================================
            HOLOGRAPHIC GYROSCOPIC HUD RINGS
           ======================================================== */}
        {/* Ring 1: Primary Equatorial Halo */}
        <mesh ref={haloRing1Ref} position={[0, 0.35, 0]} scale={1.8}>
          <torusGeometry args={[1, 0.016, 16, 96]} />
          <meshStandardMaterial
            color={stateColors.ring}
            emissive={stateColors.ring}
            emissiveIntensity={2.0}
            wireframe
          />
        </mesh>

        {/* Ring 2: Tilted Gyroscopic Data Track */}
        <mesh ref={haloRing2Ref} position={[0, 0.35, 0]} scale={2.05}>
          <torusGeometry args={[1, 0.012, 16, 80]} />
          <meshStandardMaterial
            color="#38bdf8"
            emissive="#0284c7"
            emissiveIntensity={1.6}
            transparent
            opacity={0.7}
          />
        </mesh>

        {/* Cyber Sparkles / Ambient Neural Energy */}
        <Sparkles
          count={50}
          scale={3.2}
          size={2.4}
          speed={0.4}
          color={stateColors.ring}
          opacity={0.75}
        />
      </Float>
    </group>
  );
}
