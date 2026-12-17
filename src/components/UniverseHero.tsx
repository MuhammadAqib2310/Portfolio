"use client";
import { useEffect, useRef, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

/* ── Star + Particle canvas ── */
function StarField({ mouseX, mouseY }: { mouseX: number; mouseY: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: mouseX, y: mouseY });

  useEffect(() => { mouseRef.current = { x: mouseX, y: mouseY }; }, [mouseX, mouseY]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let raf: number;

    type Star = { x: number; y: number; r: number; op: number; speed: number; twinkle: number; color: string };
    type Particle = { x: number; y: number; vx: number; vy: number; life: number; maxLife: number; r: number; color: string };
    let stars: Star[] = [];
    const particles: Particle[] = [];
    const colors = ["#ffffff", "#00C6FF", "#38D9FF", "#9B5FFF", "#00FFF0"];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      stars = Array.from({ length: 350 }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 1.4 + 0.3,
        op: Math.random() * 0.6 + 0.2,
        speed: Math.random() * 0.0006 + 0.0002,
        twinkle: Math.random() * Math.PI * 2,
        color: colors[Math.floor(Math.random() * colors.length)],
      }));
    };
    resize();
    window.addEventListener("resize", resize);

    // Spawn particles occasionally
    let pSpawn = 0;
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      pSpawn++;
      if (pSpawn % 4 === 0 && particles.length < 80) {
        particles.push({
          x: Math.random() * canvas.width,
          y: canvas.height + 5,
          vx: (Math.random() - 0.5) * 0.6,
          vy: -(Math.random() * 0.8 + 0.3),
          life: 0,
          maxLife: 180 + Math.random() * 120,
          r: Math.random() * 1.5 + 0.5,
          color: colors[Math.floor(Math.random() * colors.length)],
        });
      }

      // Draw stars
      stars.forEach(s => {
        s.twinkle += s.speed * 60;
        const opacity = s.op * (0.5 + 0.5 * Math.sin(s.twinkle));
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = s.color;
        ctx.globalAlpha = opacity;
        ctx.fill();
        if (s.r > 1.1) {
          const g = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, s.r * 3);
          g.addColorStop(0, s.color + "50");
          g.addColorStop(1, "transparent");
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.r * 3, 0, Math.PI * 2);
          ctx.fillStyle = g;
          ctx.globalAlpha = opacity * 0.4;
          ctx.fill();
        }
      });

      // Draw particles
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx; p.y += p.vy; p.life++;
        if (p.life > p.maxLife) { particles.splice(i, 1); continue; }
        const alpha = Math.sin((p.life / p.maxLife) * Math.PI) * 0.6;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = alpha;
        ctx.fill();
      }

      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); };
  }, []);

  return (
    <canvas ref={canvasRef} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }} />
  );
}

/* ── Nebula orbs (parallax-aware) ── */
function Nebula({ mx, my }: { mx: number; my: number }) {
  return (
    <div style={{ position: "absolute", inset: 0, pointerEvents: "none", overflow: "hidden" }}>
      <div
        className="anim-aurora"
        style={{
          position: "absolute", width: "min(900px,110vw)", height: "min(900px,110vw)",
          top: "-30%", left: "-25%", borderRadius: "50%",
          background: "radial-gradient(circle, rgba(0,198,255,0.12) 0%, rgba(0,198,255,0.04) 40%, transparent 65%)",
          filter: "blur(80px)",
          transform: `translate(${mx * 18}px, ${my * 12}px)`,
          transition: "transform 0.8s ease-out",
        }}
      />
      <div
        style={{
          position: "absolute", width: "min(700px,90vw)", height: "min(700px,90vw)",
          bottom: "-20%", right: "-20%", borderRadius: "50%",
          background: "radial-gradient(circle, rgba(123,47,255,0.15) 0%, rgba(123,47,255,0.05) 40%, transparent 65%)",
          filter: "blur(80px)",
          animation: "aurora 25s ease-in-out infinite reverse",
          transform: `translate(${mx * -14}px, ${my * -10}px)`,
          transition: "transform 0.8s ease-out",
        }}
      />
      <div
        style={{
          position: "absolute", width: "min(500px,60vw)", height: "min(500px,60vw)",
          top: "35%", left: "45%", borderRadius: "50%",
          background: "radial-gradient(circle, rgba(0,255,240,0.06) 0%, transparent 65%)",
          filter: "blur(60px)",
          animation: "nebula-drift 30s ease-in-out infinite",
        }}
      />
    </div>
  );
}

