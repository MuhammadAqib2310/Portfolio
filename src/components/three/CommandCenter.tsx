"use client";
import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { Text } from "@react-three/drei";
import * as THREE from "three";

export default function CommandCenter() {
  const floorGlowRef = useRef<THREE.MeshBasicMaterial>(null);
  const ringRef      = useRef<THREE.Mesh>(null);
  const ring2Ref     = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (floorGlowRef.current) {
      floorGlowRef.current.opacity = 0.08 + Math.sin(t * 0.8) * 0.03;
    }
    if (ringRef.current)  ringRef.current.rotation.z  = t * 0.15;
    if (ring2Ref.current) ring2Ref.current.rotation.z = -t * 0.1;
  });

  /* curved wall segments */
  const wallSegments = useMemo(() => {
    const segs = [];
    const count = 24;
    for (let i = 0; i < count; i++) {
      const angle  = (i / count) * Math.PI * 2;
      const radius = 9.5;
      segs.push({
        x:     Math.sin(angle) * radius,
        z:     Math.cos(angle) * radius,
        angle: angle,
        i,
      });
    }
    return segs;
  }, []);

  /* floor grid lines */
  const gridLines = useMemo(() => {
    const lines: { x1: number; z1: number; x2: number; z2: number }[] = [];
    for (let i = -8; i <= 8; i += 1.6) {
      lines.push({ x1: i, z1: -8, x2: i, z2: 8 });
      lines.push({ x1: -8, z1: i, x2: 8, z2: i });
    }
    return lines;
  }, []);

  return (
    <group>

      {/* ── Floor ── */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2, 0]} receiveShadow>
        <circleGeometry args={[11, 64]} />
        <meshStandardMaterial
          color="#04040A"
          metalness={0.9}
          roughness={0.1}
          envMapIntensity={0.5}
        />
      </mesh>

      {/* Floor centre glow disc */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.98, 0]}>
        <circleGeometry args={[3.5, 48]} />
        <meshBasicMaterial ref={floorGlowRef} color="#FF6B00" transparent opacity={0.08} />
      </mesh>

      {/* Floor grid */}
      {gridLines.map((l, i) => {
        const mx = (l.x1 + l.x2) / 2;
        const mz = (l.z1 + l.z2) / 2;
        const len = Math.sqrt((l.x2 - l.x1) ** 2 + (l.z2 - l.z1) ** 2);
        const rot = l.x1 === l.x2 ? 0 : Math.PI / 2;
        return (
          <mesh key={i} position={[mx, -1.97, mz]} rotation={[-Math.PI / 2, 0, rot]}>
            <planeGeometry args={[0.008, len]} />
            <meshBasicMaterial color="#FF6B00" transparent opacity={0.07} />
          </mesh>
        );
      })}

      {/* Floor outer ring */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.96, 0]}>
        <ringGeometry args={[9.2, 9.6, 64]} />
        <meshBasicMaterial color="#FF6B00" transparent opacity={0.3} side={THREE.DoubleSide} />
      </mesh>

      {/* Inner platform ring */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.96, 0]}>
        <ringGeometry args={[2.8, 3.2, 48]} />
        <meshBasicMaterial color="#FF6B00" transparent opacity={0.4} side={THREE.DoubleSide} />
      </mesh>

      {/* Spinning holographic rings */}
      <mesh ref={ringRef} position={[0, -0.5, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[2.6, 2.75, 64]} />
        <meshBasicMaterial color="#FF6B00" transparent opacity={0.25} side={THREE.DoubleSide} />
      </mesh>
      <mesh ref={ring2Ref} position={[0, -0.3, 0]} rotation={[Math.PI / 2.2, 0, 0]}>
        <ringGeometry args={[2.3, 2.42, 64]} />
        <meshBasicMaterial color="#00D4FF" transparent opacity={0.2} side={THREE.DoubleSide} />
      </mesh>

      {/* ── Curved orange walls ── */}
      {wallSegments.map(({ x, z, angle, i }) => {
        const isAccent = i % 4 === 0;
        return (
          <group key={i} position={[x, 0, z]} rotation={[0, -angle, 0]}>
            {/* Main wall panel */}
            <mesh position={[0, 0, 0]} receiveShadow castShadow>
              <boxGeometry args={[2.5, 6, 0.3]} />
              <meshStandardMaterial
                color={isAccent ? "#1A0800" : "#080810"}
                emissive={isAccent ? "#FF6B00" : "#050510"}
                emissiveIntensity={isAccent ? 0.06 : 0.02}
                metalness={0.8}
                roughness={0.3}
              />
            </mesh>
            {/* Orange accent strip */}
            {isAccent && (
              <mesh position={[0, 2.9, 0.16]}>
                <boxGeometry args={[0.08, 0.6, 0.02]} />
                <meshBasicMaterial color="#FF6B00" transparent opacity={0.9} />
              </mesh>
            )}
            {/* Blue accent strip */}
            {i % 6 === 0 && (
              <mesh position={[0.8, 1.5, 0.16]}>
                <boxGeometry args={[0.04, 2.5, 0.02]} />
                <meshBasicMaterial color="#00D4FF" transparent opacity={0.6} />
              </mesh>
            )}
          </group>
        );
      })}

      {/* ── Ceiling ring structure ── */}
      <mesh position={[0, 3.5, 0]}>
        <torusGeometry args={[8.5, 0.18, 12, 64]} />
        <meshStandardMaterial
          color="#0A0A18"
          emissive="#FF6B00"
          emissiveIntensity={0.15}
          metalness={0.9}
          roughness={0.1}
        />
      </mesh>

      {/* Ceiling inner ring */}
      <mesh position={[0, 3.2, 0]}>
        <torusGeometry args={[4, 0.08, 8, 48]} />
        <meshStandardMaterial
          color="#0A0A18"
          emissive="#00D4FF"
          emissiveIntensity={0.3}
          metalness={0.9}
          roughness={0.1}
        />
      </mesh>

      {/* ── Ceiling panels ── */}
      <mesh position={[0, 3.6, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <circleGeometry args={[9, 32]} />
        <meshStandardMaterial color="#030308" metalness={0.9} roughness={0.1} />
      </mesh>

      {/* Ceiling downlights — orange spots */}
      {[0, 60, 120, 180, 240, 300].map((deg, i) => {
        const r = 5.5;
        const a = (deg * Math.PI) / 180;
        return (
          <group key={i} position={[Math.sin(a) * r, 3.3, Math.cos(a) * r]}>
            <mesh>
              <sphereGeometry args={[0.08, 8, 8]} />
              <meshBasicMaterial color="#FF8C00" />
            </mesh>
            <pointLight color="#FF6B00" intensity={1.2} distance={5} decay={2} />
          </group>
        );
      })}

      {/* ── Central holographic pillar ── */}
      <mesh position={[0, -2, 0]}>
        <cylinderGeometry args={[0.08, 0.08, 0.5, 8]} />
        <meshBasicMaterial color="#FF6B00" transparent opacity={0.6} />
      </mesh>

      {/* ── Floor indicator text ── */}
      <Text
        position={[0, -1.9, 2.8]}
        rotation={[-Math.PI / 2, 0, 0]}
        fontSize={0.12}
        color="#FF6B00"
        anchorX="center"
      >
        {"◄ COMMAND CENTER ►"}
      </Text>

      {/* ── Ambient environment light strips on floor ── */}
      {[0, 72, 144, 216, 288].map((deg, i) => {
        const r = 7;
        const a = (deg * Math.PI) / 180;
        return (
          <mesh
            key={i}
            position={[Math.sin(a) * r, -1.95, Math.cos(a) * r]}
            rotation={[-Math.PI / 2, 0, a]}
          >
            <planeGeometry args={[0.06, 1.8]} />
            <meshBasicMaterial color={i % 2 === 0 ? "#FF6B00" : "#00D4FF"} transparent opacity={0.5} />
          </mesh>
        );
      })}
    </group>
  );
}
