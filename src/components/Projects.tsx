"use client";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef, useState } from "react";
import { projects } from "@/lib/utils";

const cats = ["All", "AI", "SaaS", "AI Agent"];

const accents = [
  { from: "#FF6B00", to: "#FF8C00", border: "rgba(255,107,0,0.3)",  bg: "rgba(255,107,0,0.06)",  tag: "rgba(255,107,0,0.12)",  tagText: "#FF8C00" },
  { from: "#00D4FF", to: "#0EA5E9", border: "rgba(0,212,255,0.25)", bg: "rgba(0,212,255,0.04)",  tag: "rgba(0,212,255,0.1)",   tagText: "#00D4FF" },
  { from: "#FF8C00", to: "#FFB347", border: "rgba(255,140,0,0.3)",  bg: "rgba(255,140,0,0.06)",  tag: "rgba(255,140,0,0.12)",  tagText: "#FFB347" },
  { from: "#00D4FF", to: "#00B4FF", border: "rgba(0,212,255,0.25)", bg: "rgba(0,212,255,0.04)",  tag: "rgba(0,212,255,0.1)",   tagText: "#00D4FF" },
  { from: "#FF6B00", to: "#FF4500", border: "rgba(255,107,0,0.3)",  bg: "rgba(255,69,0,0.06)",   tag: "rgba(255,107,0,0.12)",  tagText: "#FF6B00" },
  { from: "#00D4FF", to: "#00BFFF", border: "rgba(0,212,255,0.25)", bg: "rgba(0,212,255,0.04)",  tag: "rgba(0,212,255,0.1)",   tagText: "#00BFFF" },
];
const emojis = ["⚖️","🌤️","🤖","📊","🌱","🚀"];

/* ── Project Detail Modal ── */
function ProjectModal({
  p, idx, onClose,
}: {
  p: typeof projects[0]; idx: number; onClose: () => void;
}) {
  const acc = accents[idx % accents.length];
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      onClick={onClose}
      style={{
        position: "fixed", inset: 0, zIndex: 9999,
        background: "rgba(0,0,0,0.85)", backdropFilter: "blur(12px)",
        display: "flex", alignItems: "center", justifyContent: "center",
        padding: "1rem",
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 32, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 24, scale: 0.96 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        onClick={e => e.stopPropagation()}
        style={{
          width: "min(96vw, 600px)",
          maxHeight: "90vh",
          overflowY: "auto",
          background: "rgba(10,10,20,0.98)",
          border: `1px solid ${acc.border}`,
          borderRadius: "1.5rem",
          boxShadow: `0 40px 100px rgba(0,0,0,0.7), 0 0 80px ${acc.from}18`,
          position: "relative",
        }}
      >
        {/* Top accent bar */}
        <div style={{ height: 3, background: `linear-gradient(90deg, ${acc.from}, ${acc.to}, transparent)`, borderRadius: "1.5rem 1.5rem 0 0" }} />

        <div style={{ padding: "1.75rem 2rem 2rem" }}>
          {/* Close button */}
          <button
            onClick={onClose}
            style={{
              position: "absolute", top: "1.25rem", right: "1.25rem",
              width: 36, height: 36, borderRadius: "50%",
              background: "rgba(255,255,255,0.05)",
              border: "1px solid rgba(255,255,255,0.1)",
              color: "#A0A0B8", fontSize: "1rem",
              display: "flex", alignItems: "center", justifyContent: "center",
            }}
          >✕</button>

          {/* Header */}
          <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "1.5rem" }}>
            <div style={{
              width: 60, height: 60, borderRadius: "1rem", flexShrink: 0,
              background: acc.bg, border: `1px solid ${acc.border}`,
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: "2rem",
            }}>
              {emojis[idx % emojis.length]}
            </div>
            <div>
              <span style={{
                fontSize: "0.62rem", fontWeight: 700, letterSpacing: "0.12em",
                padding: "0.2rem 0.6rem", borderRadius: "999px",
                background: acc.tag, color: acc.tagText,
                border: `1px solid ${acc.from}25`,
              }}>
                {p.category.toUpperCase()}
              </span>
              <h2 style={{ fontSize: "clamp(1.1rem,3vw,1.4rem)", fontWeight: 900, color: "#F0F0F5", marginTop: "0.4rem", lineHeight: 1.2 }}>
                {p.title}
              </h2>
            </div>
          </div>

          {/* Description */}
          <p style={{ fontSize: "0.9rem", color: "#A0A0B8", lineHeight: 1.8, marginBottom: "1.5rem" }}>
            {p.description}
          </p>

          {/* Features */}
          <div style={{ marginBottom: "1.5rem" }}>
            <div style={{ fontSize: "0.68rem", fontWeight: 700, letterSpacing: "0.15em", color: "#505068", marginBottom: "0.75rem", textTransform: "uppercase" }}>
              Key Features
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.5rem" }}>
              {p.features.map(f => (
                <div key={f} style={{
                  display: "flex", alignItems: "center", gap: "0.5rem",
                  padding: "0.5rem 0.75rem", borderRadius: "0.5rem",
                  background: acc.bg, border: `1px solid ${acc.from}15`,
                }}>
                  <div style={{ width: 5, height: 5, borderRadius: "50%", background: acc.from, flexShrink: 0 }} />
                  <span style={{ fontSize: "0.78rem", color: "#A0A0B8", fontWeight: 500 }}>{f}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Tech Stack */}
          <div style={{ marginBottom: "1.75rem" }}>
            <div style={{ fontSize: "0.68rem", fontWeight: 700, letterSpacing: "0.15em", color: "#505068", marginBottom: "0.75rem", textTransform: "uppercase" }}>
              Tech Stack
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
              {p.tech.map(t => (
                <span key={t} style={{
                  fontSize: "0.75rem", fontWeight: 700,
                  padding: "0.3rem 0.75rem", borderRadius: "0.5rem",
                  background: acc.tag, border: `1px solid ${acc.from}22`,
                  color: acc.tagText,
                }}>
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* CTAs */}
          <div style={{ display: "flex", gap: "0.75rem" }}>
            <a
              href={p.demo}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                flex: 1, padding: "0.875rem", borderRadius: "0.875rem",
                background: `linear-gradient(135deg, ${acc.from}, ${acc.to})`,
                color: "#000", fontWeight: 800, fontSize: "0.875rem",
                textDecoration: "none", textAlign: "center",
                display: "flex", alignItems: "center", justifyContent: "center", gap: "0.4rem",
                boxShadow: `0 4px 24px ${acc.from}35`,
              }}
            >
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M2 12L12 2M12 2H6M12 2V8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              Live Demo
            </a>
            <a
              href={p.github}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                padding: "0.875rem 1.25rem", borderRadius: "0.875rem",
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.1)",
                color: "#A0A0B8", fontWeight: 700, fontSize: "0.875rem",
                textDecoration: "none",
                display: "flex", alignItems: "center", gap: "0.4rem",
              }}
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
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

