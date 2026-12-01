"use client";
import { useRef, useState, useEffect, useCallback, Suspense } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { motion, AnimatePresence } from "framer-motion";
import * as THREE from "three";
import CommandCenter from "./CommandCenter";
import Character from "./Character";
import ProjectScreen from "./ProjectScreen";
import PortalScene from "./PortalScene";
import OnboardingOverlay from "./OnboardingOverlay";

/* ── Project data ── */
const PROJECTS = [
  { title: "QanoonBridge",          category: "Legal SaaS",   tech: ["Next.js","TypeScript","PostgreSQL"], color: "orange", demo: "https://github.com/Jawadahmad9938/QanoonBridge",        github: "https://github.com/Jawadahmad9938/QanoonBridge",        desc: "Multi-tenant AI-assisted Legal-Tech SaaS connecting citizens with verified lawyers across Pakistan." },
  { title: "Weather Web App",        category: "AI Platform",  tech: ["Next.js","OpenAI","FastAPI"],        color: "blue",   demo: "https://weather-web-ruby-psi.vercel.app/",               github: "https://github.com/MuhammadAqib2310",                   desc: "Real-time AI-powered weather forecasting with natural language queries and predictive analytics." },
  { title: "Nexora AI",              category: "AI Agent",     tech: ["LangChain","OpenAI","React"],        color: "orange", demo: "https://nexora-ai-ten-mu.vercel.app/",                   github: "https://github.com/MuhammadAqib2310",                   desc: "Autonomous AI agent platform for business process automation with multi-model LLM orchestration." },
  { title: "BrainGrid",              category: "SaaS",         tech: ["React","TypeScript","MongoDB"],      color: "blue",   demo: "https://braingrid.vercel.app/dashboard",                 github: "https://github.com/MuhammadAqib2310",                   desc: "Multi-tenant enterprise analytics dashboard with real-time data visualization and AI insights." },
  { title: "Plant Disease AI",       category: "AI Vision",    tech: ["FastAPI","OpenCV","React 19"],       color: "orange", demo: "https://github.com/MuhammadAqib2310",                   github: "https://github.com/MuhammadAqib2310",                   desc: "Cross-platform plant disease detection using computer vision and CIELAB color-space analysis." },
  { title: "AI Lead Gen SaaS",       category: "B2B SaaS",     tech: ["Next.js","FastAPI","Stripe"],        color: "blue",   demo: "https://github.com/MuhammadAqib2310",                   github: "https://github.com/MuhammadAqib2310",                   desc: "Full-stack AI-powered B2B lead generation with OpenAI-driven scoring and subscription billing." },
];

/* Screen positions around the circle */
const SCREEN_POSITIONS: Array<{
  position: [number, number, number];
  rotation: [number, number, number];
}> = [
  { position: [ 0,    0.6, -6.5 ], rotation: [ 0,  0,              0 ] },
  { position: [ 5.6,  0.6, -3.3 ], rotation: [ 0, -Math.PI / 3,   0 ] },
  { position: [ 5.6,  0.6,  3.3 ], rotation: [ 0, -Math.PI * 2/3, 0 ] },
  { position: [ 0,    0.6,  6.5 ], rotation: [ 0,  Math.PI,       0 ] },
  { position: [-5.6,  0.6,  3.3 ], rotation: [ 0,  Math.PI * 2/3, 0 ] },
  { position: [-5.6,  0.6, -3.3 ], rotation: [ 0,  Math.PI / 3,   0 ] },
];

/* ── Camera controller ── */
function CameraController({
  scene,
  targetProject,
  mousePos,
}: {
  scene: "command" | "portal";
  targetProject: number | null;
  mousePos: { x: number; y: number };
}) {
  const { camera } = useThree();
  const targetPos  = useRef(new THREE.Vector3(0, 2, 11));
  const currentPos = useRef(new THREE.Vector3(0, 2, 11));
  const targetLook = useRef(new THREE.Vector3(0, 0, 0));
  const currentLook = useRef(new THREE.Vector3(0, 0, 0));

  useEffect(() => {
    if (scene === "portal") {
      targetPos.current.set(0, 0, 9);
      targetLook.current.set(0, 0, 0);
    } else if (targetProject !== null) {
      const sp = SCREEN_POSITIONS[targetProject];
      const dir = new THREE.Vector3(...sp.position).normalize();
      targetPos.current.set(dir.x * 4.5, sp.position[1] + 0.2, dir.z * 4.5);
      targetLook.current.set(...sp.position);
    } else {
      targetPos.current.set(mousePos.x * 0.6, 1.5 + mousePos.y * 0.4, 10);
      targetLook.current.set(mousePos.x * 0.3, mousePos.y * 0.2, 0);
    }
  }, [scene, targetProject, mousePos]);

  useFrame(() => {
    currentPos.current.lerp(targetPos.current, 0.04);
    currentLook.current.lerp(targetLook.current, 0.04);
    camera.position.copy(currentPos.current);
    camera.lookAt(currentLook.current);
  });

  return null;
}

