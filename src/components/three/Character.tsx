"use client";
import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export default function Character() {
  const groupRef   = useRef<THREE.Group>(null);
  const bodyRef    = useRef<THREE.Mesh>(null);
  const headRef    = useRef<THREE.Mesh>(null);
  const lArmRef    = useRef<THREE.Mesh>(null);
  const rArmRef    = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (groupRef.current) {
      groupRef.current.position.y = Math.sin(t * 0.6) * 0.04;
      groupRef.current.rotation.y = Math.sin(t * 0.3) * 0.08;
    }
    if (lArmRef.current) lArmRef.current.rotation.x = Math.sin(t * 0.8) * 0.15;
    if (rArmRef.current) rArmRef.current.rotation.x = -Math.sin(t * 0.8) * 0.15;
    if (headRef.current) headRef.current.rotation.y = Math.sin(t * 0.4) * 0.1;
  });

  const suitColor    = "#0F0F1A";
  const accentColor  = "#FF6B00";
  const visorColor   = "#00D4FF";
  const metalColor   = "#1A1A2E";

  return (
    <group ref={groupRef} position={[0, -1.2, 0]}>

      {/* Legs */}
      {[-0.18, 0.18].map((x, i) => (
        <group key={i} position={[x, 0, 0]}>
          {/* Upper leg */}
          <mesh position={[0, 0.38, 0]}>
            <capsuleGeometry args={[0.11, 0.42, 6, 8]} />
            <meshStandardMaterial color={suitColor} metalness={0.7} roughness={0.3} />
          </mesh>
          {/* Knee accent */}
          <mesh position={[0, 0.16, 0.08]}>
            <boxGeometry args={[0.14, 0.06, 0.04]} />
            <meshStandardMaterial color={accentColor} emissive={accentColor} emissiveIntensity={0.4} />
          </mesh>
          {/* Lower leg */}
          <mesh position={[0, -0.1, 0]}>
            <capsuleGeometry args={[0.09, 0.38, 6, 8]} />
            <meshStandardMaterial color={metalColor} metalness={0.8} roughness={0.2} />
          </mesh>
          {/* Boot */}
          <mesh position={[0, -0.35, 0.03]}>
            <boxGeometry args={[0.16, 0.12, 0.22]} />
            <meshStandardMaterial color="#050508" metalness={0.9} roughness={0.1} />
          </mesh>
        </group>
      ))}

      {/* Torso */}
      <mesh ref={bodyRef} position={[0, 0.98, 0]}>
        <capsuleGeometry args={[0.22, 0.52, 8, 12]} />
        <meshStandardMaterial color={suitColor} metalness={0.6} roughness={0.3} />
      </mesh>

      {/* Chest plate */}
      <mesh position={[0, 1.02, 0.18]}>
        <boxGeometry args={[0.32, 0.38, 0.06]} />
        <meshStandardMaterial color={metalColor} metalness={0.9} roughness={0.1} />
      </mesh>

      {/* Chest accent lines */}
      <mesh position={[0, 1.08, 0.22]}>
        <boxGeometry args={[0.24, 0.03, 0.02]} />
        <meshStandardMaterial color={accentColor} emissive={accentColor} emissiveIntensity={0.8} />
      </mesh>
      <mesh position={[0, 0.98, 0.22]}>
        <boxGeometry args={[0.18, 0.02, 0.02]} />
        <meshStandardMaterial color={visorColor} emissive={visorColor} emissiveIntensity={0.8} />
      </mesh>

      {/* Shoulder pads */}
      {[-0.32, 0.32].map((x, i) => (
        <mesh key={i} position={[x, 1.14, 0]}>
          <sphereGeometry args={[0.13, 10, 8]} />
          <meshStandardMaterial color={metalColor} metalness={0.9} roughness={0.1} />
        </mesh>
      ))}

      {/* Arms */}
      {[
        { x: -0.38, ref: lArmRef },
        { x:  0.38, ref: rArmRef },
      ].map(({ x, ref }, i) => (
        <group key={i} position={[x, 0.95, 0]}>
          <mesh ref={ref} position={[0, -0.18, 0]}>
            <capsuleGeometry args={[0.09, 0.44, 6, 8]} />
            <meshStandardMaterial color={suitColor} metalness={0.7} roughness={0.3} />
          </mesh>
          {/* Elbow accent */}
          <mesh position={[x < 0 ? -0.04 : 0.04, -0.3, 0]}>
            <boxGeometry args={[0.06, 0.1, 0.1]} />
            <meshStandardMaterial color={accentColor} emissive={accentColor} emissiveIntensity={0.3} />
          </mesh>
          {/* Forearm */}
          <mesh position={[0, -0.52, 0]}>
            <capsuleGeometry args={[0.07, 0.3, 6, 8]} />
            <meshStandardMaterial color={metalColor} metalness={0.8} roughness={0.2} />
          </mesh>
          {/* Hand */}
          <mesh position={[0, -0.72, 0]}>
            <sphereGeometry args={[0.08, 8, 8]} />
            <meshStandardMaterial color={metalColor} metalness={0.8} roughness={0.2} />
          </mesh>
        </group>
      ))}

      {/* Neck */}
      <mesh position={[0, 1.44, 0]}>
        <cylinderGeometry args={[0.07, 0.09, 0.14, 8]} />
        <meshStandardMaterial color={metalColor} metalness={0.8} roughness={0.2} />
      </mesh>

      {/* Head */}
      <group ref={headRef} position={[0, 1.66, 0]}>
        {/* Helmet */}
        <mesh>
          <sphereGeometry args={[0.21, 14, 12]} />
          <meshStandardMaterial color={suitColor} metalness={0.7} roughness={0.25} />
        </mesh>
        {/* Visor */}
        <mesh position={[0, 0.02, 0.14]}>
          <boxGeometry args={[0.26, 0.1, 0.04]} />
          <meshStandardMaterial
            color={visorColor}
            emissive={visorColor}
            emissiveIntensity={0.9}
            transparent
            opacity={0.85}
          />
        </mesh>
        {/* Helmet top accent */}
        <mesh position={[0, 0.2, 0]}>
          <boxGeometry args={[0.08, 0.06, 0.08]} />
          <meshStandardMaterial color={accentColor} emissive={accentColor} emissiveIntensity={0.6} />
        </mesh>
        {/* Side vents */}
        {[-0.18, 0.18].map((x, i) => (
          <mesh key={i} position={[x, 0, 0.04]}>
            <boxGeometry args={[0.04, 0.12, 0.06]} />
            <meshStandardMaterial color={accentColor} emissive={accentColor} emissiveIntensity={0.4} />
          </mesh>
        ))}
      </group>

      {/* Ground energy glow */}
      <mesh position={[0, -0.52, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.35, 32]} />
        <meshBasicMaterial color={accentColor} transparent opacity={0.15} />
      </mesh>
    </group>
  );
}
