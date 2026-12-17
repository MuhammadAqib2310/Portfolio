"use client";
import { Suspense, useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";

const GalaxyScene = dynamic(() => import("./GalaxyScene"), {
  ssr: false,
  loading: () => (
    <div style={{
      width: "100%", height: "100%",
      display: "flex", alignItems: "center", justifyContent: "center",
      background: "#02020A", flexDirection: "column", gap: "1rem",
    }}>
      <div style={{
        width: 60, height: 60, borderRadius: "50%",
        background: "linear-gradient(135deg,#00C6FF,#7B2FFF)",
        display: "flex", alignItems: "center", justifyContent: "center",
        fontWeight: 900, fontSize: "0.9rem", color: "#fff",
        animation: "pulse-glow 2s ease-in-out infinite",
      }}>MA</div>
      <div style={{ fontSize: "0.65rem", color: "#3D4870", letterSpacing: "0.2em", fontWeight: 700 }}>
        LOADING 3D UNIVERSE…
      </div>
    </div>
  ),
});

/* Mobile fallback — no WebGL needed */
function MobilePlanets() {
  const planets = [
    { label: "About Me",  icon: "👨‍💻", color: "#00C6FF", id: "about" },
    { label: "Projects",  icon: "🚀",   color: "#7B2FFF", id: "projects" },
    { label: "Skills",    icon: "⚡",   color: "#00FFF0", id: "skills" },
    { label: "Journey",   icon: "🎓",   color: "#FF6B9D", id: "journey" },
    { label: "Contact",   icon: "📡",   color: "#FFB347", id: "contact" },
  ];

  return (
    <div style={{
      width: "100%", height: "100%",
      background: "#02020A",
      display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center",
      padding: "2rem", gap: "2rem",
      position: "relative",
    }}>
      {/* Stars background */}
      <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
        {Array.from({ length: 60 }).map((_, i) => (
          <div key={i} style={{
            position: "absolute",
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            width: Math.random() * 2 + 1,
            height: Math.random() * 2 + 1,
            borderRadius: "50%",
            background: ["#fff","#00C6FF","#7B2FFF"][Math.floor(Math.random()*3)],
            opacity: Math.random() * 0.6 + 0.2,
            animation: `pulse-glow ${2 + Math.random() * 3}s ease-in-out infinite`,
          }} />
        ))}
      </div>

      <div style={{ position: "relative", zIndex: 2, textAlign: "center" }}>
        <div style={{ fontSize: "0.6rem", letterSpacing: "0.3em", color: "rgba(0,198,255,0.5)", fontWeight: 700, marginBottom: "0.5rem" }}>
          AQIB — DIGITAL UNIVERSE
        </div>
        <h2 style={{ fontSize: "1.5rem", fontWeight: 900, marginBottom: "0.5rem" }}>
          <span className="g-text-full">Explore My Universe</span>
        </h2>
        <p style={{ fontSize: "0.78rem", color: "var(--text-muted)", marginBottom: "1.5rem" }}>
          Tap a planet to navigate
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.75rem", maxWidth: 320 }}>
          {planets.map(p => (
            <motion.button
              key={p.id}
              onClick={() => document.getElementById(p.id)?.scrollIntoView({ behavior: "smooth" })}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              style={{
                padding: "1rem 0.75rem",
                borderRadius: "1rem",
                background: `${p.color}10`,
                border: `1px solid ${p.color}30`,
                color: p.color,
                fontWeight: 700, fontSize: "0.82rem",
                display: "flex", flexDirection: "column",
                alignItems: "center", gap: "0.4rem",
                cursor: "pointer",
              }}
            >
              <span style={{ fontSize: "1.5rem" }}>{p.icon}</span>
              {p.label}
            </motion.button>
          ))}
          <motion.button
            onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
            whileTap={{ scale: 0.95 }}
            style={{
              padding: "1rem",
              borderRadius: "1rem",
              background: "linear-gradient(135deg,#00C6FF,#7B2FFF)",
              color: "#000", fontWeight: 800, fontSize: "0.82rem",
              cursor: "pointer", border: "none",
              gridColumn: "span 2",
            }}
          >
            🌟 Hire Me
          </motion.button>
        </div>
      </div>
    </div>
  );
}

export default function GalaxySection() {
  const [isMobile, setIsMobile] = useState(false);
  const [mounted,  setMounted]  = useState(false);

  useEffect(() => {
    setMounted(true);
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  if (!mounted) return (
    <section id="galaxy" style={{ width: "100%", height: "100vh", background: "#02020A" }} />
  );

  return (
    <section id="galaxy" style={{
      width: "100%",
      height: isMobile ? "auto" : "100vh",
      minHeight: isMobile ? "80vh" : "100vh",
      position: "relative",
      background: "#02020A",
      overflow: "hidden",
    }}>
      <div style={{ position: "absolute", inset: 0 }}>
        {isMobile ? (
          <MobilePlanets />
        ) : (
          <Suspense fallback={null}>
            <GalaxyScene />
          </Suspense>
        )}
      </div>

      {/* Scroll hint — desktop only */}
      {!isMobile && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          style={{
            position: "absolute", bottom: "2rem", left: "50%",
            transform: "translateX(-50%)",
            display: "flex", flexDirection: "column", alignItems: "center", gap: "0.5rem",
            zIndex: 30, pointerEvents: "none",
          }}
        >
          <span style={{ fontSize: "0.55rem", letterSpacing: "0.22em", color: "rgba(0,198,255,0.4)", fontWeight: 700 }}>
            SCROLL FOR FULL DETAILS
          </span>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.6, repeat: Infinity }}
            style={{ width: 1, height: 28, background: "linear-gradient(to bottom,#00C6FF,transparent)" }}
          />
        </motion.div>
      )}
    </section>
  );
}