/* ── Ambient particles ── */
function AmbientParticles() {
  const ref  = useRef<THREE.Points>(null);
  const geo  = useRef<THREE.BufferGeometry>(null);

  const { positions } = (() => {
    const count = 600;
    const pos   = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3]     = (Math.random() - 0.5) * 20;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 10;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 20;
    }
    return { positions: pos };
  })();

  useFrame((state) => {
    if (!geo.current) return;
    const t   = state.clock.elapsedTime * 0.08;
    const pos = geo.current.attributes.position.array as Float32Array;
    for (let i = 0; i < pos.length / 3; i++) {
      pos[i * 3 + 1] += 0.004;
      if (pos[i * 3 + 1] > 5) pos[i * 3 + 1] = -5;
    }
    geo.current.attributes.position.needsUpdate = true;
    if (ref.current) ref.current.rotation.y = t;
  });

  return (
    <points ref={ref}>
      <bufferGeometry ref={geo}>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} count={positions.length / 3} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.028} color="#FF6B00" transparent opacity={0.35} sizeAttenuation />
    </points>
  );
}

/* ── Simple Stars ── */
function SimpleStars() {
  const ref = useRef<THREE.Points>(null);
  const positions = new Float32Array(2000 * 3);
  for (let i = 0; i < 2000; i++) {
    positions[i * 3]     = (Math.random() - 0.5) * 80;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 80;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 80;
  }
  useFrame((s) => { if (ref.current) ref.current.rotation.y = s.clock.elapsedTime * 0.01; });
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.06} color="#ffffff" transparent opacity={0.6} sizeAttenuation />
    </points>
  );
}

/* ── Scene switcher ── */
function SceneContent({
  scene,
  onScreenClick,
  mousePos,
  targetProject,
}: {
  scene: "command" | "portal";
  onScreenClick: (idx: number) => void;
  mousePos: { x: number; y: number };
  targetProject: number | null;
}) {
  return (
    <>
      <CameraController scene={scene} targetProject={targetProject} mousePos={mousePos} />

      {/* Always-on base lighting */}
      <ambientLight intensity={0.4} color="#FF6B00" />
      <ambientLight intensity={0.2} color="#00D4FF" />
      <directionalLight position={[5, 10, 5]} intensity={0.5} color="#ffffff" />

      {scene === "command" && (
        <>
          <CommandCenter />
          <Character />
          {PROJECTS.map((p, i) => (
            <ProjectScreen
              key={i}
              {...SCREEN_POSITIONS[i]}
              title={p.title}
              category={p.category}
              tech={p.tech}
              color={p.color}
              index={i}
              onClick={() => onScreenClick(i)}
            />
          ))}
          <pointLight position={[0, 4, 0]}   color="#FF6B00" intensity={3}   distance={15} decay={2} />
          <pointLight position={[0, -1, 0]}  color="#FF8C00" intensity={1.5} distance={10} decay={2} />
          <pointLight position={[-8, 2, 0]}  color="#00D4FF" intensity={1.5} distance={12} decay={2} />
          <pointLight position={[8, 2, 0]}   color="#00D4FF" intensity={1.5} distance={12} decay={2} />
          <pointLight position={[0, 2, -8]}  color="#FF6B00" intensity={1.2} distance={10} decay={2} />
          <pointLight position={[0, 2,  8]}  color="#FF8C00" intensity={1.0} distance={10} decay={2} />
          <spotLight
            position={[0, 8, 0]}
            angle={0.6}
            penumbra={0.8}
            intensity={3}
            color="#FF8C00"
          />
        </>
      )}

      {scene === "portal" && (
        <>
          <PortalScene />
        </>
      )}

      <AmbientParticles />
      <SimpleStars />
    </>
  );
}

