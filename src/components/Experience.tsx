"use client";
import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";

const experiences = [
  {
    role: "Full Stack & AI Automation Engineer",
    company: "Freelance — Remote",
    type: "Full-Time Freelance",
    period: "2022 – Present",
    duration: "3+ yrs",
    desc: "Building production-ready SaaS platforms and AI-powered applications for clients globally. Delivered AI-driven CRM, lead-generation SaaS, and automation dashboards for clients in real estate, HR, and business sectors.",
    achievements: [
      "20+ production apps shipped for global clients",
      "AI-driven CRM reducing manual work by 70%",
      "SaaS platforms serving 500+ active users",
      "100% client satisfaction across all projects",
    ],
    tags: ["React", "Next.js", "Python", "FastAPI", "OpenAI", "PostgreSQL"],
    color: "#FF6B00",
    accent: "#FF8C00",
    icon: "🤖",
    current: true,
    featured: true,
  },
  {
    role: "SEO Intern",
    company: "GAO Tech",
    type: "Internship",
    period: "2026",
    duration: "2026",
    desc: "Researched B2B SEO strategies and backlink opportunities, documenting actionable findings in structured reports. Implemented on-page SEO optimizations and Google Search Console tracking on a production Next.js portfolio.",
    achievements: [
      "B2B SEO strategy research & reporting",
      "Backlink opportunity identification",
      "On-page SEO optimizations implemented",
      "Google Search Console tracking setup",
    ],
    tags: ["SEO", "Next.js", "Google Search Console", "B2B", "On-Page SEO"],
    color: "#00D4FF",
    accent: "#0EA5E9",
    icon: "📈",
    current: false,
    featured: false,
  },
  {
    role: "IT Intern",
    company: "News Channel",
    type: "Internship",
    period: "2026",
    duration: "2026",
    desc: "Supported the broadcast IT team with day-to-day systems and technical operations. Assisted with system maintenance, network support and hardware troubleshooting.",
    achievements: [
      "Broadcast IT systems support",
      "System maintenance & monitoring",
      "Network support & troubleshooting",
      "Hardware issue diagnosis & resolution",
    ],
    tags: ["IT Support", "Networking", "Hardware", "System Maintenance"],
    color: "#FF8C00",
    accent: "#FFB347",
    icon: "🖥️",
    current: false,
    featured: false,
  },
  {
    role: "AI Lead Generation SaaS",
    company: "Independent Project",
    type: "Product Build",
    period: "2025 – 2026",
    duration: "1 yr",
    desc: "Full-stack AI-powered B2B lead-generation platform with JWT auth, OpenAI-driven lead scoring, PostgreSQL/SQLAlchemy backend, and Stripe subscription billing.",
    achievements: [
      "OpenAI-driven lead scoring engine",
      "Stripe billing & subscription management",
      "JWT auth with role-based access",
      "PostgreSQL + SQLAlchemy ORM backend",
    ],
    tags: ["Next.js", "FastAPI", "Python", "PostgreSQL", "OpenAI", "Stripe"],
    color: "#00D4FF",
    accent: "#0EA5E9",
    icon: "⚡",
    current: false,
    featured: false,
  },
  {
    role: "QanoonBridge — Legal-Tech SaaS",
    company: "Independent Project",
    type: "Product Build",
    period: "2022 – 2026",
    duration: "4 yrs",
    desc: "Multi-tenant AI-assisted legal platform connecting citizens with verified lawyers across Pakistan using Next.js, TypeScript, and PostgreSQL.",
    achievements: [
      "Multi-tenant platform architecture",
      "AI-assisted legal document review",
      "Lawyer verification & case management",
      "Pakistan-wide citizen access portal",
    ],
    tags: ["Next.js", "React", "TypeScript", "Express.js", "PostgreSQL"],
    color: "#FF6B00",
    accent: "#FF8C00",
    icon: "⚖️",
    current: false,
    featured: false,
  },
];

