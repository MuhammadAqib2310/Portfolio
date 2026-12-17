"use client";
import { useState, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { projects } from "@/lib/utils";

type Project = typeof projects[number];

const filters = ["All", "AI", "SaaS", "AI Agent"] as const;
type Filter = (typeof filters)[number];

const categoryColor: Record<string, string> = {
  AI: "#00C6FF",
  SaaS: "#7B2FFF",
  "AI Agent": "#00FFF0",
};

const projectEmojis: Record<number, string> = {
  1: "⚖️",
  2: "🌦️",
  3: "🤖",
  4: "🧠",
  5: "🌿",
  6: "🎯",
};

const ease = [0.22, 1, 0.36, 1] as const;

function ProjectCard({
  project,
  onClick,
  index,
  inView,
}: {
  project: Project;
  onClick: () => void;
  index: number;
  inView: boolean;
}) {
  const color = categoryColor[project.category] ?? "#00C6FF";
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay: index * 0.08, ease }}
      whileHover={{ y: -6 }}
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: hovered ? "rgba(10,10,30,0.95)" : "rgba(8,8,24,0.8)",
        border: `1px solid ${hovered ? color + "40" : "rgba(255,255,255,0.05)"}`,
        borderRadius: "1.25rem",
        padding: "1.5rem",
        cursor: "pointer",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        position: "relative",
        overflow: "hidden",
        transition: "all 0.35s cubic-bezier(0.22,1,0.36,1)",
        boxShadow: hovered ? `0 12px 48px ${color}20` : "none",
        display: "flex",
        flexDirection: "column",
        gap: "0.875rem",
      }}
    >
      {/* Top glow bar */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: "2px",
          background: `linear-gradient(90deg, transparent, ${color}, transparent)`,
          opacity: hovered ? 1 : 0,
          transition: "opacity 0.35s",
        }}
      />
      {/* BG glow */}
      <div
        style={{
          position: "absolute",
          top: "-40%",
          right: "-20%",
          width: 180,
          height: 180,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${color}10, transparent 65%)`,
          pointerEvents: "none",
          filter: "blur(30px)",
          transition: "opacity 0.35s",
          opacity: hovered ? 1 : 0,
        }}
      />

      {/* Header */}
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: "0.75rem" }}>
        <div
          style={{
            width: 48,
            height: 48,
            borderRadius: "0.875rem",
            background: `${color}15`,
            border: `1px solid ${color}25`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "1.5rem",
            flexShrink: 0,
          }}
        >
          {projectEmojis[project.id] ?? "🚀"}
        </div>
        <span
          style={{
            fontSize: "0.62rem",
            fontWeight: 700,
            padding: "0.25rem 0.65rem",
            borderRadius: "0.4rem",
            background: `${color}15`,
            border: `1px solid ${color}30`,
            color: color,
            letterSpacing: "0.06em",
            whiteSpace: "nowrap",
          }}
        >
          {project.category}
        </span>
      </div>

      {/* Title + desc */}
      <div>
        <h3
          style={{
            fontSize: "1.05rem",
            fontWeight: 800,
            color: "var(--text-primary)",
            marginBottom: "0.4rem",
            lineHeight: 1.2,
          }}
        >
          {project.title}
        </h3>
        <p
          style={{
            fontSize: "0.8rem",
            color: "var(--text-secondary)",
            lineHeight: 1.65,
            display: "-webkit-box",
            WebkitLineClamp: 3,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
          }}
        >
          {project.description}
        </p>
      </div>

      {/* Tech tags */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: "0.35rem" }}>
        {project.tech.slice(0, 4).map((t) => (
          <span
            key={t}
            style={{
              fontSize: "0.6rem",
              fontWeight: 700,
              padding: "0.2rem 0.55rem",
              borderRadius: "0.35rem",
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.08)",
              color: "var(--text-secondary)",
            }}
          >
            {t}
          </span>
        ))}
        {project.tech.length > 4 && (
          <span
            style={{
              fontSize: "0.6rem",
              fontWeight: 700,
              padding: "0.2rem 0.55rem",
              borderRadius: "0.35rem",
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.08)",
              color: "var(--text-muted)",
            }}
          >
            +{project.tech.length - 4}
          </span>
        )}
      </div>

      {/* Buttons */}
      <div
        style={{
          display: "flex",
          gap: "0.5rem",
          marginTop: "auto",
          paddingTop: "0.5rem",
          borderTop: "1px solid rgba(255,255,255,0.05)",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <a
          href={project.demo}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            flex: 1,
            padding: "0.55rem",
            borderRadius: "0.6rem",
            background: `linear-gradient(135deg, ${color}22, ${color}10)`,
            border: `1px solid ${color}30`,
            color: color,
            fontSize: "0.72rem",
            fontWeight: 700,
            textDecoration: "none",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "0.3rem",
            transition: "all 0.2s",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = `${color}30`;
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = `linear-gradient(135deg, ${color}22, ${color}10)`;
          }}
        >
          <span>↗</span> Live Demo
        </a>
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            flex: 1,
            padding: "0.55rem",
            borderRadius: "0.6rem",
            background: "rgba(255,255,255,0.03)",
            border: "1px solid rgba(255,255,255,0.1)",
            color: "var(--text-secondary)",
            fontSize: "0.72rem",
            fontWeight: 700,
            textDecoration: "none",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "0.3rem",
            transition: "all 0.2s",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = "rgba(255,255,255,0.08)";
            e.currentTarget.style.color = "var(--text-primary)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = "rgba(255,255,255,0.03)";
            e.currentTarget.style.color = "var(--text-secondary)";
          }}
        >
          <span>⌥</span> GitHub
        </a>
      </div>
    </motion.div>
  );
}

function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const color = categoryColor[project.category] ?? "#00C6FF";
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.85)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
        zIndex: 2000,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "1rem",
      }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 32 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 32 }}
        transition={{ duration: 0.35, ease }}
        onClick={(e) => e.stopPropagation()}
        style={{
          background: "rgba(6,6,20,0.98)",
          border: `1px solid ${color}30`,
          borderRadius: "1.5rem",
          padding: "2rem",
          maxWidth: 580,
          width: "100%",
          maxHeight: "90vh",
          overflowY: "auto",
          position: "relative",
          boxShadow: `0 24px 80px rgba(0,0,0,0.8), 0 0 80px ${color}10`,
        }}
      >
        {/* Close */}
        <button
          onClick={onClose}
          style={{
            position: "absolute",
            top: "1rem",
            right: "1rem",
            width: 32,
            height: 32,
            borderRadius: "50%",
            background: "rgba(255,255,255,0.06)",
            border: "1px solid rgba(255,255,255,0.1)",
            color: "var(--text-secondary)",
            fontSize: "1rem",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
          }}
        >
          ✕
        </button>

        {/* Top bar */}
        <div
          style={{
            height: 3,
            borderRadius: "2px",
            background: `linear-gradient(90deg, ${color}, ${color}40)`,
            marginBottom: "1.5rem",
          }}
        />

        {/* Header */}
        <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "1.25rem" }}>
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: "1rem",
              background: `${color}15`,
              border: `1px solid ${color}30`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "1.75rem",
              flexShrink: 0,
            }}
          >
            {projectEmojis[project.id] ?? "🚀"}
          </div>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.3rem" }}>
              <h2 style={{ fontSize: "1.3rem", fontWeight: 900, color: "var(--text-primary)" }}>{project.title}</h2>
              <span
                style={{
                  fontSize: "0.6rem",
                  fontWeight: 700,
                  padding: "0.2rem 0.6rem",
                  borderRadius: "0.4rem",
                  background: `${color}15`,
                  border: `1px solid ${color}30`,
                  color: color,
                }}
              >
                {project.category}
              </span>
            </div>
            <div style={{ fontSize: "0.72rem", color: "var(--text-muted)" }}>
              {project.metrics.type} · {project.metrics.stack} · {project.metrics.status}
            </div>
          </div>
        </div>

        {/* Description */}
        <p
          style={{
            fontSize: "0.875rem",
            color: "var(--text-secondary)",
            lineHeight: 1.75,
            marginBottom: "1.25rem",
          }}
        >
          {project.description}
        </p>

        {/* Features */}
        <div style={{ marginBottom: "1.25rem" }}>
          <div
            style={{
              fontSize: "0.65rem",
              fontWeight: 700,
              letterSpacing: "0.14em",
              color: color,
              marginBottom: "0.65rem",
            }}
          >
            KEY FEATURES
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.5rem" }}>
            {project.features.map((f) => (
              <div
                key={f}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.5rem",
                  fontSize: "0.8rem",
                  color: "var(--text-secondary)",
                  padding: "0.5rem 0.75rem",
                  borderRadius: "0.5rem",
                  background: `${color}08`,
                  border: `1px solid ${color}15`,
                }}
              >
                <span style={{ color: color, fontSize: "0.6rem" }}>◆</span>
                {f}
              </div>
            ))}
          </div>
        </div>

        {/* Tech stack */}
        <div style={{ marginBottom: "1.5rem" }}>
          <div
            style={{
              fontSize: "0.65rem",
              fontWeight: 700,
              letterSpacing: "0.14em",
              color: "var(--text-muted)",
              marginBottom: "0.65rem",
            }}
          >
            TECH STACK
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
            {project.tech.map((t) => (
              <span
                key={t}
                style={{
                  fontSize: "0.7rem",
                  fontWeight: 700,
                  padding: "0.3rem 0.7rem",
                  borderRadius: "0.4rem",
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  color: "var(--text-secondary)",
                }}
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* Action buttons */}
        <div style={{ display: "flex", gap: "0.75rem" }}>
          <a
            href={project.demo}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              flex: 1,
              padding: "0.75rem",
              borderRadius: "0.75rem",
              background: `linear-gradient(135deg, ${color}, ${color}80)`,
              color: "#000",
              fontWeight: 800,
              fontSize: "0.85rem",
              textDecoration: "none",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "0.4rem",
            }}
          >
            ↗ Live Demo
          </a>
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              flex: 1,
              padding: "0.75rem",
              borderRadius: "0.75rem",
              background: "rgba(255,255,255,0.05)",
              border: "1px solid rgba(255,255,255,0.12)",
              color: "var(--text-primary)",
              fontWeight: 700,
              fontSize: "0.85rem",
              textDecoration: "none",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "0.4rem",
            }}
          >
            ⌥ GitHub
          </a>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function UniverseProjects() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [filter, setFilter] = useState<Filter>("All");
  const [selected, setSelected] = useState<Project | null>(null);

  const filtered =
    filter === "All" ? projects : projects.filter((p) => p.category === filter);

  return (
    <section
      id="projects"
      ref={ref}
      className="section-pad relative overflow-hidden"
      style={{ background: "linear-gradient(180deg, var(--bg-deep) 0%, var(--bg-void) 100%)" }}
    >
      {/* BG decoration */}
      <div className="space-grid" style={{ position: "absolute", inset: 0, opacity: 0.25, pointerEvents: "none" }} />
      <div
        style={{
          position: "absolute",
          top: "-10%",
          left: "-15%",
          width: 500,
          height: 500,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(0,198,255,0.07), transparent 70%)",
          filter: "blur(80px)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: "-10%",
          right: "-10%",
          width: 400,
          height: 400,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(123,47,255,0.08), transparent 70%)",
          filter: "blur(80px)",
          pointerEvents: "none",
        }}
      />

      <div className="wrap" style={{ position: "relative", zIndex: 2 }}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.65, ease }}
          style={{ textAlign: "center", marginBottom: "3rem" }}
        >
          <div className="sec-label">Projects</div>
          <h2 style={{ fontSize: "clamp(2rem,5vw,3rem)", lineHeight: 1.1, marginBottom: "0.75rem" }}>
            <span style={{ color: "var(--text-primary)" }}>My </span>
            <span className="g-text">Universe</span>
            <span style={{ color: "var(--text-primary)" }}> of Work</span>
          </h2>
          <p style={{ fontSize: "0.95rem", color: "var(--text-secondary)", maxWidth: 480, margin: "0 auto" }}>
            Real products shipped — AI agents, SaaS platforms, and intelligent web applications.
          </p>
        </motion.div>

        {/* Filter tabs */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.15, ease }}
          style={{
            display: "flex",
            gap: "0.5rem",
            justifyContent: "center",
            flexWrap: "wrap",
            marginBottom: "2.5rem",
          }}
        >
          {filters.map((f) => {
            const active = filter === f;
            const c = f === "All" ? "#00C6FF" : categoryColor[f] ?? "#00C6FF";
            return (
              <button
                key={f}
                onClick={() => setFilter(f)}
                style={{
                  padding: "0.55rem 1.3rem",
                  borderRadius: "999px",
                  border: `1px solid ${active ? c + "60" : "rgba(255,255,255,0.08)"}`,
                  background: active ? `${c}18` : "rgba(255,255,255,0.02)",
                  color: active ? c : "var(--text-secondary)",
                  fontSize: "0.75rem",
                  fontWeight: 700,
                  letterSpacing: "0.06em",
                  cursor: "pointer",
                  transition: "all 0.2s",
                  boxShadow: active ? `0 0 16px ${c}20` : "none",
                }}
              >
                {f}
              </button>
            );
          })}
        </motion.div>

        {/* Grid */}
        <motion.div
          layout
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 340px), 1fr))",
            gap: "1.25rem",
          }}
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                <ProjectCard
                  project={project}
                  onClick={() => setSelected(project)}
                  index={i}
                  inView={inView}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selected && (
          <ProjectModal project={selected} onClose={() => setSelected(null)} />
        )}
      </AnimatePresence>
    </section>
  );
}