/* ── Project detail overlay ── */
function ProjectDetail({
  project,
  onClose,
}: {
  project: (typeof PROJECTS)[0] & { index: number };
  onClose: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-50 flex items-center justify-center"
      style={{ background: "rgba(0,0,0,0.85)", backdropFilter: "blur(16px)" }}
      onClick={onClose}
    >
      <motion.div
        onClick={e => e.stopPropagation()}
        initial={{ y: 40 }}
        animate={{ y: 0 }}
        exit={{ y: 40 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        style={{
          width: "min(90vw, 580px)",
          background: "rgba(10,10,20,0.95)",
          border: `1px solid ${project.color === "orange" ? "rgba(255,107,0,0.4)" : "rgba(0,212,255,0.4)"}`,
          borderRadius: "1.5rem",
          overflow: "hidden",
          boxShadow: `0 32px 80px ${project.color === "orange" ? "rgba(255,107,0,0.2)" : "rgba(0,212,255,0.2)"}`,
          position: "relative",
        }}
      >
        {/* Top accent */}
        <div style={{
          height: "3px",
          background: project.color === "orange"
            ? "linear-gradient(90deg,#FF6B00,#FF8C00,transparent)"
            : "linear-gradient(90deg,#00D4FF,#0EA5E9,transparent)",
        }} />

        <div style={{ padding: "2rem" }}>
          {/* Header */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "1.25rem" }}>
            <div>
              <span style={{
                fontSize: "0.65rem", fontWeight: 700, letterSpacing: "0.15em",
                padding: "0.2rem 0.6rem", borderRadius: "999px",
                background: project.color === "orange" ? "rgba(255,107,0,0.12)" : "rgba(0,212,255,0.1)",
                color: project.color === "orange" ? "#FF8C00" : "#00D4FF",
                border: `1px solid ${project.color === "orange" ? "rgba(255,107,0,0.25)" : "rgba(0,212,255,0.25)"}`,
              }}>
                {project.category.toUpperCase()}
              </span>
              <h2 style={{ fontSize: "1.5rem", fontWeight: 900, color: "#F0F0F5", marginTop: "0.5rem", lineHeight: 1.2 }}>
                {project.title}
              </h2>
            </div>
            <button
              onClick={onClose}
              style={{
                width: 36, height: 36, borderRadius: "50%",
                background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(255,255,255,0.1)",
                color: "#A0A0B8", fontSize: "1.1rem", cursor: "none",
                display: "flex", alignItems: "center", justifyContent: "center",
              }}
            >
              ✕
            </button>
          </div>

          {/* Description */}
          <p style={{ fontSize: "0.9rem", color: "#A0A0B8", lineHeight: 1.75, marginBottom: "1.5rem" }}>
            {project.desc}
          </p>

          {/* Tech stack */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem", marginBottom: "1.75rem" }}>
            {project.tech.map(t => (
              <span key={t} style={{
                fontSize: "0.72rem", fontWeight: 700,
                padding: "0.3rem 0.7rem", borderRadius: "0.5rem",
                background: project.color === "orange" ? "rgba(255,107,0,0.1)" : "rgba(0,212,255,0.08)",
                border: `1px solid ${project.color === "orange" ? "rgba(255,107,0,0.25)" : "rgba(0,212,255,0.2)"}`,
                color: project.color === "orange" ? "#FF8C00" : "#00D4FF",
              }}>
                {t}
              </span>
            ))}
          </div>

          {/* CTAs */}
          <div style={{ display: "flex", gap: "0.75rem" }}>
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                flex: 1, textAlign: "center", textDecoration: "none",
                padding: "0.75rem", borderRadius: "0.75rem",
                background: project.color === "orange"
                  ? "linear-gradient(135deg,#FF6B00,#FF8C00)"
                  : "linear-gradient(135deg,#00D4FF,#0EA5E9)",
                color: "#000", fontWeight: 800, fontSize: "0.85rem",
                display: "flex", alignItems: "center", justifyContent: "center", gap: "0.4rem",
              }}
            >
              Live Demo ↗
            </a>
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                padding: "0.75rem 1.25rem", borderRadius: "0.75rem",
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.1)",
                color: "#A0A0B8", fontWeight: 700, fontSize: "0.85rem",
                textDecoration: "none", display: "flex", alignItems: "center", gap: "0.4rem",
              }}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/>
              </svg>
              GitHub
            </a>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ── HUD Overlay ── */
