"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const categories = [
  {
    label: "Frontend",
    icon: "⚛️",
    color: "#FF6B00",
    techs: ["React", "Next.js", "TypeScript", "Tailwind", "Framer Motion"],
  },
  {
    label: "Backend",
    icon: "⚡",
    color: "#00D4FF",
    techs: ["Node.js", "FastAPI", "Python", "GraphQL", "REST APIs"],
  },
  {
    label: "AI / ML",
    icon: "🧠",
    color: "#FF6B00",
    techs: ["OpenAI GPT-4", "LangChain", "Claude API", "Gemini", "LlamaIndex"],
  },
  {
    label: "Database",
    icon: "🗄️",
    color: "#00D4FF",
    techs: ["PostgreSQL", "MongoDB", "Redis", "Supabase", "Prisma"],
  },
  {
    label: "Mobile",
    icon: "📱",
    color: "#FF8C00",
    techs: ["Flutter", "React Native", "Android SDK", "Expo", "Firebase"],
  },
  {
    label: "DevOps",
    icon: "☁️",
    color: "#00D4FF",
    techs: ["AWS", "Docker", "Vercel", "GitHub CI/CD", "Kubernetes"],
  },
];

const proficiency = [
  { name: "React / Next.js",    pct: 92, color: "#FF6B00" },
  { name: "Python / FastAPI",   pct: 90, color: "#00D4FF" },
  { name: "AI Integration",     pct: 92, color: "#FF8C00" },
  { name: "Node.js / Express",  pct: 88, color: "#00D4FF" },
  { name: "PostgreSQL",         pct: 85, color: "#FF6B00" },
  { name: "TypeScript",         pct: 90, color: "#00D4FF" },
];

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function TechStack() {
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section
      id="tech"
      ref={ref}
      className="section-pad relative overflow-hidden"
      style={{ background: "linear-gradient(180deg, #080810 0%, #050508 100%)" }}
    >
      {/* BG */}
      <div className="absolute inset-0 cinema-grid opacity-20 pointer-events-none" />
      <div className="absolute pointer-events-none rounded-full anim-aurora"
        style={{ width: 700, height: 700, top: "-20%", left: "-15%",
          background: "radial-gradient(circle, rgba(255,107,0,0.1), transparent 60%)", filter: "blur(100px)" }} />
      <div className="absolute pointer-events-none rounded-full"
        style={{ width: 500, height: 500, bottom: "-15%", right: "-10%",
          background: "radial-gradient(circle, rgba(0,212,255,0.08), transparent 60%)", filter: "blur(80px)",
          animation: "aurora 20s ease-in-out infinite reverse" }} />

      <div className="wrap relative" style={{ zIndex: 1 }}>

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.65, ease }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 mb-4"
            style={{
              padding: "0.35rem 1.1rem", borderRadius: "999px",
              background: "rgba(0,212,255,0.08)", border: "1px solid rgba(0,212,255,0.2)",
              fontSize: "0.68rem", fontWeight: 700, letterSpacing: "0.18em",
              textTransform: "uppercase", color: "#00D4FF",
            }}>
            <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#00D4FF",
              display: "inline-block", animation: "pulse-glow 2s ease-in-out infinite" }} />
            Technologies
          </div>

          <h2 style={{ fontSize: "clamp(2.2rem, 5vw, 3.25rem)", lineHeight: 1.15 }}>
            <span style={{ color: "#F0F0F5" }}>My </span>
            <span className="g-text">Tech Stack</span>
          </h2>
          <p className="mt-4 mx-auto"
            style={{ fontSize: "1rem", color: "#A0A0B8", maxWidth: 480, lineHeight: 1.8 }}>
            A curated set of modern tools I use to ship production-grade products
          </p>
        </motion.div>

        {/* Category cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-10">
          {categories.map((cat, ci) => (
            <motion.div
              key={cat.label}
              initial={{ opacity: 0, y: 36 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: ci * 0.09, ease }}
              className="group relative rounded-2xl overflow-hidden"
              style={{
                background: "rgba(15,15,26,0.8)",
                border: `1px solid ${cat.color}18`,
                backdropFilter: "blur(16px)",
                transition: "all 0.35s cubic-bezier(0.22,1,0.36,1)",
              }}
              whileHover={{
                y: -6,
                borderColor: `${cat.color}40`,
                boxShadow: `0 20px 50px ${cat.color}18`,
              }}
            >
              {/* Top bar */}
              <div style={{ height: "2px", background: `linear-gradient(90deg, ${cat.color}, transparent)` }} />

              <div style={{ padding: "1.5rem" }}>
                {/* Header */}
                <div className="flex items-center gap-3 mb-5">
                  <div style={{
                    width: 44, height: 44, borderRadius: "0.875rem",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: "1.3rem",
                    background: `${cat.color}12`,
                    border: `1px solid ${cat.color}22`,
                    flexShrink: 0,
                  }}>
                    {cat.icon}
                  </div>
                  <div>
                    <h3 style={{ fontSize: "0.9rem", fontWeight: 800, color: "#F0F0F5", lineHeight: 1.2 }}>
                      {cat.label}
                    </h3>
                    <p style={{ fontSize: "0.63rem", color: "#505068", fontWeight: 600, marginTop: "0.1rem" }}>
                      {cat.techs.length} tools
                    </p>
                  </div>
                </div>

                {/* Tech pills */}
                <div style={{ display: "flex", flexDirection: "column", gap: "0.45rem" }}>
                  {cat.techs.map((tech, ti) => (
                    <motion.div
                      key={tech}
                      initial={{ opacity: 0, x: -10 }}
                      animate={inView ? { opacity: 1, x: 0 } : {}}
                      transition={{ duration: 0.35, delay: 0.3 + ci * 0.08 + ti * 0.05, ease }}
                      style={{
                        display: "flex", alignItems: "center", gap: "0.5rem",
                        padding: "0.45rem 0.75rem",
                        borderRadius: "0.5rem",
                        background: `${cat.color}06`,
                        border: `1px solid ${cat.color}12`,
                        transition: "all 0.2s ease",
                      }}
                      whileHover={{
                        background: `${cat.color}10`,
                        borderColor: `${cat.color}30`,
                        x: 3,
                      }}
                    >
                      <div style={{
                        width: 6, height: 6, borderRadius: "50%",
                        background: cat.color, flexShrink: 0,
                        boxShadow: `0 0 6px ${cat.color}80`,
                      }} />
                      <span style={{ fontSize: "0.78rem", fontWeight: 600, color: "#A0A0B8" }}>
                        {tech}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Proficiency bars */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.65, ease }}
          className="rounded-2xl overflow-hidden"
          style={{
            background: "rgba(15,15,26,0.8)",
            border: "1px solid rgba(255,255,255,0.05)",
            backdropFilter: "blur(16px)",
          }}
        >
          <div style={{
            padding: "1.25rem 1.75rem",
            borderBottom: "1px solid rgba(255,255,255,0.05)",
            background: "linear-gradient(135deg, rgba(255,107,0,0.04), rgba(0,212,255,0.02))",
            display: "flex", alignItems: "center", gap: "0.75rem",
          }}>
            <div style={{
              width: 4, height: 28, borderRadius: 4,
              background: "linear-gradient(180deg, #FF6B00, #00D4FF)", flexShrink: 0,
            }} />
            <div>
              <h3 style={{ fontSize: "0.95rem", fontWeight: 800, color: "#F0F0F5" }}>Proficiency Overview</h3>
              <p style={{ fontSize: "0.72rem", color: "#505068", marginTop: "0.1rem" }}>Self-assessed based on production usage</p>
            </div>
          </div>

          <div style={{ padding: "1.5rem 1.75rem" }}>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-5">
              {proficiency.map((s, i) => (
                <div key={s.name}>
                  <div className="flex items-center justify-between mb-1.5">
                    <span style={{ fontSize: "0.8rem", fontWeight: 600, color: "#A0A0B8" }}>{s.name}</span>
                    <motion.span
                      initial={{ opacity: 0 }}
                      animate={inView ? { opacity: 1 } : {}}
                      transition={{ delay: 0.7 + i * 0.07 }}
                      style={{ fontSize: "0.72rem", fontWeight: 800, color: s.color }}
                    >
                      {s.pct}%
                    </motion.span>
                  </div>
                  <div style={{ height: 4, borderRadius: 999, overflow: "hidden", background: "rgba(255,255,255,0.05)" }}>
                    <motion.div
                      initial={{ width: 0 }}
                      animate={inView ? { width: `${s.pct}%` } : { width: 0 }}
                      transition={{ duration: 1.3, delay: 0.55 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                      style={{
                        height: "100%", borderRadius: 999,
                        background: `linear-gradient(90deg, ${s.color}99, ${s.color})`,
                        boxShadow: `0 0 8px ${s.color}60`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Bottom stats */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.85, ease }}
          className="mt-5 grid grid-cols-3 rounded-2xl overflow-hidden"
          style={{ border: "1px solid rgba(255,255,255,0.05)", background: "rgba(15,15,26,0.8)" }}
        >
          {[
            { val: "25+", label: "Technologies", color: "#FF6B00" },
            { val: "3+",  label: "Years Building", color: "#00D4FF" },
            { val: "20+", label: "Production Apps", color: "#FF8C00" },
          ].map((s, i) => (
            <div key={s.label} style={{
              padding: "1.25rem 1rem", textAlign: "center",
              borderRight: i < 2 ? "1px solid rgba(255,255,255,0.05)" : "none",
            }}>
              <div style={{
                fontSize: "clamp(1.35rem, 3vw, 1.75rem)", fontWeight: 900,
                color: s.color, lineHeight: 1,
                textShadow: `0 0 20px ${s.color}60`,
              }}>
                {s.val}
              </div>
              <div style={{
                fontSize: "0.68rem", color: "#505068", fontWeight: 600,
                letterSpacing: "0.05em", marginTop: "0.35rem", textTransform: "uppercase",
              }}>
                {s.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
