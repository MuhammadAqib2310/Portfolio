"use client";
import { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface ProjectScreenProps {
  position: [number, number, number];
  rotation: [number, number, number];
  title: string;
  category: string;
  tech: string[];
  color: string;
  index: number;
  onClick: () => void;
}

export default function ProjectScreen({
  position, rotation, title, category, tech, color, index, onClick
}: ProjectScreenProps) {
  const groupRef  = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);

  const accent = color === "orange" ? "#FF6B00" : "#00D4FF";
  const accentDark = color === "orange" ? new THREE.Color("#FF6B00") : new THREE.Color("#00D4FF");

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;
    groupRef.current.position.y = position[1] + Math.sin(t * 0.5 + index) * 0.06;
  });

  return (
    <group
      ref={groupRef}
      position={position}
      rotation={rotation}
      onClick={onClick}
      onPointerEnter={() => { setHovered(true); document.body.style.cursor = "pointer"; }}
      onPointerLeave={() => { setHovered(false); document.body.style.cursor = "none"; }}
    >
      {/* Screen body */}
      <mesh>
        <boxGeometry args={[2.5, 1.6, 0.07]} />
        <meshStandardMaterial
          color="#07071A"
          emissive={accentDark}
          emissiveIntensity={hovered ? 0.12 : 0.04}
          metalness={0.8}
          roughness={0.3}
        />
      </mesh>

      {/* Screen border glow */}
      <mesh position={[0, 0, 0.001]}>
        <boxGeometry args={[2.56, 1.66, 0.01]} />
        <meshBasicMaterial
          color={accent}
          transparent
          opacity={hovered ? 0.5 : 0.2}
          wireframe
        />
      </mesh>

      {/* Top accent bar */}
      <mesh position={[0, 0.72, 0.045]}>
        <boxGeometry args={[2.5, 0.06, 0.01]} />
        <meshBasicMaterial color={accent} transparent opacity={0.9} />
      </mesh>

      {/* Bottom accent bar */}
      <mesh position={[0, -0.72, 0.045]}>
        <boxGeometry args={[2.5, 0.03, 0.01]} />
        <meshBasicMaterial color={accent} transparent opacity={0.5} />
      </mesh>

      {/* Category color block */}
      <mesh position={[-0.85, 0.5, 0.045]}>
        <boxGeometry args={[0.5, 0.12, 0.01]} />
        <meshBasicMaterial color={accent} transparent opacity={0.3} />
      </mesh>

      {/* Title color block */}
      <mesh position={[0, 0.2, 0.045]}>
        <boxGeometry args={[2.0, 0.08, 0.01]} />
        <meshBasicMaterial color="#F0F0F5" transparent opacity={0.12} />
      </mesh>

      {/* Tech tag blocks */}
      {tech.slice(0, 3).map((_, i) => (
        <mesh key={i} position={[-0.75 + i * 0.65, -0.15, 0.045]}>
          <boxGeometry args={[0.58, 0.14, 0.01]} />
          <meshBasicMaterial color={accent} transparent opacity={0.15} />
        </mesh>
      ))}

      {/* Index number block */}
      <mesh position={[1.0, 0.56, 0.045]}>
        <boxGeometry args={[0.26, 0.18, 0.01]} />
        <meshBasicMaterial color={accent} transparent opacity={0.2} />
      </mesh>

      {/* Corner accents */}
      {([ [-1.18, 0.74], [1.18, 0.74], [-1.18, -0.74], [1.18, -0.74] ] as [number,number][]).map(([x, y], ci) => (
        <mesh key={ci} position={[x, y, 0.045]}>
          <boxGeometry args={[0.1, 0.1, 0.01]} />
          <meshBasicMaterial color={accent} transparent opacity={0.9} />
        </mesh>
      ))}

      {/* Hover glow plane */}
      {hovered && (
        <mesh position={[0, 0, -0.04]}>
          <planeGeometry args={[2.8, 1.9]} />
          <meshBasicMaterial color={accent} transparent opacity={0.08} />
        </mesh>
      )}

      {/* Point light when hovered */}
      {hovered && (
        <pointLight color={accent} intensity={1.5} distance={3} decay={2} position={[0, 0, 0.5]} />
      )}
    </group>
  );
}
