"use client";
import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";

interface Skill {
  name: string;
  icon: string;
  desc: string;
}

interface Category {
  id: string;
  label: string;
  color: string;
  icon: string;
  skills: Skill[];
}

const categories: Category[] = [
  {
    id: "frontend",
    label: "Frontend",
    color: "#00C6FF",
    icon: "🎨",
    skills: [
      { name: "HTML5",    icon: "🌐", desc: "Semantic markup & accessibility standards" },
      { name: "CSS3",     icon: "🎨", desc: "Animations, Grid, Flexbox, custom properties" },
      { name: "JavaScript", icon: "⚡", desc: "ES2024+, async/await, Web APIs" },
      { name: "React",    icon: "⚛️", desc: "Hooks, context, concurrent features" },
      { name: "Next.js",  icon: "▲", desc: "App Router, SSR, SSG, RSC, Edge" },
      { name: "Tailwind", icon: "💨", desc: "Utility-first CSS, design systems" },
    ],
  },
  {
    id: "backend",
    label: "Backend",
    color: "#7B2FFF",
    icon: "⚙️",
    skills: [
      { name: "Python",   icon: "🐍", desc: "FastAPI, data processing, automation scripts" },
      { name: "Node.js",  icon: "🟢", desc: "Express, event-driven architecture, streams" },
      { name: "REST APIs",icon: "🔌", desc: "OpenAPI spec, JWT auth, rate limiting" },
      { name: "PostgreSQL",icon: "🐘",desc: "Relational schemas, queries, migrations" },
      { name: "MongoDB",  icon: "🍃", desc: "Document model, aggregation pipelines" },
      { name: "Redis",    icon: "🔴", desc: "Caching, sessions, pub/sub queues" },
    ],
  },
  {
    id: "ai",
    label: "AI & Automation",
    color: "#00FFF0",
    icon: "🤖",
    skills: [
      { name: "OpenAI API",   icon: "🧠", desc: "GPT-4o, embeddings, function calling" },
      { name: "LangChain",    icon: "🔗", desc: "Chains, agents, memory, vector stores" },
      { name: "AI Agents",    icon: "🤖", desc: "Autonomous task execution & orchestration" },
      { name: "LLM Integration",icon:"⚡",desc: "Claude, Gemini, fine-tuning, RAG pipelines" },
      { name: "Workflow Auto",icon: "🔄", desc: "n8n, Make, Zapier, custom pipelines" },
      { name: "Prompt Eng.",  icon: "✍️", desc: "Chain-of-thought, few-shot, system design" },
    ],
  },
  {
    id: "mobile",
    label: "Mobile",
    color: "#FF2D8B",
    icon: "📱",
    skills: [
      { name: "Flutter", icon: "💙", desc: "Cross-platform iOS & Android with Dart" },
      { name: "Dart",    icon: "🎯", desc: "Typed language powering Flutter ecosystem" },
    ],
  },
  {
    id: "other",
    label: "Other",
    color: "#9B5FFF",
    icon: "🛠️",
    skills: [
      { name: "Git",      icon: "🌿", desc: "Branching strategies, rebasing, workflows" },
      { name: "GitHub",   icon: "🐙", desc: "Actions CI/CD, PRs, code review" },
      { name: "Docker",   icon: "🐳", desc: "Containerization, compose, deployments" },
      { name: "Vercel",   icon: "▲",  desc: "Serverless deployments, edge functions" },
      { name: "Supabase", icon: "⚡", desc: "BaaS — auth, realtime, storage, edge functions" },
    ],
  },
];

const ease = [0.22, 1, 0.36, 1] as const;

function SkillNode({
  skill,
  color,
  onClick,
  active,
  delay,
  inView,
}: {
  skill: Skill;
  color: string;
  onClick: () => void;
  active: boolean;
  delay: number;
  inView: boolean;
}) {
  const [hovered, setHovered] = useState(false);
  const lit = hovered || active;

  return (
    <motion.button
      initial={{ opacity: 0, scale: 0.7 }}
      animate={inView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.4, delay, ease }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.94 }}
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "0.45rem",
        padding: "0.875rem 0.75rem",
        borderRadius: "1rem",
        border: `1px solid ${lit ? color + "50" : "rgba(255,255,255,0.06)"}`,
        background: lit ? `${color}12` : "rgba(8,8,24,0.7)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
        cursor: "pointer",
        transition: "all 0.25s cubic-bezier(0.22,1,0.36,1)",
        boxShadow: lit ? `0 0 20px ${color}25, inset 0 0 20px ${color}08` : "none",
        position: "relative",
        overflow: "hidden",
        minWidth: 80,
      }}
    >
      {/* glow dot top */}
      {lit && (
        <div
          style={{
            position: "absolute",
            top: 0,
            left: "50%",
            transform: "translateX(-50%)",
            width: 40,
            height: 2,
            borderRadius: "0 0 2px 2px",
            background: color,
            boxShadow: `0 0 8px ${color}`,
          }}
        />
      )}
      <span style={{ fontSize: "1.3rem", lineHeight: 1 }}>{skill.icon}</span>
      <span
        style={{
          fontSize: "0.68rem",
          fontWeight: 700,
          color: lit ? color : "var(--text-secondary)",
          letterSpacing: "0.02em",
          textAlign: "center",
          lineHeight: 1.3,
          transition: "color 0.25s",
        }}
      >
        {skill.name}
      </span>
    </motion.button>
  );
}

