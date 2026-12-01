"use client";
import { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Text, RoundedBox } from "@react-three/drei";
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
  const groupRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);
  const glowRef = useRef<THREE.MeshBasicMaterial>(null);

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;
    groupRef.current.position.y = position[1] + Math.sin(t * 0.5 + index) * 0.05;
    if (glowRef.current) {
      glowRef.current.opacity = hovered
        ? 0.35 + Math.sin(t * 3) * 0.1
        : 0.15 + Math.sin(t * 1.5 + index) * 0.05;
    }
  });

  const accentColor = color === "orange" ? "#FF6B00" : "#00D4FF";
  const glowColor   = color === "orange" ? "#FF8C00" : "#0EA5E9";

  return (
    <group
      ref={groupRef}
      position={position}
      rotation={rotation}
      onClick={onClick}
      onPointerEnter={() => { setHovered(true); document.body.style.cursor = "pointer"; }}
      onPointerLeave={() => { setHovered(false); document.body.style.cursor = "none"; }}
    >
      {/* Screen glow backing */}
      <mesh position={[0, 0, -0.02]}>
        <planeGeometry args={[2.6, 1.7]} />
        <meshBasicMaterial ref={glowRef} color={accentColor} transparent opacity={0.15} />
      </mesh>

      {/* Screen frame */}
      <RoundedBox args={[2.5, 1.6, 0.06]} radius={0.06} smoothness={4}>
        <meshStandardMaterial
          color="#0A0A14"
          emissive={accentColor}
          emissiveIntensity={hovered ? 0.08 : 0.03}
          metalness={0.8}
          roughness={0.2}
        />
      </RoundedBox>

      {/* Top bar */}
      <mesh position={[0, 0.65, 0.04]}>
        <planeGeometry args={[2.4, 0.07]} />
        <meshBasicMaterial color={accentColor} transparent opacity={0.9} />
      </mesh>

      {/* Category label */}
      <Text
        position={[-0.9, 0.5, 0.05]}
        fontSize={0.09}
        color={accentColor}
        anchorX="left"
        font="/fonts/inter-bold.woff"
        maxWidth={2}
      >
        {category.toUpperCase()}
      </Text>

      {/* Project number */}
      <Text
        position={[0.95, 0.5, 0.05]}
        fontSize={0.08}
        color="#505068"
        anchorX="right"
        maxWidth={1}
      >
        {String(index + 1).padStart(2, "0")}
      </Text>

      {/* Title */}
      <Text
        position={[-0.9, 0.3, 0.05]}
        fontSize={0.14}
        color="#F0F0F5"
        anchorX="left"
        fontWeight="bold"
        maxWidth={2}
      >
        {title}
      </Text>

      {/* Tech tags */}
      {tech.slice(0, 3).map((t, i) => (
        <group key={t} position={[-0.9 + i * 0.72, -0.1, 0.05]}>
          <mesh>
            <planeGeometry args={[0.65, 0.18]} />
            <meshBasicMaterial color={accentColor} transparent opacity={0.12} />
          </mesh>
          <Text
            position={[0, 0, 0.01]}
            fontSize={0.07}
            color={accentColor}
            anchorX="center"
            maxWidth={0.65}
          >
            {t}
          </Text>
        </group>
      ))}

      {/* Bottom status */}
      <Text
        position={[-0.9, -0.55, 0.05]}
        fontSize={0.075}
        color="#505068"
        anchorX="left"
        maxWidth={2}
      >
        {"► CLICK TO EXPLORE"}
      </Text>

      {/* Hover indicator dot */}
      {hovered && (
        <mesh position={[0.9, -0.55, 0.05]}>
          <circleGeometry args={[0.05, 16]} />
          <meshBasicMaterial color={accentColor} />
        </mesh>
      )}

      {/* Corner accents */}
      {[[-1.15, 0.72], [1.15, 0.72], [-1.15, -0.72], [1.15, -0.72]].map(([x, y], ci) => (
        <mesh key={ci} position={[x, y, 0.04]}>
          <planeGeometry args={[0.08, 0.08]} />
          <meshBasicMaterial color={glowColor} transparent opacity={0.8} />
        </mesh>
      ))}
    </group>
  );
}
