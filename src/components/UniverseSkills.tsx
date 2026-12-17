"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const categories = [
  {
    id: "frontend",
    label: "Frontend",
    icon: "🎨",
    color: "#00C6FF",
    skills: ["HTML", "CSS", "JavaScript", "React", "Next.js", "Tailwind CSS"],
  },
  {
    id: "backend",
    label: "Backend",
    icon: "⚙️",
    color: "#7B2FFF",
    skills: ["Python", "Node.js", "FastAPI", "REST APIs", "PostgreSQL", "MongoDB"],
  },
  {
    id: "ai",
    label: "AI & Automation",
    icon: "🤖",
    color: "#00FFF0",
    skills: ["OpenAI", "LangChain", "Claude API", "Gemini", "AI Agents", "Workflow Automation"],
  },
  {
    id: "mobile",
    label: "Mobile",
    icon: "📱",
    color: "#FF2D8B",
    skills: ["Flutter", "React Native", "Android SDK"],
  },
  {
    id: "devops",
    label: "DevOps & Tools",
    icon: "🛠️",
    color: "#FFB347",
    skills: ["Git", "Docker", "Vercel", "AWS", "Supabase"],
  },
];

const ease = [0.22, 1, 0.36, 1] as const;

function SkillPill({ name, color, delay, inView }: { name: string; color: string; delay: number; inView: boolean }) {
  return (
    <motion.span
      initial={{ opacity: 0, scale: 0.7, y: 10 }}
      animate={inView ? { opacity: 1, scale: 1, y: 0 } : {}}
      transition={{ duration: 0.4, delay, ease }}
      whileHover={{ scale: 1.08, y: -2 }}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "0.3rem",
        padding: "0.35rem 0.9rem",
        borderRadius: "999px",
        background: `${color}12`,
        border: `1px solid ${color}40`,
        color: color,
        fontSize: "0.72rem",
        fontWeight: 700,
        letterSpacing: "0.04em",
        boxShadow: `0 0 12px ${color}20`,
        cursor: "default",
        transition: "all 0.2s",
        userSelect: "none",
      }}
      onMouseEnter={e => {
        (e.currentTarget as HTMLElement).style.background = `${color}22`;
        (e.currentTarget as HTMLElement).style.boxShadow = `0 0 20px ${color}40`;
        (e.currentTarget as HTMLElement).style.borderColor = `${color}70`;
      }}
      onMouseLeave={e => {
        (e.currentTarget as HTMLElement).style.background = `${color}12`;
        (e.currentTarget as HTMLElement).style.boxShadow = `0 0 12px ${color}20`;
        (e.currentTarget as HTMLElement).style.borderColor = `${color}40`;
      }}
    >
      {name}
    </motion.span>
  );
}

function CategoryCard({
  cat,
  index,
  inView,
}: {
  cat: typeof categories[number];
  index: number;
  inView: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1, ease }}
      whileHover={{ y: -4, boxShadow: `0 16px 56px ${cat.color}18` }}
      style={{
        borderRadius: "1.5rem",
        background: "rgba(8,8,24,0.85)",
        border: `1px solid ${cat.color}20`,
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        overflow: "hidden",
        transition: "all 0.35s cubic-bezier(0.22,1,0.36,1)",
        position: "relative",
      }}
    >
      {/* Top glow bar */}
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "2px", background: `linear-gradient(90deg, ${cat.color}, transparent)` }} />

      {/* Card header */}
      <div style={{ padding: "1.5rem 1.5rem 1.25rem", borderBottom: `1px solid ${cat.color}12`, display: "flex", alignItems: "center", gap: "0.875rem" }}>
        <div style={{ width: 44, height: 44, borderRadius: "0.875rem", background: `${cat.color}15`, border: `1px solid ${cat.color}30`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.25rem", flexShrink: 0, boxShadow: `0 0 20px ${cat.color}25` }}>
          {cat.icon}
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: "1rem", fontWeight: 800, color: cat.color, lineHeight: 1.2 }}>{cat.label}</div>
          <div style={{ fontSize: "0.68rem", color: "var(--text-muted)", fontWeight: 600, marginTop: "0.15rem" }}>{cat.skills.length} skills</div>
        </div>
        {/* Glow ring */}
        <div className="glow-ring" style={{ width: 32, height: 32, borderRadius: "50%", border: `1px solid ${cat.color}30`, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ width: 10, height: 10, borderRadius: "50%", background: cat.color, opacity: 0.6, boxShadow: `0 0 8px ${cat.color}` }} />
        </div>
      </div>

      {/* Skills */}
      <div style={{ padding: "1.25rem 1.5rem 1.5rem", display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
        {cat.skills.map((skill, si) => (
          <SkillPill key={skill} name={skill} color={cat.color} delay={index * 0.08 + si * 0.05} inView={inView} />
        ))}
      </div>
    </motion.div>
  );
}

