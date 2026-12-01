"use client";
import { motion, useInView, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import { projects } from "@/lib/utils";

const cats = ["All", "AI", "SaaS", "AI Agent"];

/* Cinematic accent palette — orange/blue theme */
const projectAccents = [
  { from: "#FF6B00", to: "#FF8C00", border: "rgba(255,107,0,0.25)", bg: "rgba(255,107,0,0.06)", tag: "rgba(255,107,0,0.12)", tagText: "#FF8C00" },
  { from: "#00D4FF", to: "#0EA5E9", border: "rgba(0,212,255,0.2)",  bg: "rgba(0,212,255,0.04)",  tag: "rgba(0,212,255,0.1)",  tagText: "#00D4FF" },
  { from: "#FF8C00", to: "#FFB347", border: "rgba(255,140,0,0.25)", bg: "rgba(255,140,0,0.06)", tag: "rgba(255,140,0,0.12)", tagText: "#FFB347" },
  { from: "#00D4FF", to: "#00B4FF", border: "rgba(0,212,255,0.2)",  bg: "rgba(0,212,255,0.04)",  tag: "rgba(0,212,255,0.1)",  tagText: "#00D4FF" },
  { from: "#FF6B00", to: "#FF4500", border: "rgba(255,107,0,0.25)", bg: "rgba(255,69,0,0.06)",   tag: "rgba(255,107,0,0.12)", tagText: "#FF6B00" },
  { from: "#00D4FF", to: "#00BFFF", border: "rgba(0,212,255,0.2)",  bg: "rgba(0,212,255,0.04)",  tag: "rgba(0,212,255,0.1)",  tagText: "#00BFFF" },
  { from: "#FF8C00", to: "#FF6B00", border: "rgba(255,140,0,0.25)", bg: "rgba(255,107,0,0.06)", tag: "rgba(255,140,0,0.12)", tagText: "#FF8C00" },
  { from: "#00D4FF", to: "#0EA5E9", border: "rgba(0,212,255,0.2)",  bg: "rgba(0,212,255,0.04)",  tag: "rgba(0,212,255,0.1)",  tagText: "#00D4FF" },
];

const projectEmojis = ["⛅","📊","🔐","🤖","📈","💼","⚖️","🌱"];

function ProjectCard({ p, i, idx }: { p: typeof projects[0]; i: number; idx: number }) {
  const [hov, setHov] = useState(false);
  const acc = projectAccents[idx % projectAccents.length];

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.93 }}
      transition={{ duration: 0.5, delay: i * 0.08 }}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        borderRadius: "1.5rem",
        overflow: "hidden",
        background: hov ? "rgba(18,18,30,0.95)" : "rgba(15,15,26,0.8)",
        border: hov ? acc.border : "1px solid rgba(255,255,255,0.06)",
        boxShadow: hov
          ? `0 24px 60px rgba(0,0,0,0.6), 0 0 0 1px ${acc.from}20, 0 0 60px ${acc.from}10`
          : "0 4px 24px rgba(0,0,0,0.4)",
        transform: hov ? "translateY(-8px) scale(1.01)" : "translateY(0) scale(1)",
        transition: "all 0.45s cubic-bezier(0.22,1,0.36,1)",
        cursor: "default",
        position: "relative",
        backdropFilter: "blur(16px)",
      }}
    >
      {/* Top glow line */}
      <div style={{
        position: "absolute", top: 0, left: 0, right: 0, height: "2px",
        background: `linear-gradient(90deg, transparent 5%, ${acc.from} 50%, transparent 95%)`,
        opacity: hov ? 1 : 0.4,
        transition: "opacity 0.4s",
        zIndex: 5,
      }} />

      {/* Thumbnail */}
      <div style={{
        position: "relative", overflow: "hidden",
        height: "clamp(160px, 18vw, 200px)",
        background: `linear-gradient(135deg, ${acc.bg} 0%, rgba(5,5,8,0.5) 100%)`,
      }}>
        {/* Grid pattern */}
        <div style={{
          position: "absolute", inset: 0,
          backgroundImage: `linear-gradient(${acc.from}10 1px, transparent 1px), linear-gradient(90deg, ${acc.from}10 1px, transparent 1px)`,
          backgroundSize: "24px 24px",
          opacity: hov ? 1 : 0.5, transition: "opacity 0.4s",
        }} />

        {/* Radial glow */}
        <div style={{
          position: "absolute", inset: 0,
          background: `radial-gradient(ellipse at 50% 70%, ${acc.from}20, transparent 65%)`,
          opacity: hov ? 1 : 0.4, transition: "opacity 0.4s",
        }} />

        {/* Emoji */}
        <div style={{
          position: "absolute", inset: 0,
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: "clamp(2.8rem, 5vw, 3.8rem)",
          transition: "transform 0.4s cubic-bezier(0.22,1,0.36,1)",
          transform: hov ? "scale(1.15) translateY(-4px)" : "scale(1)",
          filter: hov ? `drop-shadow(0 0 20px ${acc.from}80)` : "none",
        }}>
          {projectEmojis[idx % projectEmojis.length]}
        </div>

        {/* Category pill */}
        <div style={{
          position: "absolute", top: 12, left: 12,
          padding: "0.25rem 0.75rem", borderRadius: "999px",
          background: acc.tag, border: `1px solid ${acc.from}30`,
          color: acc.tagText, fontSize: "0.63rem", fontWeight: 700, letterSpacing: "0.08em",
          backdropFilter: "blur(8px)",
        }}>
          {p.category}
        </div>

        {/* Number */}
        <div style={{
          position: "absolute", top: 12, right: 12,
          width: 30, height: 30, borderRadius: "50%",
          background: "rgba(5,5,8,0.9)", border: `1px solid ${acc.from}30`,
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: "0.6rem", fontWeight: 800, color: acc.tagText,
        }}>
          {String(idx + 1).padStart(2, "0")}
        </div>
      </div>

      {/* Body */}
      <div style={{ padding: "1.375rem 1.5rem 1.5rem" }}>
        <h3 style={{ fontSize: "clamp(1rem, 2vw, 1.08rem)", fontWeight: 800, color: "#F0F0F5", marginBottom: "0.4rem", lineHeight: 1.3 }}>
          {p.title}
        </h3>
        <p style={{
          fontSize: "0.82rem", color: "#A0A0B8", lineHeight: 1.7, marginBottom: "1.1rem",
          display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden",
        }}>
          {p.description}
        </p>

        {/* Metrics */}
        <div style={{
          display: "flex", marginBottom: "1.1rem",
          borderRadius: "0.75rem", overflow: "hidden",
          border: `1px solid ${acc.from}15`,
          background: `linear-gradient(135deg, ${acc.bg}, rgba(5,5,8,0.4))`,
        }}>
          {Object.entries(p.metrics).map(([k, v], mi) => (
            <div key={k} style={{
              flex: 1, padding: "0.6rem 0.75rem", textAlign: "center",
              borderRight: mi < Object.entries(p.metrics).length - 1 ? `1px solid ${acc.from}10` : "none",
            }}>
              <div style={{ fontSize: "0.82rem", fontWeight: 900, color: acc.tagText, lineHeight: 1.2 }}>
                {v as string}
              </div>
              <div style={{
                fontSize: "0.56rem", color: "#505068", textTransform: "capitalize",
                fontWeight: 600, letterSpacing: "0.05em", marginTop: "0.15rem",
              }}>
                {k}
              </div>
            </div>
          ))}
        </div>

        {/* Tech tags */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.3rem", marginBottom: "1.25rem" }}>
          {p.tech.map(t => (
            <span key={t} style={{
              fontSize: "0.62rem", fontWeight: 700,
              padding: "0.2rem 0.55rem", borderRadius: "0.35rem",
              background: acc.tag, border: `1px solid ${acc.from}20`, color: acc.tagText,
            }}>
              {t}
            </span>
          ))}
        </div>

        {/* Buttons */}
        <div style={{ display: "flex", gap: "0.5rem" }}>
          <motion.a
            href={p.demo}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            style={{
              flex: 1, textAlign: "center",
              padding: "0.65rem 1rem", borderRadius: "0.75rem",
              background: `linear-gradient(135deg, ${acc.from}, ${acc.to})`,
              color: acc.from === "#FF6B00" ? "#000" : "#000",
              fontWeight: 700, fontSize: "0.75rem", textDecoration: "none",
              display: "flex", alignItems: "center", justifyContent: "center", gap: "0.3rem",
              boxShadow: hov ? `0 4px 20px ${acc.from}40` : `0 2px 10px ${acc.from}20`,
              transition: "box-shadow 0.3s",
            }}
          >
            Live Demo
            <svg width="10" height="10" viewBox="0 0 12 12" fill="none">
              <path d="M2.5 9.5L9.5 2.5M9.5 2.5H4.5M9.5 2.5V7.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </motion.a>

          <motion.a
            href={p.github}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.03, borderColor: `${acc.from}40`, color: acc.tagText }}
            whileTap={{ scale: 0.97 }}
            style={{
              padding: "0.65rem 1rem", borderRadius: "0.75rem",
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(255,255,255,0.08)",
              color: "#A0A0B8", fontWeight: 700, fontSize: "0.75rem",
              textDecoration: "none", display: "flex", alignItems: "center", gap: "0.3rem",
              transition: "all 0.25s",
            }}
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/>
            </svg>
            Code
          </motion.a>
        </div>
      </div>
    </motion.div>
  );
}