function HUDOverlay({
  scene,
  onSceneChange,
  onScrollHint,
}: {
  scene: "command" | "portal";
  onSceneChange: (s: "command" | "portal") => void;
  onScrollHint: boolean;
}) {
  return (
    <>
      {/* Top bar */}
      <div style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 30,
        padding: "1rem 1.5rem",
        display: "flex", justifyContent: "space-between", alignItems: "center",
        background: "linear-gradient(to bottom, rgba(5,5,8,0.8), transparent)",
        pointerEvents: "none",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
          <div style={{
            width: 36, height: 36, borderRadius: "0.5rem",
            background: "linear-gradient(135deg,#FF6B00,#FF8C00)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontWeight: 900, fontSize: "0.8rem", color: "#000",
          }}>
            MA
          </div>
          <div>
            <div style={{ fontSize: "0.9rem", fontWeight: 800, color: "#F0F0F5", lineHeight: 1.2 }}>
              Muhammad Aqib
            </div>
            <div style={{ fontSize: "0.6rem", color: "#FF6B00", fontWeight: 700, letterSpacing: "0.1em" }}>
              AI ENGINEER · FULL STACK · COMMAND CENTER
            </div>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
          <div style={{
            width: 8, height: 8, borderRadius: "50%",
            background: "#00FF78",
            boxShadow: "0 0 8px #00FF78",
            animation: "pulse-glow 2s ease-in-out infinite",
          }} />
          <span style={{ fontSize: "0.65rem", fontWeight: 700, color: "#00FF78", letterSpacing: "0.1em" }}>
            SYSTEM ONLINE
          </span>
        </div>
      </div>

      {/* Scene switcher buttons */}
      <div style={{
        position: "fixed", bottom: "5rem", right: "1.5rem", zIndex: 30,
        display: "flex", flexDirection: "column", gap: "0.5rem",
        pointerEvents: "auto",
      }}>
        {(["command", "portal"] as const).map(s => (
          <button
            key={s}
            onClick={() => onSceneChange(s)}
            style={{
              padding: "0.5rem 1rem", borderRadius: "0.5rem",
              background: scene === s ? "rgba(255,107,0,0.2)" : "rgba(5,5,8,0.7)",
              border: `1px solid ${scene === s ? "rgba(255,107,0,0.5)" : "rgba(255,255,255,0.1)"}`,
              color: scene === s ? "#FF6B00" : "#505068",
              fontSize: "0.65rem", fontWeight: 700, letterSpacing: "0.1em",
              cursor: "none",
              textTransform: "uppercase",
              backdropFilter: "blur(8px)",
              transition: "all 0.3s",
            }}
          >
            {s === "command" ? "⬡ Command" : "◎ Portal"}
          </button>
        ))}
      </div>

      {/* Scroll hint */}
      <AnimatePresence>
        {onScrollHint && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            style={{
              position: "fixed", bottom: "2rem", left: "50%",
              transform: "translateX(-50%)",
              zIndex: 30, textAlign: "center", pointerEvents: "none",
            }}
          >
            <div style={{
              padding: "0.4rem 1.2rem", borderRadius: "999px",
              background: "rgba(5,5,8,0.8)",
              border: "1px solid rgba(255,107,0,0.3)",
              backdropFilter: "blur(8px)",
              fontSize: "0.65rem", color: "#FF6B00",
              fontWeight: 700, letterSpacing: "0.15em",
              marginBottom: "0.5rem",
            }}>
              ↓ SCROLL TO ENTER PORTAL
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Corner decorations */}
      {[
        { corner: "0 auto auto 0",    deg: 0 },
        { corner: "0 0 auto auto",    deg: 90 },
        { corner: "auto auto 0 0",    deg: 270 },
        { corner: "auto 0 0 auto",    deg: 180 },
      ].map(({ corner, deg }, i) => (
        <div
          key={i}
          style={{
            position: "fixed", inset: corner,
            width: 40, height: 40, margin: "0.75rem",
            borderTop: i < 2 ? "1px solid rgba(255,107,0,0.4)" : "none",
            borderBottom: i >= 2 ? "1px solid rgba(255,107,0,0.4)" : "none",
            borderLeft: i % 2 === 0 ? "1px solid rgba(255,107,0,0.4)" : "none",
            borderRight: i % 2 !== 0 ? "1px solid rgba(255,107,0,0.4)" : "none",
            pointerEvents: "none", zIndex: 20,
            transform: `rotate(${deg}deg)`,
          }}
        />
      ))}
    </>
  );
}