const stats = [
  { val: "3+",  label: "Years Exp.",       color: "#FF6B00" },
  { val: "20+", label: "Projects Shipped", color: "#00D4FF" },
  { val: "10+", label: "Global Clients",   color: "#FF8C00" },
  { val: "100%",label: "Satisfaction",     color: "#00D4FF" },
];

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function Experience() {
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [activeIdx, setActiveIdx] = useState(0);

  const active = experiences[activeIdx];

  return (
    <section
      id="experience"
      ref={ref}
      className="section-pad relative overflow-hidden"
      style={{ background: "linear-gradient(180deg, #050508 0%, #080810 100%)" }}
    >
      {/* BG glows */}
      <div className="absolute inset-0 cinema-grid opacity-20 pointer-events-none" />
      <div className="absolute pointer-events-none rounded-full"
        style={{ width: "min(700px,90vw)", height: "min(700px,90vw)", top: "10%", right: "-18%",
          background: "radial-gradient(circle, rgba(255,107,0,0.1), transparent 65%)", filter: "blur(90px)" }} />
      <div className="absolute pointer-events-none rounded-full"
        style={{ width: "min(600px,80vw)", height: "min(600px,80vw)", bottom: "5%", left: "-15%",
          background: "radial-gradient(circle, rgba(0,212,255,0.08), transparent 65%)", filter: "blur(80px)" }} />

      <div className="wrap relative" style={{ zIndex: 1 }}>

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 28 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.65, ease }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 mb-4"
            style={{
              padding: "0.35rem 1.1rem", borderRadius: "999px",
              background: "rgba(255,107,0,0.08)", border: "1px solid rgba(255,107,0,0.25)",
              fontSize: "0.68rem", fontWeight: 700, letterSpacing: "0.18em",
              textTransform: "uppercase", color: "#FF8C00",
            }}>
            <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#FF6B00",
              display: "inline-block", animation: "pulse-glow 2s ease-in-out infinite" }} />
            Career
          </div>
          <h2 style={{ fontSize: "clamp(2.2rem, 5vw, 3.25rem)", color: "#F0F0F5", lineHeight: 1.15 }}>
            Work <span className="g-text">Experience</span>
          </h2>
          <p className="mt-4 mx-auto"
            style={{ fontSize: "1rem", color: "#A0A0B8", maxWidth: 460, lineHeight: 1.8 }}>
            3+ years building AI-powered products and scalable web applications for global clients
          </p>
        </motion.div>

        {/* Stat strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, delay: 0.15, ease }}
          className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-12"
        >
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.45, delay: 0.2 + i * 0.08, ease }}
              whileHover={{ y: -4, boxShadow: `0 12px 32px ${s.color}20` }}
              className="relative overflow-hidden rounded-2xl text-center"
              style={{
                padding: "1.25rem 1rem",
                background: "rgba(15,15,26,0.8)",
                border: `1px solid ${s.color}20`,
                backdropFilter: "blur(16px)",
                transition: "all 0.3s cubic-bezier(0.22,1,0.36,1)",
              }}
            >
              <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 3,
                background: `linear-gradient(90deg, ${s.color}, transparent)` }} />
              <div style={{
                fontSize: "clamp(1.5rem, 4vw, 2rem)", fontWeight: 900, lineHeight: 1,
                color: s.color, textShadow: `0 0 20px ${s.color}60`,
              }}>{s.val}</div>
              <div style={{ fontSize: "0.68rem", color: "#505068", fontWeight: 600,
                letterSpacing: "0.06em", textTransform: "uppercase", marginTop: "0.4rem" }}>
                {s.label}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Main Layout */}
        <div className="grid lg:grid-cols-[320px_1fr] gap-6 items-start">

          {/* Left: vertical tab nav */}
          <motion.div
            initial={{ opacity: 0, x: -28 }} animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.25, ease }}
            className="flex flex-col gap-3"
          >
            {experiences.map((exp, i) => {
              const isActive = activeIdx === i;
              return (
                <motion.button
                  key={exp.role}
                  onClick={() => setActiveIdx(i)}
                  whileHover={{ x: 4 }}
                  whileTap={{ scale: 0.98 }}
                  className="text-left relative overflow-hidden rounded-2xl"
                  style={{
                    padding: "1.1rem 1.25rem",
                    background: isActive ? "rgba(18,18,30,0.95)" : "rgba(15,15,26,0.6)",
                    border: isActive ? `1px solid ${exp.color}35` : "1px solid rgba(255,255,255,0.06)",
                    boxShadow: isActive ? `0 8px 32px ${exp.color}15` : "none",
                    transition: "all 0.3s cubic-bezier(0.22,1,0.36,1)",
                    cursor: "none",
                    backdropFilter: "blur(16px)",
                  }}
                >
                  <div style={{
                    position: "absolute", top: 0, left: 0, bottom: 0, width: 3,
                    background: `linear-gradient(180deg, ${exp.color}, ${exp.accent})`,
                    opacity: isActive ? 1 : 0,
                    borderRadius: "0 2px 2px 0",
                    transition: "opacity 0.3s",
                  }} />

                  <div className="flex items-center gap-3">
                    <div style={{
                      width: 40, height: 40, borderRadius: "0.75rem", flexShrink: 0,
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontSize: "1.1rem",
                      background: isActive ? `${exp.color}15` : "rgba(255,255,255,0.04)",
                      border: `1px solid ${isActive ? exp.color + "30" : "rgba(255,255,255,0.06)"}`,
                      transition: "all 0.3s",
                      position: "relative",
                    }}>
                      {exp.icon}
                      {exp.current && (
                        <span style={{
                          position: "absolute", top: -3, right: -3,
                          width: 10, height: 10, borderRadius: "50%",
                          background: "#00FF78", border: "2px solid #050508",
                          boxShadow: "0 0 8px #00FF78",
                          animation: "pulse-glow 2s ease-in-out infinite",
                        }} />
                      )}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div style={{
                        fontSize: "0.8rem", fontWeight: 800,
                        color: isActive ? "#F0F0F5" : "#A0A0B8",
                        lineHeight: 1.25,
                        whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis",
                        transition: "color 0.3s",
                      }}>
                        {exp.role}
                      </div>
                      <div style={{
                        fontSize: "0.68rem", color: isActive ? exp.color : "#505068",
                        fontWeight: 600, marginTop: "0.2rem",
                        transition: "color 0.3s",
                      }}>
                        {exp.period}
                      </div>
                    </div>

                    <span style={{
                      flexShrink: 0, fontSize: "0.62rem", fontWeight: 700,
                      padding: "0.2rem 0.5rem", borderRadius: "999px",
                      background: isActive ? `${exp.color}15` : "rgba(255,255,255,0.04)",
                      color: isActive ? exp.color : "#505068",
                      border: `1px solid ${isActive ? exp.color + "25" : "transparent"}`,
                      transition: "all 0.3s",
                    }}>
                      {exp.duration}
                    </span>
                  </div>
                </motion.button>
              );
            })}

            {/* Education note */}
            <motion.div
              initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 0.7 }}
              style={{
                padding: "1rem 1.25rem",
                borderRadius: "1rem",
                background: "rgba(255,107,0,0.04)",
                border: "1px dashed rgba(255,107,0,0.15)",
                marginTop: "0.25rem",
              }}
            >
              <div className="flex items-center gap-2.5">
                <span style={{ fontSize: "1.1rem" }}>🎓</span>
                <div>
                  <div style={{ fontSize: "0.75rem", fontWeight: 700, color: "#A0A0B8" }}>
                    BS Computer Science (BSCS) | 73%
                  </div>
                  <div style={{ fontSize: "0.65rem", color: "#505068", marginTop: "0.1rem" }}>
                    MNS University of Agriculture Multan · 2022–2026
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right: detail panel */}
          <motion.div
            key={activeIdx}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease }}
            className="relative overflow-hidden rounded-3xl"
            style={{
              background: "rgba(15,15,26,0.9)",
              border: `1px solid ${active.color}25`,
              boxShadow: `0 16px 60px ${active.color}10, 0 4px 16px rgba(0,0,0,0.5)`,
              backdropFilter: "blur(24px)",
            }}
          >
            <div style={{
              height: 4,
              background: `linear-gradient(90deg, ${active.color}, ${active.accent}, ${active.color}44)`,
            }} />

            <div style={{
              position: "absolute", inset: 0, pointerEvents: "none",
              background: `radial-gradient(ellipse at top right, ${active.color}06, transparent 55%)`,
            }} />

            <div style={{ padding: "2rem 2rem 2.25rem", position: "relative" }}>

              {/* header row */}
              <div className="flex flex-wrap items-start justify-between gap-4 mb-5">
                <div className="flex items-center gap-4">
                  <div style={{
                    width: 56, height: 56, borderRadius: "1rem", flexShrink: 0,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: "1.6rem",
                    background: `${active.color}10`,
                    border: `1.5px solid ${active.color}28`,
                    boxShadow: `0 4px 16px ${active.color}18`,
                    position: "relative",
                  }}>
                    {active.icon}
                    {active.current && (
                      <span style={{
                        position: "absolute", top: -4, right: -4,
                        width: 13, height: 13, borderRadius: "50%",
                        background: "#00FF78", border: "2.5px solid #0F0F1A",
                        boxShadow: "0 0 10px #00FF7866",
                        animation: "pulse-glow 2s ease-in-out infinite",
                      }} />
                    )}
                  </div>
                  <div>
                    <h3 style={{ fontSize: "clamp(1rem, 2.5vw, 1.2rem)", fontWeight: 800, color: "#F0F0F5", lineHeight: 1.25 }}>
                      {active.role}
                    </h3>
                    <div className="flex items-center gap-2 mt-1 flex-wrap">
                      <span style={{ fontSize: "0.82rem", fontWeight: 700, color: active.color }}>
                        {active.company}
                      </span>
                      <span style={{
                        fontSize: "0.62rem", padding: "0.15rem 0.55rem", borderRadius: "999px",
                        background: "rgba(255,255,255,0.04)", color: "#A0A0B8", fontWeight: 600,
                        border: "1px solid rgba(255,255,255,0.08)",
                      }}>
                        {active.type}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 flex-wrap">
                  {active.current && (
                    <span style={{
                      fontSize: "0.7rem", fontWeight: 700,
                      padding: "0.3rem 0.75rem", borderRadius: "999px",
                      background: "rgba(0,255,120,0.08)", color: "#00FF78",
                      border: "1px solid rgba(0,255,120,0.25)",
                      display: "flex", alignItems: "center", gap: "0.35rem",
                    }}>
                      <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#00FF78",
                        display: "inline-block", animation: "pulse-glow 2s ease-in-out infinite" }} />
                      Current
                    </span>
                  )}
                  <span style={{
                    fontSize: "0.75rem", fontWeight: 700,
                    padding: "0.3rem 0.9rem", borderRadius: "999px",
                    background: `${active.color}10`, color: active.color,
                    border: `1px solid ${active.color}25`,
                  }}>
                    {active.period}
                  </span>
                </div>
              </div>

              <div style={{ height: 1, background: `linear-gradient(90deg, ${active.color}20, transparent)`, marginBottom: "1.5rem" }} />

              <p style={{ fontSize: "0.9rem", color: "#A0A0B8", lineHeight: 1.85, marginBottom: "1.75rem" }}>
                {active.desc}
              </p>

              <div className="grid sm:grid-cols-2 gap-5">
                <div className="rounded-2xl overflow-hidden"
                  style={{ background: `${active.color}06`, border: `1px solid ${active.color}14` }}>
                  <div style={{
                    padding: "0.75rem 1rem",
                    borderBottom: `1px solid ${active.color}12`,
                    display: "flex", alignItems: "center", gap: "0.5rem",
                  }}>
                    <div style={{ width: 3, height: 16, borderRadius: 2,
                      background: `linear-gradient(180deg, ${active.color}, ${active.accent})` }} />
                    <span style={{ fontSize: "0.72rem", fontWeight: 800, color: "#F0F0F5",
                      letterSpacing: "0.06em", textTransform: "uppercase" }}>
                      Key Achievements
                    </span>
                  </div>
                  <div style={{ padding: "0.875rem 1rem", display: "flex", flexDirection: "column", gap: "0.55rem" }}>
                    {active.achievements.map((ach, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.07, duration: 0.35 }}
                        style={{ display: "flex", alignItems: "flex-start", gap: "0.5rem" }}
                      >
                        <span style={{
                          width: 16, height: 16, borderRadius: "50%", flexShrink: 0,
                          background: `${active.color}18`, border: `1px solid ${active.color}30`,
                          display: "flex", alignItems: "center", justifyContent: "center",
                          marginTop: "0.1rem",
                        }}>
                          <svg width="7" height="7" viewBox="0 0 8 8" fill="none">
                            <path d="M1.5 4l2 2 3-3.5" stroke={active.color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                          </svg>
                        </span>
                        <span style={{ fontSize: "0.78rem", color: "#A0A0B8", lineHeight: 1.55 }}>
                          {ach}
                        </span>
                      </motion.div>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl overflow-hidden"
                  style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)" }}>
                  <div style={{
                    padding: "0.75rem 1rem",
                    borderBottom: "1px solid rgba(255,255,255,0.05)",
                    display: "flex", alignItems: "center", gap: "0.5rem",
                  }}>
                    <div style={{ width: 3, height: 16, borderRadius: 2,
                      background: "linear-gradient(180deg, #FF6B00, #00D4FF)" }} />
                    <span style={{ fontSize: "0.72rem", fontWeight: 800, color: "#F0F0F5",
                      letterSpacing: "0.06em", textTransform: "uppercase" }}>
                      Tech Used
                    </span>
                  </div>
                  <div style={{ padding: "0.875rem 1rem", display: "flex", flexWrap: "wrap", gap: "0.45rem" }}>
                    {active.tags.map((t, i) => (
                      <motion.span
                        key={t}
                        initial={{ opacity: 0, scale: 0.85 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: i * 0.06, duration: 0.3 }}
                        style={{
                          fontSize: "0.72rem", fontWeight: 700,
                          padding: "0.3rem 0.7rem", borderRadius: "0.5rem",
                          background: `${active.color}10`,
                          border: `1px solid ${active.color}22`,
                          color: active.color,
                        }}
                      >
                        {t}
                      </motion.span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.85, duration: 0.5 }}
          className="text-center mt-14"
        >
          <div style={{ height: 1, background: "linear-gradient(90deg, transparent, rgba(255,107,0,0.3), transparent)", marginBottom: "2.5rem" }} />
          <p style={{ fontSize: "0.875rem", color: "#A0A0B8", marginBottom: "1.25rem" }}>
            Interested in working together on your next project?
          </p>
          <motion.button
            whileHover={{ scale: 1.04, boxShadow: "0 8px 48px rgba(255,107,0,0.5)" }}
            whileTap={{ scale: 0.97 }}
            onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
            className="inline-flex items-center gap-2 font-black text-black text-sm rounded-2xl"
            style={{
              padding: "0.9rem 2.25rem",
              background: "linear-gradient(135deg, #FF6B00, #FF8C00)",
              boxShadow: "0 4px 24px rgba(255,107,0,0.4)",
              border: "none", cursor: "none",
            }}
          >
            Get In Touch
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M3 7h8M8 4l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