/* ═══ Cinematic 3D Project Showcase (reference video style) ═══ */
function CinematicShowcase() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y1 = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const y2 = useTransform(scrollYProgress, [0, 1], [-40, 40]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  const featured = projects.slice(0, 4);

  return (
    <div ref={ref} style={{ position: "relative", padding: "5rem 0 3rem", overflow: "hidden" }}>
      {/* Section label */}
      <div className="text-center mb-12">
        <div className="inline-flex items-center gap-2 mb-4"
          style={{
            padding: "0.35rem 1.1rem", borderRadius: "999px",
            background: "rgba(0,212,255,0.08)", border: "1px solid rgba(0,212,255,0.2)",
            fontSize: "0.68rem", fontWeight: 700, letterSpacing: "0.18em",
            textTransform: "uppercase", color: "#00D4FF",
          }}>
          <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#00D4FF",
            display: "inline-block", animation: "pulse-glow 2s ease-in-out infinite" }} />
          3D Showcase
        </div>
        <h3 style={{ fontSize: "clamp(1.6rem, 4vw, 2.5rem)", color: "#F0F0F5", lineHeight: 1.2 }}>
          Featured <span className="g-text-blue">Work</span>
        </h3>
      </div>

      {/* Cinematic screen panels — inspired by reference video */}
      <motion.div style={{ opacity }} className="relative">
        {/* Floor perspective grid */}
        <div style={{
          position: "absolute", bottom: 0, left: "50%",
          width: "150%", height: "60%",
          backgroundImage: `
            linear-gradient(rgba(255,107,0,0.08) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,107,0,0.08) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
          transformOrigin: "bottom center",
          transform: "translateX(-50%) perspective(400px) rotateX(60deg)",
          pointerEvents: "none",
        }} />

        {/* Orange ground glow */}
        <div style={{
          position: "absolute", bottom: "-20px", left: "50%", transform: "translateX(-50%)",
          width: "80%", height: "200px",
          background: "radial-gradient(ellipse, rgba(255,107,0,0.12) 0%, transparent 70%)",
          filter: "blur(40px)", pointerEvents: "none",
        }} />

        {/* 4 floating screen panels */}
        <div className="relative mx-auto" style={{ maxWidth: 1100 }}>

          {/* Left screen - elevated */}
          <motion.div
            style={{ y: y1 }}
            className="absolute hidden lg:block"
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            <div style={{
              width: 240, left: 0, top: 20, position: "absolute",
              transform: "perspective(600px) rotateY(18deg) rotateX(5deg)",
              borderRadius: "1.25rem", overflow: "hidden",
              border: "1px solid rgba(255,107,0,0.3)",
              boxShadow: "0 24px 80px rgba(0,0,0,0.6), 0 0 40px rgba(255,107,0,0.12)",
              background: "rgba(15,15,26,0.95)",
            }}>
              {/* Screen header bar */}
              <div style={{ height: 32, background: "rgba(255,107,0,0.1)", borderBottom: "1px solid rgba(255,107,0,0.2)",
                display: "flex", alignItems: "center", gap: 6, padding: "0 12px" }}>
                {["#FF6B00","#FF8C00","rgba(255,255,255,0.2)"].map((c,i) => (
                  <div key={i} style={{ width: 8, height: 8, borderRadius: "50%", background: c }} />
                ))}
                <span style={{ fontSize: "0.6rem", color: "#505068", marginLeft: 8, fontFamily: "monospace" }}>
                  {featured[0]?.title}
                </span>
              </div>
              <div style={{ padding: "1.5rem 1.25rem", textAlign: "center" }}>
                <div style={{ fontSize: "3rem", marginBottom: "0.75rem" }}>{projectEmojis[0]}</div>
                <div style={{ fontSize: "0.78rem", fontWeight: 700, color: "#F0F0F5", marginBottom: "0.3rem" }}>
                  {featured[0]?.title}
                </div>
                <div style={{ fontSize: "0.65rem", color: "#505068", marginBottom: "0.75rem" }}>
                  {featured[0]?.category}
                </div>
                <div style={{
                  fontSize: "0.65rem", padding: "0.3rem 0.75rem", borderRadius: "999px",
                  background: "rgba(255,107,0,0.1)", border: "1px solid rgba(255,107,0,0.25)",
                  color: "#FF8C00", display: "inline-block",
                }}>
                  Live ✓
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right screen */}
          <motion.div
            style={{ y: y2 }}
            className="absolute hidden lg:block"
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div style={{
              width: 240, right: 0, top: 40, position: "absolute",
              transform: "perspective(600px) rotateY(-18deg) rotateX(5deg)",
              borderRadius: "1.25rem", overflow: "hidden",
              border: "1px solid rgba(0,212,255,0.3)",
              boxShadow: "0 24px 80px rgba(0,0,0,0.6), 0 0 40px rgba(0,212,255,0.1)",
              background: "rgba(15,15,26,0.95)",
            }}>
              <div style={{ height: 32, background: "rgba(0,212,255,0.08)", borderBottom: "1px solid rgba(0,212,255,0.15)",
                display: "flex", alignItems: "center", gap: 6, padding: "0 12px" }}>
                {["#00D4FF","rgba(0,212,255,0.4)","rgba(255,255,255,0.1)"].map((c,i) => (
                  <div key={i} style={{ width: 8, height: 8, borderRadius: "50%", background: c }} />
                ))}
                <span style={{ fontSize: "0.6rem", color: "#505068", marginLeft: 8, fontFamily: "monospace" }}>
                  {featured[2]?.title}
                </span>
              </div>
              <div style={{ padding: "1.5rem 1.25rem", textAlign: "center" }}>
                <div style={{ fontSize: "3rem", marginBottom: "0.75rem" }}>{projectEmojis[2]}</div>
                <div style={{ fontSize: "0.78rem", fontWeight: 700, color: "#F0F0F5", marginBottom: "0.3rem" }}>
                  {featured[2]?.title}
                </div>
                <div style={{ fontSize: "0.65rem", color: "#505068", marginBottom: "0.75rem" }}>
                  {featured[2]?.category}
                </div>
                <div style={{
                  fontSize: "0.65rem", padding: "0.3rem 0.75rem", borderRadius: "999px",
                  background: "rgba(0,212,255,0.08)", border: "1px solid rgba(0,212,255,0.2)",
                  color: "#00D4FF", display: "inline-block",
                }}>
                  Live ✓
                </div>
              </div>
            </div>
          </motion.div>

          {/* Center main screen */}
          <div className="mx-auto px-4 lg:px-48">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9 }}
              style={{
                borderRadius: "1.5rem", overflow: "hidden",
                border: "1px solid rgba(255,107,0,0.25)",
                boxShadow: "0 32px 100px rgba(0,0,0,0.7), 0 0 80px rgba(255,107,0,0.12)",
                background: "rgba(15,15,26,0.95)",
              }}
            >
              {/* Screen chrome */}
              <div style={{
                height: 40, background: "rgba(255,107,0,0.08)",
                borderBottom: "1px solid rgba(255,107,0,0.15)",
                display: "flex", alignItems: "center", justifyContent: "space-between",
                padding: "0 1.25rem",
              }}>
                <div style={{ display: "flex", gap: 6 }}>
                  {["#FF6B00","#FF8C00","rgba(255,255,255,0.15)"].map((c,i) => (
                    <div key={i} style={{ width: 10, height: 10, borderRadius: "50%", background: c }} />
                  ))}
                </div>
                <div style={{
                  fontSize: "0.65rem", color: "#505068", fontFamily: "monospace",
                  padding: "0.2rem 0.75rem", borderRadius: "999px",
                  background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)",
                }}>
                  portfolio.aqib.dev/projects
                </div>
                <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                  <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#FF6B00",
                    animation: "pulse-glow 2s infinite" }} />
                  <span style={{ fontSize: "0.6rem", color: "#FF8C00" }}>LIVE</span>
                </div>
              </div>

              {/* Screen content */}
              <div style={{ padding: "2rem", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                {featured.map((proj, pi) => (
                  <div key={proj.id} style={{
                    padding: "1.25rem",
                    borderRadius: "1rem",
                    background: pi % 2 === 0 ? "rgba(255,107,0,0.05)" : "rgba(0,212,255,0.04)",
                    border: `1px solid ${pi % 2 === 0 ? "rgba(255,107,0,0.12)" : "rgba(0,212,255,0.1)"}`,
                    display: "flex", flexDirection: "column", gap: "0.5rem",
                  }}>
                    <div style={{ fontSize: "1.75rem" }}>{projectEmojis[pi]}</div>
                    <div style={{ fontSize: "0.78rem", fontWeight: 800, color: "#F0F0F5" }}>{proj.title}</div>
                    <div style={{ fontSize: "0.65rem", color: "#505068", lineHeight: 1.5 }}>
                      {proj.description.slice(0, 60)}...
                    </div>
                    <div style={{ display: "flex", gap: "0.3rem", flexWrap: "wrap", marginTop: "0.25rem" }}>
                      {proj.tech.slice(0, 2).map(t => (
                        <span key={t} style={{
                          fontSize: "0.55rem", padding: "0.15rem 0.4rem", borderRadius: "0.3rem",
                          background: pi % 2 === 0 ? "rgba(255,107,0,0.1)" : "rgba(0,212,255,0.08)",
                          color: pi % 2 === 0 ? "#FF8C00" : "#00D4FF",
                          fontWeight: 700,
                        }}>{t}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

/* ═══ Main Projects Section ═══ */
export default function Projects() {
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [active, setActive] = useState("All");

  const list = active === "All" ? projects : projects.filter(p => p.category === active);

  return (
    <section
      id="projects"
      ref={ref}
      className="section-pad relative overflow-hidden"
      style={{ background: "linear-gradient(180deg, #050508 0%, #080810 100%)" }}
    >
      {/* BG */}
      <div className="absolute inset-0 cinema-grid opacity-20 pointer-events-none" />
      <div className="absolute pointer-events-none rounded-full"
        style={{ width: 800, height: 600, top: "-15%", left: "50%", transform: "translateX(-50%)",
          background: "radial-gradient(circle, rgba(255,107,0,0.08), transparent 60%)", filter: "blur(120px)" }} />
      <div className="absolute pointer-events-none rounded-full"
        style={{ width: 500, height: 400, bottom: "-10%", right: "5%",
          background: "radial-gradient(ellipse, rgba(0,212,255,0.06), transparent 70%)", filter: "blur(80px)" }} />

      <div className="wrap">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.65 }}
          className="text-center mb-14"
        >
          <div style={{
            display: "inline-flex", alignItems: "center", gap: "0.5rem",
            padding: "0.35rem 1.1rem", borderRadius: "999px", marginBottom: "1rem",
            background: "rgba(255,107,0,0.08)", border: "1px solid rgba(255,107,0,0.25)",
            fontSize: "0.68rem", fontWeight: 700, letterSpacing: "0.18em",
            color: "#FF8C00", textTransform: "uppercase",
          }}>
            <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#FF6B00",
              boxShadow: "0 0 8px #FF6B00", display: "inline-block",
              animation: "pulse-glow 2s ease-in-out infinite" }} />
            Portfolio
          </div>

          <h2 style={{ fontSize: "clamp(2.2rem, 5vw, 3.25rem)", lineHeight: 1.15, marginBottom: "1rem" }}>
            <span style={{ color: "#F0F0F5" }}>Featured </span>
            <span className="g-text">Projects</span>
          </h2>
          <p style={{ fontSize: "0.95rem", color: "#A0A0B8", maxWidth: 480, margin: "0 auto", lineHeight: 1.8 }}>
            Real-world AI and web solutions delivering measurable business impact
          </p>
        </motion.div>

        {/* Cinematic 3D Showcase */}
        <CinematicShowcase />

        {/* Divider */}
        <div style={{ height: "1px", background: "linear-gradient(90deg, transparent, rgba(255,107,0,0.3), transparent)", margin: "2rem 0 3rem" }} />

        {/* Filter tabs */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.15 }}
          style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "0.5rem", marginBottom: "3rem" }}
        >
          {cats.map(c => {
            const isActive = active === c;
            const count = c === "All" ? projects.length : projects.filter(p => p.category === c).length;
            return (
              <motion.button
                key={c}
                onClick={() => setActive(c)}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                style={{
                  padding: "0.55rem 1.25rem", borderRadius: "999px",
                  fontSize: "0.8rem", fontWeight: 700,
                  display: "flex", alignItems: "center", gap: "0.4rem",
                  background: isActive ? "linear-gradient(135deg, #FF6B00, #FF8C00)" : "rgba(15,15,26,0.8)",
                  color: isActive ? "#000" : "#A0A0B8",
                  border: isActive ? "none" : "1px solid rgba(255,255,255,0.08)",
                  boxShadow: isActive ? "0 4px 20px rgba(255,107,0,0.35)" : "none",
                  transition: "all 0.25s cubic-bezier(0.22,1,0.36,1)",
                  cursor: "none",
                }}
              >
                {c}
                <span style={{
                  padding: "0.05rem 0.45rem", borderRadius: "999px",
                  fontSize: "0.62rem", fontWeight: 800,
                  background: isActive ? "rgba(0,0,0,0.2)" : "rgba(255,255,255,0.06)",
                  color: isActive ? "#000" : "#505068",
                }}>
                  {count}
                </span>
              </motion.button>
            );
          })}
        </motion.div>

        {/* Grid */}
        <motion.div layout className="grid sm:grid-cols-2 gap-5 sm:gap-6">
          <AnimatePresence mode="popLayout">
            {list.map((p, i) => {
              const idx = projects.findIndex(x => x.id === p.id);
              return <ProjectCard key={p.id} p={p} i={i} idx={idx} />;
            })}
          </AnimatePresence>
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8 }}
          style={{ textAlign: "center", marginTop: "4rem" }}
        >
          <div style={{ height: "1px", background: "linear-gradient(90deg, transparent, rgba(255,107,0,0.3), transparent)", marginBottom: "2.5rem" }} />
          <p style={{ fontSize: "0.875rem", color: "#A0A0B8", marginBottom: "1.25rem" }}>
            Want to see more work or discuss a custom project?
          </p>
          <motion.button
            whileHover={{ scale: 1.04, boxShadow: "0 8px 48px rgba(255,107,0,0.5)" }}
            whileTap={{ scale: 0.97 }}
            onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
            className="font-black text-black text-sm rounded-2xl inline-flex items-center gap-2"
            style={{
              padding: "0.9rem 2.5rem",
              background: "linear-gradient(135deg, #FF6B00, #FF8C00)",
              boxShadow: "0 4px 28px rgba(255,107,0,0.4)",
              border: "none", cursor: "none",
            }}
          >
            Let&apos;s Work Together
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M3 7h8M8 4l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