export default function UniverseSkills() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [activeSkill, setActiveSkill] = useState<{ skill: Skill; color: string } | null>(null);

  const handleSkill = (skill: Skill, color: string) => {
    setActiveSkill((prev) =>
      prev?.skill.name === skill.name ? null : { skill, color }
    );
  };

  return (
    <section
      id="skills"
      ref={ref}
      className="section-pad relative overflow-hidden"
      style={{ background: "linear-gradient(180deg, var(--bg-void) 0%, var(--bg-deep) 100%)" }}
    >
      {/* BG */}
      <div className="space-grid-sm" style={{ position: "absolute", inset: 0, opacity: 0.3, pointerEvents: "none" }} />
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%,-50%)",
          width: 700,
          height: 700,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(123,47,255,0.06) 0%, transparent 65%)",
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
          style={{ textAlign: "center", marginBottom: "3.5rem" }}
        >
          <div className="sec-label">Skills</div>
          <h2 style={{ fontSize: "clamp(2rem,5vw,3rem)", lineHeight: 1.1, marginBottom: "0.75rem" }}>
            <span style={{ color: "var(--text-primary)" }}>Technology </span>
            <span className="g-text-violet">Constellation</span>
          </h2>
          <p style={{ fontSize: "0.95rem", color: "var(--text-secondary)", maxWidth: 460, margin: "0 auto" }}>
            Click any skill node to explore — no fake percentages, just real capabilities.
          </p>
        </motion.div>

        {/* Tooltip panel */}
        <AnimatePresence>
          {activeSkill && (
            <motion.div
              key={activeSkill.skill.name}
              initial={{ opacity: 0, y: -12, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.95 }}
              transition={{ duration: 0.25, ease }}
              style={{
                marginBottom: "2rem",
                padding: "1rem 1.5rem",
                borderRadius: "1rem",
                background: `${activeSkill.color}10`,
                border: `1px solid ${activeSkill.color}30`,
                display: "flex",
                alignItems: "center",
                gap: "1rem",
                backdropFilter: "blur(12px)",
                WebkitBackdropFilter: "blur(12px)",
                maxWidth: 500,
                margin: "0 auto 2rem",
                boxShadow: `0 4px 24px ${activeSkill.color}15`,
              }}
            >
              <span style={{ fontSize: "1.75rem" }}>{activeSkill.skill.icon}</span>
              <div>
                <div
                  style={{ fontSize: "0.9rem", fontWeight: 800, color: activeSkill.color, marginBottom: "0.2rem" }}
                >
                  {activeSkill.skill.name}
                </div>
                <div style={{ fontSize: "0.78rem", color: "var(--text-secondary)", lineHeight: 1.5 }}>
                  {activeSkill.skill.desc}
                </div>
              </div>
              <button
                onClick={() => setActiveSkill(null)}
                style={{
                  marginLeft: "auto",
                  background: "none",
                  border: "none",
                  color: "var(--text-muted)",
                  fontSize: "0.9rem",
                  cursor: "pointer",
                  padding: "0.25rem",
                  flexShrink: 0,
                }}
              >
                ✕
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Categories */}
        <div style={{ display: "flex", flexDirection: "column", gap: "2.5rem" }}>
          {categories.map((cat, ci) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, x: ci % 2 === 0 ? -32 : 32 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: ci * 0.1, ease }}
            >
              {/* Category header */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.75rem",
                  marginBottom: "1rem",
                  paddingBottom: "0.75rem",
                  borderBottom: `1px solid ${cat.color}20`,
                }}
              >
                <div
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: "0.6rem",
                    background: `${cat.color}15`,
                    border: `1px solid ${cat.color}30`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "1rem",
                  }}
                >
                  {cat.icon}
                </div>
                <div>
                  <span
                    style={{
                      fontSize: "0.9rem",
                      fontWeight: 800,
                      color: cat.color,
                    }}
                  >
                    {cat.label}
                  </span>
                  <span
                    style={{
                      fontSize: "0.65rem",
                      color: "var(--text-muted)",
                      marginLeft: "0.6rem",
                    }}
                  >
                    {cat.skills.length} skills
                  </span>
                </div>
                {/* Line */}
                <div
                  style={{
                    flex: 1,
                    height: 1,
                    background: `linear-gradient(90deg, ${cat.color}30, transparent)`,
                  }}
                />
              </div>

              {/* Skill nodes grid */}
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "0.75rem",
                }}
              >
                {cat.skills.map((skill, si) => (
                  <SkillNode
                    key={skill.name}
                    skill={skill}
                    color={cat.color}
                    onClick={() => handleSkill(skill, cat.color)}
                    active={activeSkill?.skill.name === skill.name}
                    delay={ci * 0.08 + si * 0.05}
                    inView={inView}
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom summary */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6, ease }}
          style={{
            marginTop: "3rem",
            padding: "1.5rem",
            borderRadius: "1.25rem",
            background: "rgba(8,8,24,0.7)",
            border: "1px solid rgba(255,255,255,0.05)",
            display: "flex",
            flexWrap: "wrap",
            gap: "1.5rem",
            justifyContent: "center",
            backdropFilter: "blur(12px)",
          }}
        >
          {categories.map((cat) => (
            <div key={cat.id} style={{ textAlign: "center" }}>
              <div
                style={{
                  fontSize: "1.4rem",
                  fontWeight: 900,
                  color: cat.color,
                  textShadow: `0 0 20px ${cat.color}60`,
                  lineHeight: 1,
                }}
              >
                {cat.skills.length}
              </div>
              <div
                style={{
                  fontSize: "0.6rem",
                  color: "var(--text-muted)",
                  fontWeight: 600,
                  letterSpacing: "0.08em",
                  marginTop: "0.25rem",
                }}
              >
                {cat.label.toUpperCase()}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
