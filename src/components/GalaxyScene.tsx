"use client";
import { useRef, useMemo, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { motion, AnimatePresence } from "framer-motion";
import * as THREE from "three";

/* ─── Data ─── */
const PLANETS = [
  {
    id: "about",
    label: "About Me",
    icon: "👨‍💻",
    color: "#00C6FF",
    emissive: "#004466",
    size: 1.1,
    orbitRadius: 5,
    orbitSpeed: 0.18,
    startAngle: 0,
    desc: "AI Automation Engineer & Full Stack Developer from Pakistan. I build intelligent systems, SaaS platforms and AI-powered applications.",
    details: ["BS Computer Science — MNS University 2022–2026", "3+ years experience", "AI, Web, Mobile development", "Available for global projects"],
  },
  {
    id: "projects",
    label: "Projects",
    icon: "🚀",
    color: "#7B2FFF",
    emissive: "#2d0066",
    size: 1.3,
    orbitRadius: 8.5,
    orbitSpeed: 0.12,
    startAngle: Math.PI / 3,
    desc: "6 real production projects — from AI legal platforms to autonomous agent systems.",
    details: ["QanoonBridge — Legal-Tech SaaS", "Nexora AI — Autonomous Agents", "BrainGrid — Analytics Dashboard", "Weather AI App — Live", "Plant Disease Detection", "AI B2B Lead Generation"],
  },
  {
    id: "skills",
    label: "Skills",
    icon: "⚡",
    color: "#00FFF0",
    emissive: "#004433",
    size: 0.95,
    orbitRadius: 12,
    orbitSpeed: 0.08,
    startAngle: (2 * Math.PI) / 3,
    desc: "Full stack expertise across frontend, backend, AI/ML, and cloud infrastructure.",
    details: ["React · Next.js · TypeScript", "Python · FastAPI · Node.js", "OpenAI · LangChain · Gemini", "PostgreSQL · MongoDB · Redis"],
  },
  {
    id: "journey",
    label: "Journey",
    icon: "🎓",
    color: "#FF6B9D",
    emissive: "#660033",
    size: 0.85,
    orbitRadius: 15.5,
    orbitSpeed: 0.06,
    startAngle: Math.PI,
    desc: "My professional journey from CS student to AI Engineer serving global clients.",
    details: ["BS CS — MNS University 2022–2026", "IT Intern — News Channel 2026", "SEO Intern — GAO Tech 2026", "Freelance since 2022"],
  },
  {
    id: "contact",
    label: "Contact",
    icon: "📡",
    color: "#FFB347",
    emissive: "#664400",
    size: 0.9,
    orbitRadius: 19,
    orbitSpeed: 0.045,
    startAngle: (4 * Math.PI) / 3,
    desc: "Let's build something amazing together. Available for projects worldwide.",
    details: ["aqibm8123@gmail.com", "WhatsApp: +92 337 501 3984", "LinkedIn: muhammad-aqib-715397408", "GitHub: MuhammadAqib2310"],
  },
];

/* ─── Star Field ─── */
function Stars() {
  const ref = useRef<THREE.Points>(null);
  const geo = useRef<THREE.BufferGeometry>(null);

  const positions = useMemo(() => {
    const arr = new Float32Array(4000 * 3);
    for (let i = 0; i < 4000; i++) {
      const r = 30 + Math.random() * 60;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      arr[i * 3]     = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.cos(phi);
      arr[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
    }
    return arr;
  }, []);

  const colors = useMemo(() => {
    const arr = new Float32Array(4000 * 3);
    const palette = [
      [1, 1, 1], [0, 0.78, 1], [0.48, 0.19, 1], [0, 1, 0.94],
    ];
    for (let i = 0; i < 4000; i++) {
      const c = palette[Math.floor(Math.random() * palette.length)];
      arr[i * 3] = c[0]; arr[i * 3 + 1] = c[1]; arr[i * 3 + 2] = c[2];
    }
    return arr;
  }, []);

  useFrame((s) => {
    if (ref.current) ref.current.rotation.y = s.clock.elapsedTime * 0.006;
  });

  return (
    <points ref={ref}>
      <bufferGeometry ref={geo}>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color"    args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.05} vertexColors transparent opacity={0.85} sizeAttenuation />
    </points>
  );
}

/* ─── Nebula / Galaxy Core ─── */
function GalaxyCore() {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((s) => {
    if (ref.current) ref.current.rotation.z = s.clock.elapsedTime * 0.04;
  });
  return (
    <group>
      {/* Core glow */}
      <mesh ref={ref}>
        <sphereGeometry args={[1.8, 32, 32]} />
        <meshBasicMaterial color="#000820" transparent opacity={0.6} />
      </mesh>
      <pointLight color="#00C6FF" intensity={4} distance={25} decay={1.5} position={[0, 0, 0]} />
      <pointLight color="#7B2FFF" intensity={2} distance={20} decay={2}   position={[2, 1, 0]} />
      <pointLight color="#00FFF0" intensity={1.5} distance={15} decay={2} position={[-2, -1, 0]} />
    </group>
  );
}

/* ─── Orbit Ring ─── */
function OrbitRing({ radius }: { radius: number }) {
  const pts = useMemo(() => {
    const arr: THREE.Vector3[] = [];
    for (let i = 0; i <= 128; i++) {
      const a = (i / 128) * Math.PI * 2;
      arr.push(new THREE.Vector3(Math.cos(a) * radius, 0, Math.sin(a) * radius));
    }
    return arr;
  }, [radius]);

  return (
    <line>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[new Float32Array(pts.flatMap(p => [p.x, p.y, p.z])), 3]}
        />
      </bufferGeometry>
      <lineBasicMaterial color="#ffffff" transparent opacity={0.06} />
    </line>
  );
}

/* ─── Planet ─── */
function Planet({
  planet,
  onSelect,
}: {
  planet: typeof PLANETS[0];
  onSelect: (p: typeof PLANETS[0]) => void;
}) {
  const ref   = useRef<THREE.Group>(null);
  const mesh  = useRef<THREE.Mesh>(null);
  const halo  = useRef<THREE.Mesh>(null);
  const [hov, setHov] = useState(false);

  useFrame((s) => {
    const t = s.clock.elapsedTime;
    const angle = planet.startAngle + t * planet.orbitSpeed;
    if (ref.current) {
      ref.current.position.x = Math.cos(angle) * planet.orbitRadius;
      ref.current.position.z = Math.sin(angle) * planet.orbitRadius;
      ref.current.position.y = Math.sin(t * 0.3 + planet.startAngle) * 0.5;
    }
    if (mesh.current)  mesh.current.rotation.y  = t * 0.5;
    if (halo.current) {
      const scale = 1 + Math.sin(t * 2 + planet.startAngle) * 0.06;
      halo.current.scale.setScalar(hov ? scale * 1.15 : scale);
      (halo.current.material as THREE.MeshBasicMaterial).opacity =
        hov ? 0.5 : 0.25 + Math.sin(t * 2 + planet.startAngle) * 0.08;
    }
  });

  const col = new THREE.Color(planet.color);

  return (
    <group ref={ref}>
      {/* Halo glow */}
      <mesh ref={halo}>
        <sphereGeometry args={[planet.size * 1.5, 16, 16]} />
        <meshBasicMaterial color={col} transparent opacity={0.25} side={THREE.BackSide} />
      </mesh>

      {/* Planet sphere */}
      <mesh
        ref={mesh}
        onPointerEnter={(e) => { e.stopPropagation(); setHov(true); document.body.style.cursor = "pointer"; }}
        onPointerLeave={() => { setHov(false); document.body.style.cursor = "none"; }}
        onClick={(e) => { e.stopPropagation(); onSelect(planet); }}
        scale={hov ? 1.12 : 1}
      >
        <sphereGeometry args={[planet.size, 32, 32]} />
        <meshStandardMaterial
          color={col}
          emissive={new THREE.Color(planet.emissive)}
          emissiveIntensity={hov ? 1.2 : 0.6}
          metalness={0.3}
          roughness={0.5}
        />
      </mesh>

      {/* Point light on planet */}
      <pointLight color={planet.color} intensity={hov ? 3 : 1.2} distance={8} decay={2} />
    </group>
  );
}

/* ─── Camera Controller ─── */
function CameraRig({ mouse }: { mouse: { x: number; y: number } }) {
  const { camera } = useThree();
  const target = useRef(new THREE.Vector3(0, 0, 0));
  const current = useRef(new THREE.Vector3(0, 12, 28));

  useFrame(() => {
    const tx = mouse.x * 1.5;
    const ty = 12 + mouse.y * -1.5;
    target.current.set(tx, ty, 28);
    current.current.lerp(target.current, 0.03);
    camera.position.copy(current.current);
    camera.lookAt(0, 0, 0);
  });

  return null;
}

/* ─── Main Galaxy Scene ─── */
function Scene({
  mouse,
  onSelect,
}: {
  mouse: { x: number; y: number };
  onSelect: (p: typeof PLANETS[0]) => void;
}) {
  return (
    <>
      <CameraRig mouse={mouse} />
      <ambientLight intensity={0.08} />
      <Stars />
      <GalaxyCore />
      {PLANETS.map(p => <OrbitRing key={p.id + "-ring"} radius={p.orbitRadius} />)}
      {PLANETS.map(p => <Planet key={p.id} planet={p} onSelect={onSelect} />)}
      {/* Central sun */}
      <mesh>
        <sphereGeometry args={[1.2, 32, 32]} />
        <meshBasicMaterial color="#000820" />
      </mesh>
    </>
  );
}

/* ─── Detail Panel ─── */
function DetailPanel({
  planet,
  onClose,
}: {
  planet: typeof PLANETS[0];
  onClose: () => void;
}) {
  const scrollTo = () => {
    document.getElementById(planet.id)?.scrollIntoView({ behavior: "smooth" });
    onClose();
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, y: 20 }}
      animate={{ opacity: 1, scale: 1,   y: 0 }}
      exit={{ opacity: 0, scale: 0.9, y: 20 }}
      transition={{ duration: 0.35, ease: [0.22,1,0.36,1] }}
      onClick={(e) => e.stopPropagation()}
      style={{
        position: "absolute",
        bottom: "clamp(1.5rem,5vh,3rem)",
        left: "50%",
        transform: "translateX(-50%)",
        width: "min(92vw, 520px)",
        background: "rgba(4,4,20,0.95)",
        border: `1px solid ${planet.color}40`,
        borderRadius: "1.5rem",
        overflow: "hidden",
        boxShadow: `0 24px 80px rgba(0,0,0,0.7), 0 0 60px ${planet.color}20`,
        zIndex: 20,
        backdropFilter: "blur(24px)",
      }}
    >
      {/* Top accent */}
      <div style={{ height: 3, background: `linear-gradient(90deg, ${planet.color}, transparent)` }} />

      <div style={{ padding: "1.5rem 1.75rem 1.75rem" }}>
        {/* Header */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1rem" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
            <div style={{
              width: 48, height: 48, borderRadius: "0.875rem",
              background: `${planet.color}15`,
              border: `1px solid ${planet.color}30`,
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: "1.5rem",
            }}>
              {planet.icon}
            </div>
            <div>
              <div style={{ fontSize: "0.62rem", fontWeight: 700, letterSpacing: "0.15em", color: planet.color, marginBottom: "0.2rem" }}>
                PLANET — {String(PLANETS.findIndex(p => p.id === planet.id) + 1).padStart(2,"0")}
              </div>
              <h3 style={{ fontSize: "1.3rem", fontWeight: 900, color: "#F0F2FF", lineHeight: 1.2 }}>
                {planet.label}
              </h3>
            </div>
          </div>
          <button
            onClick={onClose}
            style={{
              width: 32, height: 32, borderRadius: "50%",
              background: "rgba(255,255,255,0.05)",
              border: "1px solid rgba(255,255,255,0.1)",
              color: "#9BA8D0", fontSize: "1rem",
              display: "flex", alignItems: "center", justifyContent: "center",
            }}
          >✕</button>
        </div>

        <p style={{ fontSize: "0.88rem", color: "#9BA8D0", lineHeight: 1.75, marginBottom: "1.25rem" }}>
          {planet.desc}
        </p>

        {/* Details */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.4rem", marginBottom: "1.5rem" }}>
          {planet.details.map((d, i) => (
            <div key={i} style={{
              padding: "0.5rem 0.75rem", borderRadius: "0.5rem",
              background: `${planet.color}08`,
              border: `1px solid ${planet.color}15`,
              fontSize: "0.75rem", color: "#9BA8D0",
              display: "flex", alignItems: "center", gap: "0.4rem",
            }}>
              <div style={{ width: 5, height: 5, borderRadius: "50%", background: planet.color, flexShrink: 0 }} />
              {d}
            </div>
          ))}
        </div>

        {/* CTA */}
        <button
          onClick={scrollTo}
          style={{
            width: "100%", padding: "0.8rem",
            borderRadius: "0.75rem",
            background: `linear-gradient(135deg, ${planet.color}, ${planet.color}99)`,
            color: "#000", fontWeight: 800, fontSize: "0.875rem",
            border: "none",
            display: "flex", alignItems: "center", justifyContent: "center", gap: "0.4rem",
          }}
        >
          Explore {planet.label} ↓
        </button>
      </div>
    </motion.div>
  );
}

/* ─── HUD Labels ─── */
function HUDLabels({ selected }: { selected: typeof PLANETS[0] | null }) {
  return (
    <div style={{
      position: "absolute", top: "50%", left: "50%",
      transform: "translate(-50%, -50%)",
      pointerEvents: "none", zIndex: 5,
      display: "flex", alignItems: "center", justifyContent: "center",
    }}>
      {/* Center label */}
      <div style={{ textAlign: "center" }}>
        <div style={{ fontSize: "0.55rem", letterSpacing: "0.3em", color: "rgba(0,198,255,0.4)", fontWeight: 700, marginBottom: "0.2rem" }}>
          AQIB — DIGITAL UNIVERSE
        </div>
        <div style={{ fontSize: "0.5rem", letterSpacing: "0.2em", color: "rgba(255,255,255,0.15)", fontWeight: 600 }}>
          CLICK A PLANET TO EXPLORE
        </div>
      </div>
    </div>
  );
}

/* ─── Main Export ─── */
export default function GalaxyScene() {
  const [mouse,    setMouse]    = useState({ x: 0, y: 0 });
  const [selected, setSelected] = useState<typeof PLANETS[0] | null>(null);

  const handleMouseMove = (e: React.MouseEvent) => {
    setMouse({
      x:  (e.clientX / window.innerWidth  - 0.5) * 2,
      y: -(e.clientY / window.innerHeight - 0.5) * 2,
    });
  };

  return (
    <div
      style={{ width: "100%", height: "100%", position: "relative" }}
      onMouseMove={handleMouseMove}
      onClick={() => setSelected(null)}
    >
      <Canvas
        gl={{ antialias: true, alpha: false }}
        camera={{ fov: 60, near: 0.1, far: 200, position: [0, 12, 28] }}
        style={{ width: "100%", height: "100%" }}
        dpr={[1, 1.5]}
        onCreated={({ gl, scene }) => {
          gl.setClearColor("#02020A");
          scene.background = new THREE.Color("#02020A");
          scene.fog = new THREE.FogExp2("#02020A", 0.008);
        }}
      >
        <Scene mouse={mouse} onSelect={setSelected} />
      </Canvas>

      <HUDLabels selected={selected} />

      {/* Planet name tooltips around scene */}
      <div style={{
        position: "absolute", inset: 0, pointerEvents: "none",
        display: "flex", alignItems: "flex-start", justifyContent: "center",
        paddingTop: "1.5rem", zIndex: 10,
      }}>
        <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", justifyContent: "center" }}>
          {PLANETS.map(p => (
            <div key={p.id} style={{
              display: "flex", alignItems: "center", gap: "0.4rem",
              padding: "0.3rem 0.75rem", borderRadius: "999px",
              background: "rgba(4,4,20,0.7)", backdropFilter: "blur(8px)",
              border: `1px solid ${p.color}25`,
              fontSize: "0.65rem", fontWeight: 700, color: p.color,
              letterSpacing: "0.06em",
            }}>
              <div style={{ width: 5, height: 5, borderRadius: "50%", background: p.color, boxShadow: `0 0 6px ${p.color}` }} />
              {p.label}
            </div>
          ))}
        </div>
      </div>

      {/* Detail panel */}
      <AnimatePresence>
        {selected && (
          <DetailPanel planet={selected} onClose={() => setSelected(null)} />
        )}
      </AnimatePresence>
    </div>
  );
}