/* ── Floating Tech Badges ── */
const TECH_BADGES = [
  { label: "React",   color: "#61DAFB", angle: 0,    orbit: 1.42 },
  { label: "Python",  color: "#3776AB", angle: 72,   orbit: 1.52 },
  { label: "AI",      color: "#00FFF0", angle: 144,  orbit: 1.38 },
  { label: "Next.js", color: "#FFFFFF", angle: 216,  orbit: 1.55 },
  { label: "FastAPI", color: "#009688", angle: 288,  orbit: 1.45 },
];

function TechBadges({ planetSize }: { planetSize: number }) {
  return (
    <>
      {TECH_BADGES.map((badge, i) => {
        const rad = (badge.angle * Math.PI) / 180;
        const r = planetSize * badge.orbit;
        const x = Math.cos(rad) * r;
        const y = Math.sin(rad) * r;
        return (
          <motion.div
            key={badge.label}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.8 + i * 0.12, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            style={{
              position: "absolute",
              left: "50%",
              top: "50%",
              transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`,
              animation: `badge-float ${3.5 + i * 0.4}s ease-in-out infinite`,
              animationDelay: `${i * 0.5}s`,
              zIndex: 5,
              pointerEvents: "none",
            }}
          >
            <div
              style={{
                padding: "0.28rem 0.65rem",
                borderRadius: "999px",
                background: `${badge.color}18`,
                border: `1px solid ${badge.color}60`,
                color: badge.color,
                fontSize: "0.6rem",
                fontWeight: 800,
                letterSpacing: "0.06em",
                whiteSpace: "nowrap",
                boxShadow: `0 0 10px ${badge.color}40, inset 0 0 8px ${badge.color}10`,
                backdropFilter: "blur(8px)",
              }}
            >
              {badge.label}
            </div>
          </motion.div>
        );
      })}
    </>
  );
}

/* ── Central Planet (parallax) ── */
function CentralPlanet({ mx, my }: { mx: number; my: number }) {
  const size = 200; // approx clamp midpoint for badge positioning
  return (
    <div
      style={{
        position: "relative",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        transform: `translate(${mx * 10}px, ${my * 8}px)`,
        transition: "transform 0.6s ease-out",
      }}
    >
      {/* Outer glow */}
      <div style={{
        position: "absolute",
        width: "clamp(280px,40vw,440px)", height: "clamp(280px,40vw,440px)",
        borderRadius: "50%",
        background: "radial-gradient(circle, rgba(0,198,255,0.15) 0%, rgba(123,47,255,0.1) 40%, transparent 70%)",
        filter: "blur(30px)",
        animation: "planet-pulse 4s ease-in-out infinite",
      }} />

      {/* Planet body */}
      <div className="anim-float" style={{
        width: "clamp(160px,22vw,260px)", height: "clamp(160px,22vw,260px)",
        borderRadius: "50%",
        background: "radial-gradient(ellipse at 35% 35%, rgba(0,198,255,0.6) 0%, rgba(123,47,255,0.5) 40%, rgba(2,2,20,0.9) 70%)",
        boxShadow: "0 0 60px rgba(0,198,255,0.4), 0 0 120px rgba(123,47,255,0.2), inset 0 0 60px rgba(0,0,0,0.5)",
        position: "relative", zIndex: 2,
      }}>
        <div style={{ position: "absolute", inset: 0, borderRadius: "50%", background: "radial-gradient(ellipse at 60% 25%, rgba(0,255,240,0.15) 0%, transparent 50%)" }} />
        <div style={{
          position: "absolute", inset: 0, borderRadius: "50%",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontFamily: "var(--font-space-grotesk)",
          fontSize: "clamp(1.8rem,4vw,2.8rem)", fontWeight: 900,
          background: "linear-gradient(135deg, #fff 0%, rgba(0,198,255,0.8) 100%)",
          WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
          letterSpacing: "-0.02em",
        }}>
          MA
        </div>
      </div>

      {/* Orbit ring 1 — faster */}
      <div style={{
        position: "absolute",
        width: "clamp(220px,30vw,360px)", height: "clamp(220px,30vw,360px)",
        borderRadius: "50%",
        border: "1px solid rgba(0,198,255,0.2)",
        animation: "spin-slow 12s linear infinite",
      }}>
        <div style={{ position: "absolute", top: "10%", left: "50%", width: 8, height: 8, borderRadius: "50%", background: "#00C6FF", boxShadow: "0 0 12px #00C6FF", transform: "translateX(-50%)" }} />
      </div>

      {/* Orbit ring 2 — medium */}
      <div style={{
        position: "absolute",
        width: "clamp(280px,38vw,460px)", height: "clamp(140px,19vw,230px)",
        borderRadius: "50%",
        border: "1px solid rgba(123,47,255,0.2)",
        transform: "rotateX(72deg)",
        animation: "ring-rotate 8s linear infinite",
      }} />

      {/* Orbit ring 3 — slow reverse */}
      <div style={{
        position: "absolute",
        width: "clamp(310px,44vw,520px)", height: "clamp(155px,22vw,260px)",
        borderRadius: "50%",
        border: "1px solid rgba(0,255,240,0.1)",
        transform: "rotateX(72deg) rotateY(45deg)",
        animation: "ring-rotate 28s linear infinite reverse",
      }}>
        <div style={{ position: "absolute", top: "5%", right: "12%", width: 6, height: 6, borderRadius: "50%", background: "#7B2FFF", boxShadow: "0 0 10px #7B2FFF" }} />
      </div>

      {/* Tech badges */}
      <TechBadges planetSize={size} />
    </div>
  );
}

/* ── Enter Universe Button with ripple ── */
function EnterButton({ onClick }: { onClick: () => void }) {
  const [ripples, setRipples] = useState<{ id: number; x: number; y: number }[]>([]);
  const nextId = useRef(0);

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const id = nextId.current++;
    setRipples(r => [...r, { id, x: e.clientX - rect.left, y: e.clientY - rect.top }]);
    setTimeout(() => setRipples(r => r.filter(rp => rp.id !== id)), 700);
    onClick();
  };

  return (
    <button
      onClick={handleClick}
      style={{
        position: "relative",
        overflow: "hidden",
        padding: "1rem 2.5rem",
        borderRadius: "0.875rem",
        background: "linear-gradient(135deg, #00C6FF, #00FFF0)",
        color: "#000",
        fontWeight: 900,
        fontSize: "0.95rem",
        border: "none",
        boxShadow: "0 4px 32px rgba(0,198,255,0.4), 0 0 80px rgba(0,255,240,0.1)",
        display: "flex",
        alignItems: "center",
        gap: "0.6rem",
        letterSpacing: "0.02em",
        cursor: "pointer",
        transition: "transform 0.2s, box-shadow 0.2s",
      }}
      onMouseEnter={e => {
        e.currentTarget.style.transform = "scale(1.04)";
        e.currentTarget.style.boxShadow = "0 6px 48px rgba(0,198,255,0.6), 0 0 100px rgba(0,255,240,0.2)";
      }}
      onMouseLeave={e => {
        e.currentTarget.style.transform = "scale(1)";
        e.currentTarget.style.boxShadow = "0 4px 32px rgba(0,198,255,0.4), 0 0 80px rgba(0,255,240,0.1)";
      }}
    >
      {ripples.map(rp => (
        <span
          key={rp.id}
          style={{
            position: "absolute",
            left: rp.x,
            top: rp.y,
            width: 10,
            height: 10,
            borderRadius: "50%",
            background: "rgba(0,0,0,0.25)",
            transform: "translate(-50%,-50%) scale(0)",
            animation: "ripple-expand 0.7s ease-out forwards",
            pointerEvents: "none",
          }}
        />
      ))}
      <span>⬡</span>
      ENTER MY UNIVERSE
    </button>
  );
}

/* ── Main Hero ── */
export default function UniverseHero({ onEnter }: { onEnter: () => void }) {
  const [phase, setPhase] = useState<"intro" | "ready">("intro");
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const t = setTimeout(() => setPhase("ready"), 1200);
    return () => clearTimeout(t);
  }, []);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    setMouse({
      x: (e.clientX / window.innerWidth - 0.5),
      y: (e.clientY / window.innerHeight - 0.5),
    });
  }, []);

  const roles = ["AI Automation Engineer", "Full Stack Developer", "AI Agent Builder", "SaaS Developer"];
  const [roleIdx, setRoleIdx] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [deleting, setDeleting] = useState(false);
  const charRef = useRef(0);

  useEffect(() => {
    if (phase !== "ready") return;
    const word = roles[roleIdx];
    let timer: ReturnType<typeof setTimeout>;
    const tick = () => {
      if (!deleting) {
        charRef.current++;
        setDisplayed(word.slice(0, charRef.current));
        if (charRef.current >= word.length) { timer = setTimeout(() => setDeleting(true), 2200); return; }
      } else {
        charRef.current--;
        setDisplayed(word.slice(0, charRef.current));
        if (charRef.current === 0) { setDeleting(false); setRoleIdx(i => (i + 1) % roles.length); return; }
      }
      timer = setTimeout(tick, deleting ? 42 : 78);
    };
    timer = setTimeout(tick, 500);
    return () => clearTimeout(timer);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, roleIdx, deleting]);

  const ease = [0.22, 1, 0.36, 1] as const;

  return (
    <section
      id="home"
      onMouseMove={handleMouseMove}
      style={{
        position: "relative", minHeight: "100vh",
        display: "flex", alignItems: "center", justifyContent: "center",
        background: "var(--bg-void)", overflow: "hidden",
      }}
    >
      <StarField mouseX={mouse.x} mouseY={mouse.y} />
      <Nebula mx={mouse.x} my={mouse.y} />

      <div className="space-grid" style={{ position: "absolute", inset: 0, opacity: 0.4, pointerEvents: "none" }} />

      {/* Scan line */}
      <div style={{ position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none" }}>
        <div style={{
          position: "absolute", left: 0, right: 0, height: "1px",
          background: "linear-gradient(90deg, transparent 10%, rgba(0,198,255,0.3) 50%, transparent 90%)",
          animation: "scan-line 10s linear infinite",
        }} />
      </div>

      <div className="wrap" style={{ position: "relative", zIndex: 10, paddingTop: "5rem", paddingBottom: "5rem" }}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", gap: "2rem" }}>

          {/* Status badge */}
          <motion.div initial={{ opacity: 0, y: -16 }} animate={phase === "ready" ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, ease }}>
            <div style={{
              display: "inline-flex", alignItems: "center", gap: "0.5rem",
              padding: "0.4rem 1.1rem", borderRadius: "999px",
              background: "rgba(0,255,240,0.05)", border: "1px solid rgba(0,255,240,0.2)",
              fontSize: "0.7rem", fontWeight: 700, letterSpacing: "0.15em", color: "#00FFF0",
            }}>
              <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#00FFF0", boxShadow: "0 0 10px #00FFF0", animation: "pulse-glow 2s ease-in-out infinite", display: "inline-block" }} />
              AVAILABLE FOR PROJECTS
            </div>
          </motion.div>

          {/* Planet */}
          <motion.div initial={{ opacity: 0, scale: 0.7 }} animate={phase === "ready" ? { opacity: 1, scale: 1 } : {}} transition={{ duration: 1.2, ease }}>
            <CentralPlanet mx={mouse.x} my={mouse.y} />
          </motion.div>

          {/* Hello + name */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={phase === "ready" ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7, delay: 0.3, ease }} style={{ marginTop: "-1rem" }}>
            <div style={{ fontSize: "clamp(0.75rem,1.5vw,0.9rem)", fontWeight: 700, letterSpacing: "0.3em", color: "var(--text-secondary)", textTransform: "uppercase", marginBottom: "0.5rem" }}>
              Hello, I&apos;m
            </div>
            <h1 style={{ fontSize: "clamp(2.8rem,7vw,6rem)", lineHeight: 1, fontWeight: 900, letterSpacing: "-0.03em", marginBottom: "0.5rem" }}>
              <span className="g-text-full">Muhammad Aqib</span>
            </h1>
            <div style={{ height: "2.2rem", display: "flex", alignItems: "center", justifyContent: "center", gap: "0.4rem", fontSize: "clamp(1rem,2.5vw,1.3rem)", color: "var(--text-secondary)", fontWeight: 500, marginBottom: "1rem" }}>
              <span className="g-text" style={{ fontWeight: 700, minWidth: "1ch" }}>{displayed}</span>
              <span style={{ color: "#00C6FF", animation: "blink 1s ease-in-out infinite", fontSize: "1.1em" }}>|</span>
            </div>
            <p style={{ fontSize: "clamp(0.9rem,2vw,1.05rem)", color: "var(--text-secondary)", maxWidth: 540, lineHeight: 1.75, margin: "0 auto 2rem" }}>
              Building Intelligent Digital Experiences — AI Agents, SaaS Platforms, Workflow Automation &amp; Modern Web Applications.
            </p>
          </motion.div>

          {/* CTAs */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={phase === "ready" ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7, delay: 0.5, ease }} style={{ display: "flex", flexWrap: "wrap", gap: "1rem", justifyContent: "center" }}>
            <EnterButton onClick={onEnter} />
            <motion.a href="/resume.pdf" download whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }} style={{ padding: "1rem 2rem", borderRadius: "0.875rem", background: "rgba(0,198,255,0.06)", border: "1px solid rgba(0,198,255,0.25)", color: "#00C6FF", fontWeight: 700, fontSize: "0.95rem", textDecoration: "none", display: "flex", alignItems: "center", gap: "0.5rem" }}>
              ↓ Download CV
            </motion.a>
          </motion.div>

          {/* Stats */}
          <motion.div initial={{ opacity: 0, y: 16 }} animate={phase === "ready" ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay: 0.7, ease }} style={{ display: "flex", gap: "2.5rem", flexWrap: "wrap", justifyContent: "center" }}>
            {[{ val: "20+", label: "Projects" }, { val: "3+", label: "Years Exp" }, { val: "6+", label: "Countries" }].map(s => (
              <div key={s.label} style={{ textAlign: "center" }}>
                <div style={{ fontSize: "clamp(1.5rem,3vw,2rem)", fontWeight: 900, background: "linear-gradient(135deg,#00C6FF,#00FFF0)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>{s.val}</div>
                <div style={{ fontSize: "0.65rem", color: "var(--text-muted)", fontWeight: 600, letterSpacing: "0.1em" }}>{s.label}</div>
              </div>
            ))}
          </motion.div>

          {/* Scroll hint */}
          <motion.div initial={{ opacity: 0 }} animate={phase === "ready" ? { opacity: 1 } : {}} transition={{ delay: 1.5 }} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "0.4rem", marginTop: "1rem" }}>
            <span style={{ fontSize: "0.58rem", letterSpacing: "0.22em", color: "var(--text-muted)", fontWeight: 700 }}>EXPLORE UNIVERSE</span>
            <motion.div animate={{ y: [0, 10, 0] }} transition={{ duration: 1.6, repeat: Infinity }} style={{ width: 1, height: 32, background: "linear-gradient(to bottom, #00C6FF, transparent)", borderRadius: 1 }} />
          </motion.div>
        </div>
      </div>

      {/* Corner HUD decorations */}
      {[
        { style: { top: "1.5rem", left: "1.5rem" }, borders: { borderTop: "1px solid rgba(0,198,255,0.4)", borderLeft: "1px solid rgba(0,198,255,0.4)" } },
        { style: { top: "1.5rem", right: "1.5rem" }, borders: { borderTop: "1px solid rgba(0,198,255,0.4)", borderRight: "1px solid rgba(0,198,255,0.4)" } },
        { style: { bottom: "1.5rem", left: "1.5rem" }, borders: { borderBottom: "1px solid rgba(0,198,255,0.4)", borderLeft: "1px solid rgba(0,198,255,0.4)" } },
        { style: { bottom: "1.5rem", right: "1.5rem" }, borders: { borderBottom: "1px solid rgba(0,198,255,0.4)", borderRight: "1px solid rgba(0,198,255,0.4)" } },
      ].map((c, i) => (
        <div key={i} style={{ position: "absolute", width: 32, height: 32, ...c.style, ...c.borders, pointerEvents: "none" }} />
      ))}
    </section>
  );
}