export default function UniverseSkills() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const totalSkills = categories.reduce((s, c) => s + c.skills.length, 0);

  return (
    <section
      id="skills"
      ref={ref}
      className="section-pad relative overflow-hidden"
      style={{ background: "linear-gradient(180deg, var(--bg-void) 0%, var(--bg-deep) 50%, var(--bg-void) 100%)" }}
    >
      {/* BG decoration */}
      <div className="space-grid-sm" style={{ position: "absolute", inset: 0, opacity: 0.3, pointerEvents: "none" }} />
      <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: 800, height: 800, borderRadius: "50%", background: "radial-gradient(circle, rgba(123,47,255,0.07) 0%, transparent 65%)", filter: "blur(100px)", pointerEvents: "none" }} />
      <div style={{ position: "absolute", top: "10%", right: "-10%", width: 400, height: 400, borderRadius: "50%", background: "radial-gradient(circle, rgba(0,198,255,0.06) 0%, transparent 65%)", filter: "blur(80px)", pointerEvents: "none" }} />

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
            <span className="g-text-violet">Arsenal</span>
          </h2>
          <p style={{ fontSize: "0.95rem", color: "var(--text-secondary)", maxWidth: 460, margin: "0 auto" }}>
            {totalSkills} skills across {categories.length} domains — no fake percentages, just real expertise.
          </p>
        </motion.div>

        {/* Summary stats */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1, ease }}
          style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", justifyContent: "center", marginBottom: "3rem" }}
        >
          {categories.map(cat => (
            <div key={cat.id} style={{ display: "flex", alignItems: "center", gap: "0.4rem", padding: "0.3rem 0.9rem 0.3rem 0.5rem", borderRadius: "999px", background: `${cat.color}10`, border: `1px solid ${cat.color}25` }}>
              <span style={{ fontSize: "0.9rem" }}>{cat.icon}</span>
              <span style={{ fontSize: "0.68rem", fontWeight: 700, color: cat.color, letterSpacing: "0.04em" }}>{cat.label}</span>
              <span style={{ fontSize: "0.6rem", color: "var(--text-muted)", marginLeft: "0.1rem" }}>· {cat.skills.length}</span>
            </div>
          ))}
        </motion.div>

        {/* Category cards grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 360px), 1fr))", gap: "1.5rem" }}>
          {categories.map((cat, i) => (
            <CategoryCard key={cat.id} cat={cat} index={i} inView={inView} />
          ))}
        </div>

        {/* Bottom note */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.7, ease }}
          style={{ marginTop: "3rem", textAlign: "center" }}
        >
          <div style={{ display: "inline-flex", alignItems: "center", gap: "0.6rem", padding: "0.6rem 1.5rem", borderRadius: "999px", background: "rgba(0,198,255,0.05)", border: "1px solid rgba(0,198,255,0.15)", fontSize: "0.72rem", fontWeight: 700, color: "var(--text-secondary)", letterSpacing: "0.06em" }}>
            <span style={{ color: "#00C6FF" }}>✦</span>
            Always learning — currently exploring multimodal AI and edge deployments
            <span style={{ color: "#00C6FF" }}>✦</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
