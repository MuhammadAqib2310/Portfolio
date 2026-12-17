"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";

interface TimelineItem {
  year: string;
  type: "education" | "internship" | "project";
  title: string;
  org: string;
  desc: string;
  tags: string[];
  icon: string;
  color: string;
}

const timeline: TimelineItem[] = [
  {
    year: "2022",
    type: "education",
    icon: "🎓",
    color: "#00C6FF",
    title: "BS Computer Science",
    org: "MNS University of Agriculture, Multan",
    desc: "4-year undergraduate program focused on software engineering, algorithms, data structures, AI, and systems programming. Expected graduation 2026.",
    tags: ["Data Structures", "Algorithms", "AI", "Software Engineering"],
  },
  {
    year: "2023",
    type: "project",
    icon: "🌿",
    color: "#00FFF0",
    title: "Plant Disease Detection",
    org: "AI Vision Project",
    desc: "Built a cross-platform (web + Android) system using OpenCV, CIELAB color-space analysis, and Python FastAPI for real-time leaf health assessment.",
    tags: ["Python", "OpenCV", "FastAPI", "Flutter"],
  },
  {
    year: "2024",
    type: "project",
    icon: "⚖️",
    color: "#7B2FFF",
    title: "QanoonBridge",
    org: "Legal-Tech SaaS Platform",
    desc: "Multi-tenant AI-assisted Legal-Tech SaaS connecting citizens with verified lawyers across Pakistan with real-time case management.",
    tags: ["Next.js", "TypeScript", "PostgreSQL", "AI"],
  },
  {
    year: "2024",
    type: "project",
    icon: "🧠",
    color: "#00C6FF",
    title: "BrainGrid & Nexora AI",
    org: "Full Stack Projects",
    desc: "Built enterprise analytics dashboard (BrainGrid) and an autonomous AI agent platform (Nexora AI) with multi-model LLM orchestration.",
    tags: ["React", "LangChain", "OpenAI", "FastAPI"],
  },
  {
    year: "2025",
    type: "project",
    icon: "🎯",
    color: "#FF2D8B",
    title: "AI B2B Lead Generation SaaS",
    org: "Full Stack AI Product",
    desc: "Full-stack AI-powered B2B lead generation platform with JWT auth, OpenAI-driven lead scoring, and Stripe subscription billing.",
    tags: ["Next.js", "OpenAI", "Stripe", "PostgreSQL"],
  },
  {
    year: "2026",
    type: "internship",
    icon: "📡",
    color: "#7B2FFF",
    title: "IT Intern",
    org: "News Channel — Pakistan",
    desc: "Supported IT infrastructure and digital operations for a national news broadcast company. Managed systems and digital media workflows.",
    tags: ["IT Support", "Networking", "Digital Media"],
  },
  {
    year: "2026",
    type: "internship",
    icon: "🔍",
    color: "#00FFF0",
    title: "SEO Intern",
    org: "GAO Tech (Global Remote)",
    desc: "Technical SEO analysis, content strategy, and performance optimization for US-based technology company GAO Tech.",
    tags: ["SEO", "Analytics", "Content Strategy", "Technical SEO"],
  },
];

const typeLabels: Record<string, string> = {
  education: "EDUCATION",
  internship: "INTERNSHIP",
  project: "PROJECT",
};

const ease = [0.22, 1, 0.36, 1] as const;

function TimelineCard({
  item,
  index,
  inView,
  side,
}: {
  item: TimelineItem;
  index: number;
  inView: boolean;
  side: "left" | "right";
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: side === "left" ? -48 : 48 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1, ease }}
      style={{
        padding: "1.25rem 1.5rem",
        borderRadius: "1.25rem",
        background: "rgba(8,8,24,0.85)",
        border: `1px solid ${item.color}20`,
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
        position: "relative",
        overflow: "hidden",
        transition: "box-shadow 0.3s",
      }}
      whileHover={{ boxShadow: `0 8px 32px ${item.color}20` }}
    >
      {/* Top glow */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: "2px",
          background: `linear-gradient(90deg, ${item.color}, transparent)`,
        }}
      />

      {/* Type badge + year */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: "0.75rem",
        }}
      >
        <span
          style={{
            fontSize: "0.58rem",
            fontWeight: 700,
            letterSpacing: "0.14em",
            padding: "0.2rem 0.6rem",
            borderRadius: "0.35rem",
            background: `${item.color}15`,
            border: `1px solid ${item.color}30`,
            color: item.color,
          }}
        >
          {typeLabels[item.type]}
        </span>
        <span
          style={{
            fontSize: "0.72rem",
            fontWeight: 800,
            color: item.color,
            opacity: 0.8,
          }}
        >
          {item.year}
        </span>
      </div>

      {/* Title */}
      <div style={{ display: "flex", alignItems: "flex-start", gap: "0.6rem", marginBottom: "0.5rem" }}>
        <span style={{ fontSize: "1.25rem", lineHeight: 1, flexShrink: 0, marginTop: "0.1rem" }}>
          {item.icon}
        </span>
        <div>
          <h3 style={{ fontSize: "1rem", fontWeight: 800, color: "var(--text-primary)", lineHeight: 1.2, marginBottom: "0.15rem" }}>
            {item.title}
          </h3>
          <div style={{ fontSize: "0.75rem", color: item.color, fontWeight: 600 }}>{item.org}</div>
        </div>
      </div>

      {/* Description */}
      <p
        style={{
          fontSize: "0.8rem",
          color: "var(--text-secondary)",
          lineHeight: 1.65,
          marginBottom: "0.75rem",
        }}
      >
        {item.desc}
      </p>

      {/* Tags */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: "0.35rem" }}>
        {item.tags.map((tag) => (
          <span
            key={tag}
            style={{
              fontSize: "0.6rem",
              fontWeight: 700,
              padding: "0.2rem 0.5rem",
              borderRadius: "0.3rem",
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.08)",
              color: "var(--text-secondary)",
            }}
          >
            {tag}
          </span>
        ))}
      </div>
    </motion.div>
  );
}