/* ── Project Card ── */
function ProjectCard({
  p, i, idx, onOpen,
}: {
  p: typeof projects[0]; i: number; idx: number; onOpen: () => void;
}) {
  const [hov, setHov] = useState(false);
  const acc = accents[idx % accents.length];

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.45, delay: i * 0.07 }}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      onClick={onOpen}
      style={{
        borderRadius: "1.5rem", overflow: "hidden",
        background: hov ? "rgba(18,18,30,0.98)" : "rgba(15,15,26,0.8)",
        border: `1px solid ${hov ? acc.border : "rgba(255,255,255,0.06)"}`,
        boxShadow: hov ? `0 24px 60px rgba(0,0,0,0.6), 0 0 60px ${acc.from}12` : "0 4px 24px rgba(0,0,0,0.4)",
        transform: hov ? "translateY(-6px) scale(1.01)" : "translateY(0) scale(1)",
        transition: "all 0.4s cubic-bezier(0.22,1,0.36,1)",
        cursor: "pointer",
        position: "relative",
        backdropFilter: "blur(16px)",
      }}
    >
      {/* Top glow line */}
      <div style={{
        position: "absolute", top: 0, left: 0, right: 0, height: "2px",
        background: `linear-gradient(90deg, transparent 5%, ${acc.from} 50%, transparent 95%)`,
        opacity: hov ? 1 : 0.4, transition: "opacity 0.4s", zIndex: 5,
      }} />

      {/* Thumbnail */}
      <div style={{
        position: "relative", overflow: "hidden",
        height: "clamp(150px, 16vw, 190px)",
        background: `linear-gradient(135deg, ${acc.bg}, rgba(5,5,8,0.5))`,
      }}>
        <div style={{
          position: "absolute", inset: 0,
          backgroundImage: `linear-gradient(${acc.from}10 1px, transparent 1px), linear-gradient(90deg, ${acc.from}10 1px, transparent 1px)`,
          backgroundSize: "24px 24px", opacity: hov ? 1 : 0.5, transition: "opacity 0.4s",
        }} />
        <div style={{
          position: "absolute", inset: 0,
          background: `radial-gradient(ellipse at 50% 70%, ${acc.from}25, transparent 65%)`,
          opacity: hov ? 1 : 0.3, transition: "opacity 0.4s",
        }} />
        {/* Emoji icon */}
        <div style={{
          position: "absolute", inset: 0,
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: "clamp(2.5rem, 4vw, 3.5rem)",
          transform: hov ? "scale(1.12) translateY(-3px)" : "scale(1)",
          filter: hov ? `drop-shadow(0 0 20px ${acc.from}80)` : "none",
          transition: "all 0.4s cubic-bezier(0.22,1,0.36,1)",
        }}>
          {emojis[idx % emojis.length]}
        </div>

        {/* Category */}
        <div style={{
          position: "absolute", top: 12, left: 12,
          padding: "0.22rem 0.65rem", borderRadius: "999px",
          background: acc.tag, border: `1px solid ${acc.from}30`,
          color: acc.tagText, fontSize: "0.6rem", fontWeight: 700, letterSpacing: "0.08em",
          backdropFilter: "blur(8px)",
        }}>
          {p.category}
        </div>

        {/* Click hint on hover */}
        {hov && (
          <div style={{
            position: "absolute", top: 12, right: 12,
            padding: "0.22rem 0.65rem", borderRadius: "999px",
            background: `${acc.from}20`, border: `1px solid ${acc.from}40`,
            color: acc.tagText, fontSize: "0.58rem", fontWeight: 700,
            backdropFilter: "blur(8px)",
          }}>
            Click to expand ↗
          </div>
        )}
      </div>

      {/* Body */}
      <div style={{ padding: "1.25rem 1.5rem 1.5rem" }}>
        <h3 style={{ fontSize: "clamp(0.95rem,2vw,1.05rem)", fontWeight: 800, color: "#F0F0F5", marginBottom: "0.4rem", lineHeight: 1.3 }}>
          {p.title}
        </h3>
        <p style={{
          fontSize: "0.8rem", color: "#A0A0B8", lineHeight: 1.7, marginBottom: "1rem",
          display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden",
        }}>
          {p.description}
        </p>

        {/* Tech tags */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.3rem", marginBottom: "1.1rem" }}>
          {p.tech.slice(0, 4).map(t => (
            <span key={t} style={{
              fontSize: "0.6rem", fontWeight: 700,
              padding: "0.18rem 0.5rem", borderRadius: "0.3rem",
              background: acc.tag, border: `1px solid ${acc.from}20`, color: acc.tagText,
            }}>
              {t}
            </span>
          ))}
        </div>

        {/* Footer row */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          {/* Status */}
          <span style={{
            fontSize: "0.65rem", fontWeight: 700, color: acc.tagText,
            padding: "0.2rem 0.6rem", borderRadius: "999px",
            background: acc.tag, border: `1px solid ${acc.from}20`,
          }}>
            {p.metrics.status}
          </span>

          {/* Quick links */}
          <div style={{ display: "flex", gap: "0.5rem" }} onClick={e => e.stopPropagation()}>
            <a
              href={p.demo}
              target="_blank"
              rel="noopener noreferrer"
              title="Live Demo"
              style={{
                width: 32, height: 32, borderRadius: "0.5rem",
                background: `linear-gradient(135deg, ${acc.from}, ${acc.to})`,
                display: "flex", alignItems: "center", justifyContent: "center",
                color: "#000", textDecoration: "none",
                boxShadow: `0 2px 10px ${acc.from}30`,
              }}
            >
              <svg width="13" height="13" viewBox="0 0 14 14" fill="none">
                <path d="M2 12L12 2M12 2H6M12 2V8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
            <a
              href={p.github}
              target="_blank"
              rel="noopener noreferrer"
              title="GitHub"
              style={{
                width: 32, height: 32, borderRadius: "0.5rem",
                background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(255,255,255,0.1)",
                display: "flex", alignItems: "center", justifyContent: "center",
                color: "#A0A0B8", textDecoration: "none",
              }}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/>
              </svg>
            </a>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

/* ── Main Section ── */
export default function Projects() {
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [active,  setActive]  = useState("All");
  const [openIdx, setOpenIdx] = useState<number | null>(null);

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
        style={{ width: 700, height: 500, top: "-10%", left: "50%", transform: "translateX(-50%)",
          background: "radial-gradient(circle, rgba(255,107,0,0.09), transparent 60%)", filter: "blur(100px)" }} />
      <div className="absolute pointer-events-none rounded-full"
        style={{ width: 400, height: 300, bottom: "-5%", right: "5%",
          background: "radial-gradient(ellipse, rgba(0,212,255,0.07), transparent 65%)", filter: "blur(80px)" }} />

      <div className="wrap">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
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
            <span style={{
              width: 6, height: 6, borderRadius: "50%", background: "#FF6B00",
              display: "inline-block", animation: "pulse-glow 2s ease-in-out infinite",
            }} />
            Portfolio
          </div>
          <h2 style={{ fontSize: "clamp(2.2rem, 5vw, 3.25rem)", lineHeight: 1.15, marginBottom: "1rem" }}>
            <span style={{ color: "#F0F0F5" }}>Featured </span>
            <span className="g-text">Projects</span>
          </h2>
          <p style={{ fontSize: "0.95rem", color: "#A0A0B8", maxWidth: 480, margin: "0 auto", lineHeight: 1.8 }}>
            Click any project card to see full details, features and links.
          </p>
        </motion.div>

        {/* Filter tabs */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
          style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "0.5rem", marginBottom: "2.5rem" }}
        >
          {cats.map(c => {
            const isAct = active === c;
            const count = c === "All" ? projects.length : projects.filter(p => p.category === c).length;
            return (
              <motion.button
                key={c}
                onClick={() => setActive(c)}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                style={{
                  padding: "0.5rem 1.2rem", borderRadius: "999px",
                  fontSize: "0.8rem", fontWeight: 700,
                  display: "flex", alignItems: "center", gap: "0.4rem",
                  background: isAct ? "linear-gradient(135deg,#FF6B00,#FF8C00)" : "rgba(15,15,26,0.8)",
                  color: isAct ? "#000" : "#A0A0B8",
                  border: isAct ? "none" : "1px solid rgba(255,255,255,0.08)",
                  boxShadow: isAct ? "0 4px 20px rgba(255,107,0,0.35)" : "none",
                  transition: "all 0.25s cubic-bezier(0.22,1,0.36,1)",
                }}
              >
                {c}
                <span style={{
                  padding: "0.05rem 0.4rem", borderRadius: "999px",
                  fontSize: "0.6rem", fontWeight: 800,
                  background: isAct ? "rgba(0,0,0,0.2)" : "rgba(255,255,255,0.06)",
                  color: isAct ? "#000" : "#505068",
                }}>
                  {count}
                </span>
              </motion.button>
            );
          })}
        </motion.div>

        {/* Grid */}
        <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          <AnimatePresence mode="popLayout">
            {list.map((p, i) => {
              const idx = projects.findIndex(x => x.id === p.id);
              return (
                <ProjectCard
                  key={p.id}
                  p={p}
                  i={i}
                  idx={idx}
                  onOpen={() => setOpenIdx(idx)}
                />
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.7 }}
          style={{ textAlign: "center", marginTop: "4rem" }}
        >
          <div style={{ height: "1px", background: "linear-gradient(90deg,transparent,rgba(255,107,0,0.3),transparent)", marginBottom: "2rem" }} />
          <p style={{ fontSize: "0.875rem", color: "#A0A0B8", marginBottom: "1.25rem" }}>
            Want to discuss a custom project?
          </p>
          <motion.button
            whileHover={{ scale: 1.04, boxShadow: "0 8px 48px rgba(255,107,0,0.5)" }}
            whileTap={{ scale: 0.97 }}
            onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
            style={{
              padding: "0.9rem 2.5rem", borderRadius: "1rem",
              background: "linear-gradient(135deg,#FF6B00,#FF8C00)",
              color: "#000", fontWeight: 800, fontSize: "0.9rem",
              border: "none",
              boxShadow: "0 4px 28px rgba(255,107,0,0.4)",
              display: "inline-flex", alignItems: "center", gap: "0.5rem",
            }}
          >
            Let&apos;s Work Together
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M3 7h8M8 4l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </motion.button>
        </motion.div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {openIdx !== null && (
          <ProjectModal
            p={projects[openIdx]}
            idx={openIdx}
            onClose={() => setOpenIdx(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