/* ── Main export ── */
export default function CinematicWorld() {
  const [scene,         setScene]         = useState<"command" | "portal">("command");
  const [mousePos,      setMousePos]      = useState({ x: 0, y: 0 });
  const [activeProject, setActiveProject] = useState<number | null>(null);
  const [focusedScreen, setFocusedScreen] = useState<number | null>(null);
  const [showHint,      setShowHint]      = useState(true);
  const [onboarding,    setOnboarding]    = useState(true);

  /* Mouse tracking */
  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    setMousePos({
      x: (e.clientX / window.innerWidth  - 0.5) * 2,
      y: -(e.clientY / window.innerHeight - 0.5) * 2,
    });
  }, []);

  /* Scroll = scene switch */
  useEffect(() => {
    let accY = 0;
    const onWheel = (e: WheelEvent) => {
      accY += e.deltaY;
      if (accY > 300) {
        setScene("portal");
        setShowHint(false);
        accY = 0;
      } else if (accY < -300) {
        setScene("command");
        accY = 0;
      }
    };
    window.addEventListener("wheel", onWheel, { passive: true });
    return () => window.removeEventListener("wheel", onWheel);
  }, []);

  /* Hide hint after 4s */
  useEffect(() => {
    const t = setTimeout(() => setShowHint(false), 4000);
    return () => clearTimeout(t);
  }, []);

  const handleScreenClick = (idx: number) => {
    setFocusedScreen(idx);
    setTimeout(() => setActiveProject(idx), 600);
  };

  const handleCloseProject = () => {
    setActiveProject(null);
    setFocusedScreen(null);
  };

  return (
    <div
      style={{ width: "100vw", height: "100vh", position: "fixed", inset: 0, background: "#050508", overflow: "hidden" }}
      onMouseMove={handleMouseMove}
    >
      <Canvas
        gl={{ antialias: true, alpha: false, powerPreference: "high-performance" }}
        camera={{ fov: 65, near: 0.1, far: 100, position: [0, 2, 11] }}
        style={{ width: "100%", height: "100%" }}
        dpr={[1, 1.5]}
        onCreated={({ gl, scene }) => {
          gl.setClearColor("#050508");
          scene.background = new THREE.Color("#050508");
          scene.fog = new THREE.FogExp2("#050508", 0.018);
        }}
      >
        <Suspense fallback={null}>
          <SceneContent
            scene={scene}
            onScreenClick={handleScreenClick}
            mousePos={mousePos}
            targetProject={focusedScreen}
          />
        </Suspense>
      </Canvas>

      {/* HUD */}
      <HUDOverlay
        scene={scene}
        onSceneChange={(s) => { setScene(s); setShowHint(false); }}
        onScrollHint={showHint}
      />

      {/* Project detail modal */}
      <AnimatePresence>
        {activeProject !== null && (
          <ProjectDetail
            project={{ ...PROJECTS[activeProject], index: activeProject }}
            onClose={handleCloseProject}
          />
        )}
      </AnimatePresence>

      {/* Onboarding */}
      <AnimatePresence>
        {onboarding && (
          <OnboardingOverlay onDone={() => setOnboarding(false)} />
        )}
      </AnimatePresence>

      {/* Persistent control hints bottom-left */}
      {!onboarding && !activeProject && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          style={{
            position: "fixed", bottom: "1.5rem", left: "1.5rem",
            zIndex: 30, display: "flex", flexDirection: "column", gap: "0.4rem",
            pointerEvents: "none",
          }}
        >
          {[
            { icon: "🖱️", label: "Move mouse — pan camera" },
            { icon: "📺", label: "Click screens — view projects" },
            { icon: "⬇️", label: "Scroll — switch scenes" },
          ].map((h, i) => (
            <div key={i} style={{
              display: "flex", alignItems: "center", gap: "0.5rem",
              padding: "0.3rem 0.75rem", borderRadius: "999px",
              background: "rgba(5,5,8,0.7)",
              border: "1px solid rgba(255,255,255,0.06)",
              backdropFilter: "blur(8px)",
              fontSize: "0.65rem", color: "#505068", fontWeight: 600,
              letterSpacing: "0.05em",
            }}>
              <span>{h.icon}</span>
              <span>{h.label}</span>
            </div>
          ))}
        </motion.div>
      )}
    </div>
  );
}