export default function UniverseJourney() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="journey"
      ref={ref}
      className="section-pad relative overflow-hidden"
      style={{ background: "linear-gradient(180deg, var(--bg-deep) 0%, var(--bg-void) 100%)" }}
    >
      {/* BG */}
      <div className="space-grid" style={{ position: "absolute", inset: 0, opacity: 0.2, pointerEvents: "none" }} />
      <div
        style={{
          position: "absolute",
          top: "20%",
          right: "-10%",
          width: 400,
          height: 400,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(0,198,255,0.06), transparent 70%)",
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
          style={{ textAlign: "center", marginBottom: "4rem" }}
        >
          <div className="sec-label">Journey</div>
          <h2 style={{ fontSize: "clamp(2rem,5vw,3rem)", lineHeight: 1.1, marginBottom: "0.75rem" }}>
            <span style={{ color: "var(--text-primary)" }}>My </span>
            <span className="g-text-full">Trajectory</span>
          </h2>
          <p style={{ fontSize: "0.95rem", color: "var(--text-secondary)", maxWidth: 460, margin: "0 auto" }}>
            Education, internships, and projects — the constellation of experience.
          </p>
        </motion.div>

        {/* Mobile timeline (single column) */}
        <div className="lg:hidden" style={{ position: "relative" }}>
          {/* Vertical line */}
          <div
            style={{
              position: "absolute",
              left: 20,
              top: 0,
              bottom: 0,
              width: 1,
              background: "linear-gradient(to bottom, transparent, #00C6FF40, #7B2FFF40, transparent)",
            }}
          />
          <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem", paddingLeft: "3rem" }}>
            {timeline.map((item, i) => (
              <div key={i} style={{ position: "relative" }}>
                {/* Dot */}
                <div
                  style={{
                    position: "absolute",
                    left: "-2.65rem",
                    top: "1.25rem",
                    width: 12,
                    height: 12,
                    borderRadius: "50%",
                    background: item.color,
                    boxShadow: `0 0 12px ${item.color}`,
                    border: "2px solid var(--bg-void)",
                    zIndex: 1,
                  }}
                />
                <TimelineCard item={item} index={i} inView={inView} side="right" />
              </div>
            ))}
          </div>
        </div>

        {/* Desktop timeline (alternating) */}
        <div
          className="hidden lg:block"
          style={{ position: "relative" }}
        >
          {/* Center line */}
          <div
            style={{
              position: "absolute",
              left: "50%",
              top: 0,
              bottom: 0,
              width: 1,
              transform: "translateX(-50%)",
              background: "linear-gradient(to bottom, transparent, rgba(0,198,255,0.3), rgba(123,47,255,0.3), transparent)",
            }}
          />

          {/* Animated glow on the line */}
          <motion.div
            animate={{ top: ["0%", "100%"] }}
            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
            style={{
              position: "absolute",
              left: "50%",
              transform: "translateX(-50%)",
              width: 3,
              height: 60,
              background: "linear-gradient(to bottom, transparent, #00C6FF, transparent)",
              filter: "blur(2px)",
              zIndex: 1,
              pointerEvents: "none",
            }}
          />

          <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
            {timeline.map((item, i) => {
              const isLeft = i % 2 === 0;
              return (
                <div
                  key={i}
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 60px 1fr",
                    alignItems: "center",
                    gap: "0",
                  }}
                >
                  {/* Left card or empty */}
                  <div style={{ paddingRight: "2rem" }}>
                    {isLeft ? (
                      <TimelineCard item={item} index={i} inView={inView} side="left" />
                    ) : (
                      <div />
                    )}
                  </div>

                  {/* Center dot + year */}
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      gap: "0.4rem",
                      position: "relative",
                      zIndex: 2,
                    }}
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={inView ? { scale: 1 } : {}}
                      transition={{ duration: 0.4, delay: i * 0.1 + 0.2 }}
                      style={{
                        width: 16,
                        height: 16,
                        borderRadius: "50%",
                        background: item.color,
                        boxShadow: `0 0 16px ${item.color}`,
                        border: "2px solid var(--bg-void)",
                      }}
                    />
                    <span
                      style={{
                        fontSize: "0.6rem",
                        fontWeight: 800,
                        color: item.color,
                        letterSpacing: "0.06em",
                      }}
                    >
                      {item.year}
                    </span>
                  </div>

                  {/* Right card or empty */}
                  <div style={{ paddingLeft: "2rem" }}>
                    {!isLeft ? (
                      <TimelineCard item={item} index={i} inView={inView} side="right" />
                    ) : (
                      <div />
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Future badge */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.9, ease }}
          style={{
            marginTop: "3rem",
            textAlign: "center",
          }}
        >
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.6rem",
              padding: "0.6rem 1.5rem",
              borderRadius: "999px",
              background: "rgba(0,198,255,0.06)",
              border: "1px solid rgba(0,198,255,0.2)",
              fontSize: "0.75rem",
              fontWeight: 700,
              color: "#00C6FF",
              letterSpacing: "0.08em",
            }}
          >
            <span
              style={{
                width: 8,
                height: 8,
                borderRadius: "50%",
                background: "#00FFF0",
                boxShadow: "0 0 10px #00FFF0",
                animation: "pulse-glow 2s ease-in-out infinite",
              }}
            />
            THE JOURNEY CONTINUES — AVAILABLE FOR OPPORTUNITIES
          </div>
        </motion.div>
      </div>
    </section>
  );
}
