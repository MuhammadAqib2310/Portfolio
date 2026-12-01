"use client";
import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { Text } from "@react-three/drei";
import * as THREE from "three";

export default function PortalScene() {
  const portalRingRef  = useRef<THREE.Mesh>(null);
  const innerRingRef   = useRef<THREE.Mesh>(null);
  const outerRingRef   = useRef<THREE.Mesh>(null);
  const particlesRef   = useRef<THREE.Points>(null);
  const energyRef      = useRef<THREE.Mesh>(null);

  /* Portal particles */
  const particles = useMemo(() => {
    const count = 800;
    const positions = new Float32Array(count * 3);
    const colors    = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const angle  = Math.random() * Math.PI * 2;
      const radius = 2.5 + (Math.random() - 0.5) * 2.5;
      const height = (Math.random() - 0.5) * 6;
      positions[i * 3]     = Math.sin(angle) * radius;
      positions[i * 3 + 1] = height;
      positions[i * 3 + 2] = Math.cos(angle) * radius;

      const colorChoice = Math.random();
      if (colorChoice < 0.33) {
        colors[i * 3] = 1; colors[i * 3 + 1] = 0.42; colors[i * 3 + 2] = 0;
      } else if (colorChoice < 0.66) {
        colors[i * 3] = 0; colors[i * 3 + 1] = 0.83; colors[i * 3 + 2] = 1;
      } else {
        colors[i * 3] = 0.5; colors[i * 3 + 1] = 0.2; colors[i * 3 + 2] = 1;
      }
    }
    return { positions, colors };
  }, []);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (portalRingRef.current)  portalRingRef.current.rotation.z  = t * 0.3;
    if (innerRingRef.current)   innerRingRef.current.rotation.z   = -t * 0.5;
    if (outerRingRef.current)   outerRingRef.current.rotation.z   = t * 0.15;
    if (particlesRef.current)   particlesRef.current.rotation.y   = t * 0.05;
    if (energyRef.current) {
      (energyRef.current.material as THREE.MeshBasicMaterial).opacity =
        0.3 + Math.sin(t * 2) * 0.15;
    }
  });

  return (
    <group>
      {/* Background environment */}
      <mesh>
        <sphereGeometry args={[25, 32, 32]} />
        <meshBasicMaterial color="#030308" side={THREE.BackSide} />
      </mesh>

      {/* Star field */}
      {useMemo(() => {        const stars = [];
        for (let i = 0; i < 300; i++) {
          const theta = Math.random() * Math.PI * 2;
          const phi   = Math.acos(2 * Math.random() - 1);
          const r     = 20 + Math.random() * 4;
          stars.push(
            <mesh
              key={i}
              position={[
                r * Math.sin(phi) * Math.cos(theta),
                r * Math.cos(phi),
                r * Math.sin(phi) * Math.sin(theta),
              ]}
            >
              <sphereGeometry args={[0.04 + Math.random() * 0.06, 4, 4]} />
              <meshBasicMaterial
                color={Math.random() > 0.5 ? "#FF6B00" : "#00D4FF"}
                transparent
                opacity={0.4 + Math.random() * 0.5}
              />
            </mesh>
          );
        }
        return stars;
      // eslint-disable-next-line react-hooks/exhaustive-deps
      }, [])}

      {/* Portal energy core */}
      <mesh ref={energyRef} position={[0, 0, 0]}>
        <circleGeometry args={[2.2, 64]} />
        <meshBasicMaterial
          color="#6600FF"
          transparent
          opacity={0.3}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Portal swirl layers */}
      {[2.3, 1.8, 1.3].map((r, i) => (
        <mesh key={i} position={[0, 0, (i - 1) * 0.1]}>
          <ringGeometry args={[r - 0.15, r, 48]} />
          <meshBasicMaterial
            color={i === 0 ? "#FF6B00" : i === 1 ? "#00D4FF" : "#9B30FF"}
            transparent
            opacity={0.6 - i * 0.1}
            side={THREE.DoubleSide}
          />
        </mesh>
      ))}

      {/* Main portal ring */}
      <mesh ref={portalRingRef} position={[0, 0, 0]}>
        <torusGeometry args={[2.5, 0.12, 12, 80]} />
        <meshStandardMaterial
          color="#FF6B00"
          emissive="#FF8C00"
          emissiveIntensity={1.2}
          metalness={0.8}
          roughness={0.1}
        />
      </mesh>

      {/* Inner ring */}
      <mesh ref={innerRingRef} position={[0, 0, 0.1]}>
        <torusGeometry args={[1.9, 0.06, 8, 64]} />
        <meshStandardMaterial
          color="#00D4FF"
          emissive="#00D4FF"
          emissiveIntensity={1.5}
          metalness={0.9}
          roughness={0.05}
        />
      </mesh>

      {/* Outer ring */}
      <mesh ref={outerRingRef} position={[0, 0, -0.1]}>
        <torusGeometry args={[3.1, 0.08, 8, 64]} />
        <meshStandardMaterial
          color="#9B30FF"
          emissive="#9B30FF"
          emissiveIntensity={0.8}
          metalness={0.8}
          roughness={0.2}
        />
      </mesh>

      {/* Decorative spokes */}
      {[0, 45, 90, 135, 180, 225, 270, 315].map((deg, i) => {
        const a = (deg * Math.PI) / 180;
        return (
          <mesh
            key={i}
            position={[Math.sin(a) * 2.5, Math.cos(a) * 2.5, 0]}
            rotation={[0, 0, a]}
          >
            <boxGeometry args={[0.04, 0.5, 0.04]} />
            <meshStandardMaterial
              color={i % 2 === 0 ? "#FF6B00" : "#00D4FF"}
              emissive={i % 2 === 0 ? "#FF6B00" : "#00D4FF"}
              emissiveIntensity={0.8}
            />
          </mesh>
        );
      })}

      {/* Particle swarm */}
      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[particles.positions, 3]}
            count={particles.positions.length / 3}
            array={particles.positions}
            itemSize={3}
          />
          <bufferAttribute
            attach="attributes-color"
            args={[particles.colors, 3]}
            count={particles.colors.length / 3}
            array={particles.colors}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.045}
          vertexColors
          transparent
          opacity={0.8}
          sizeAttenuation
        />
      </points>

      {/* Portal lights */}
      <pointLight color="#FF6B00" intensity={3} distance={8} decay={2} position={[0, 0, 1]} />
      <pointLight color="#00D4FF" intensity={2} distance={6} decay={2} position={[0, 0, -1]} />
      <pointLight color="#9B30FF" intensity={2} distance={5} decay={2} position={[2, 2, 0]} />

      {/* Scene title */}
      <Text
        position={[0, 4.2, 0]}
        fontSize={0.28}
        color="#F0F0F5"
        anchorX="center"
        fontWeight="bold"
      >
        ENTER THE DIGITAL REALM
      </Text>
      <Text
        position={[0, 3.75, 0]}
        fontSize={0.14}
        color="#FF6B00"
        anchorX="center"
      >
        AI · AUTOMATION · FULL STACK · INNOVATION
      </Text>

      {/* Floor glow */}
      <mesh position={[0, -3.5, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[6, 48]} />
        <meshBasicMaterial color="#FF6B00" transparent opacity={0.04} />
      </mesh>
    </group>
  );
}
