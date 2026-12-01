"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

const highlights = [
  { icon: "🧠", title: "AI-Native",      sub: "LLMs, Agents, Automation",   color: "#FF6B00" },
  { icon: "🚀", title: "Ships Fast",     sub: "MVP to production in weeks", color: "#00D4FF" },
  { icon: "⚡", title: "Full Stack",     sub: "Frontend to Backend",        color: "#FF6B00" },
  { icon: "🎯", title: "Problem Solver", sub: "First-principles thinking",  color: "#00D4FF" },
];

const facts = [
  { icon: "🎓", text: "BS Computer Science — MNS University of Agriculture Multan (2022–2026)" },
  { icon: "⚡", text: "Skilled in React, Next.js, Node.js, Python & Java — building production-ready SaaS & AI apps" },
  { icon: "🤖", text: "Integrates Claude, Gemini & OpenAI APIs into scalable backend systems" },
  { icon: "📡", text: "IT Intern at News Channel & SEO Intern at GAO Tech (2026)" },
  { icon: "🌍", text: "Delivered AI-driven CRM, lead-generation SaaS & automation for global clients" },
];

const skills = [
  { name: "React.js & Next.js",  pct: 92, color: "#FF6B00" },
  { name: "Python & FastAPI",    pct: 90, color: "#00D4FF" },
  { name: "AI Integration",      pct: 92, color: "#FF8C00" },
  { name: "Node.js & Express",   pct: 88, color: "#00D4FF" },
  { name: "PostgreSQL & MongoDB",pct: 85, color: "#FF6B00" },
  { name: "TypeScript / JS",     pct: 90, color: "#00D4FF" },
];

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function About() {
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [imgErr, setImgErr] = [false, () => {}];

  return (
    <section
      id="about"
      ref={ref}
      className="section-pad relative overflow-hidden"
      style={{ background: "linear-gradient(180deg, #050508 0%, #080810 100%)" }}
    >
      {/* BG glows */}
      <div className="absolute inset-0 cinema-grid opacity-20 pointer-events-none" />
      <div className="absolute pointer-events-none rounded-full"
        style={{ width: 700, height: 700, top: "-20%", right: "-15%",
          background: "radial-gradient(circle, rgba(255,107,0,0.12), transparent 60%)", filter: "blur(100px)" }} />
      <div className="absolute pointer-events-none rounded-full"
        style={{ width: 500, height: 500, bottom: "-10%", left: "-10%",
          background: "radial-gradient(circle, rgba(0,212,255,0.08), transparent 65%)", filter: "blur(80px)" }} />

      <div className="wrap">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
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
            About Me
          </div>
          <h2 style={{ fontSize: "clamp(2.2rem, 5vw, 3.25rem)", lineHeight: 1.15 }}>
            <span style={{ color: "#F0F0F5" }}>Crafting </span>
            <span className="g-text">Intelligent</span>
            <br />
            <span style={{ color: "#F0F0F5" }}>Solutions</span>
          </h2>
          <p className="mt-4 mx-auto"
            style={{ fontSize: "1rem", color: "#A0A0B8", maxWidth: 520, lineHeight: 1.8 }}>
            Where cutting-edge AI meets elegant engineering — building systems that scale and generate real business value.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-14 xl:gap-20 items-start">

          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.65, delay: 0.1, ease }}
          >
            {/* Bio card */}
            <div className="mb-8 p-6 rounded-2xl"
              style={{
                background: "rgba(15,15,26,0.8)",
                border: "1px solid rgba(255,107,0,0.12)",
                boxShadow: "0 4px 32px rgba(0,0,0,0.4)",
                backdropFilter: "blur(16px)",
              }}>
              {/* Top bar */}
              <div className="flex items-center gap-3 mb-5 pb-5"
                style={{ borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
                <div style={{
                  width: 4, height: 44, borderRadius: 4, flexShrink: 0,
                  background: "linear-gradient(180deg, #FF6B00, #00D4FF)",
                }} />
                <div>
                  <p style={{ fontSize: "1rem", fontWeight: 800, color: "#F0F0F5", lineHeight: 1.3 }}>
                    Muhammad Aqib
                  </p>
                  <p style={{ fontSize: "0.78rem", color: "#FF6B00", fontWeight: 600 }}>
                    Full Stack & AI Automation Engineer · Pakistan
                  </p>
                </div>
              </div>

              {/* Facts */}
              <div style={{ display: "flex", flexDirection: "column", gap: "0.65rem" }}>
                {facts.map(({ icon, text }) => (
                  <div key={text} style={{ display: "flex", alignItems: "flex-start", gap: "0.75rem" }}>
                    <span style={{ fontSize: "0.9rem", flexShrink: 0, marginTop: "0.1rem" }}>{icon}</span>
                    <p style={{ fontSize: "0.84rem", color: "#A0A0B8", lineHeight: 1.65, margin: 0 }}>{text}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Highlight cards */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              {highlights.map(({ icon, title, sub, color }, i) => (
                <motion.div
                  key={title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.3 + i * 0.08, duration: 0.5, ease }}
                  whileHover={{ y: -4, boxShadow: `0 12px 32px ${color}20` }}
                  style={{
                    padding: "1.25rem",
                    background: "rgba(15,15,26,0.8)",
                    border: `1px solid ${color}18`,
                    borderRadius: "1.25rem",
                    position: "relative",
                    overflow: "hidden",
                    backdropFilter: "blur(12px)",
                    transition: "all 0.3s cubic-bezier(0.22,1,0.36,1)",
                    cursor: "default",
                  }}
                >
                  <div style={{
                    position: "absolute", top: 0, left: 0, right: 0, height: "2px",
                    background: `linear-gradient(90deg, ${color}, transparent)`,
                  }} />
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center text-lg mb-3"
                    style={{ background: `${color}12`, border: `1px solid ${color}22` }}>
                    {icon}
                  </div>
                  <div className="font-bold text-sm mb-1" style={{ color: "#F0F0F5" }}>{title}</div>
                  <div className="text-xs" style={{ color: "#505068" }}>{sub}</div>
                </motion.div>
              ))}
            </div>

            {/* CTA */}
            <motion.a
              href="/resume.pdf"
              download
              whileHover={{ scale: 1.03, boxShadow: "0 8px 40px rgba(255,107,0,0.4)" }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-3 font-black text-sm text-black rounded-2xl"
              style={{
                padding: "0.9rem 2rem",
                background: "linear-gradient(135deg, #FF6B00, #FF8C00)",
                boxShadow: "0 4px 24px rgba(255,107,0,0.35)",
              }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                <polyline points="7 10 12 15 17 10"/>
                <line x1="12" y1="15" x2="12" y2="3"/>
              </svg>
              Download Resume
            </motion.a>
          </motion.div>

          {/* Right — Skill bars */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.65, delay: 0.2, ease }}
          >
            <div className="rounded-3xl overflow-hidden"
              style={{
                background: "rgba(15,15,26,0.8)",
                border: "1px solid rgba(255,255,255,0.06)",
                boxShadow: "0 8px 48px rgba(0,0,0,0.5)",
                backdropFilter: "blur(16px)",
              }}>

              {/* Card header */}
              <div style={{
                padding: "1.5rem 1.75rem",
                borderBottom: "1px solid rgba(255,255,255,0.05)",
                background: "linear-gradient(135deg, rgba(255,107,0,0.05), rgba(0,212,255,0.03))",
              }}>
                <div className="flex items-center gap-3">
                  <div style={{
                    width: 4, height: 28, borderRadius: 4, flexShrink: 0,
                    background: "linear-gradient(180deg, #FF6B00, #00D4FF)",
                  }} />
                  <div>
                    <h3 className="font-bold text-base" style={{ color: "#F0F0F5" }}>Core Competencies</h3>
                    <p className="text-xs mt-0.5" style={{ color: "#505068" }}>Technical proficiency overview</p>
                  </div>
                </div>
              </div>

              {/* Skills */}
              <div style={{ padding: "1.5rem 1.75rem" }}>
                <div className="space-y-5">
                  {skills.map((s, i) => (
                    <motion.div
                      key={s.name}
                      initial={{ opacity: 0, x: 20 }}
                      animate={inView ? { opacity: 1, x: 0 } : {}}
                      transition={{ delay: 0.4 + i * 0.08, duration: 0.5, ease }}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-semibold" style={{ color: "#A0A0B8" }}>
                          {s.name}
                        </span>
                        <motion.span
                          initial={{ opacity: 0 }}
                          animate={inView ? { opacity: 1 } : {}}
                          transition={{ delay: 0.6 + i * 0.08 }}
                          className="text-xs font-black"
                          style={{ color: s.color }}
                        >
                          {s.pct}%
                        </motion.span>
                      </div>

                      {/* Track */}
                      <div className="relative rounded-full overflow-hidden"
                        style={{ height: "4px", background: "rgba(255,255,255,0.05)" }}>
                        <motion.div
                          initial={{ width: 0 }}
                          animate={inView ? { width: `${s.pct}%` } : { width: 0 }}
                          transition={{ duration: 1.4, delay: 0.45 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                          className="absolute top-0 left-0 h-full rounded-full"
                          style={{
                            background: `linear-gradient(90deg, ${s.color}99, ${s.color})`,
                            boxShadow: `0 0 8px ${s.color}50`,
                          }}
                        />
                        {/* Shimmer */}
                        <motion.div
                          animate={inView ? { left: ["-20%", "120%"] } : {}}
                          transition={{ duration: 1.6, delay: 0.9 + i * 0.1, ease: "easeInOut" }}
                          className="absolute top-0 h-full w-10 rounded-full"
                          style={{
                            left: "-20%",
                            background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent)",
                          }}
                        />
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Footer */}
                <div className="mt-6 pt-5" style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}>
                  <div className="flex items-center justify-between">
                    <span className="text-xs" style={{ color: "#505068" }}>3+ years hands-on experience</span>
                    <div className="flex items-center gap-1.5">
                      <span style={{
                        width: 8, height: 8, borderRadius: "50%", background: "#00FF78",
                        boxShadow: "0 0 8px #00FF78", display: "inline-block",
                        animation: "pulse-glow 2s ease-in-out infinite",
                      }} />
                      <span className="text-xs font-bold" style={{ color: "#00FF78" }}>Active</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Stats row */}
            <div className="mt-5 grid grid-cols-3 rounded-2xl overflow-hidden"
              style={{ border: "1px solid rgba(255,255,255,0.05)", background: "rgba(15,15,26,0.8)" }}>
              {[
                { val: "20+", label: "Projects",   color: "#FF6B00" },
                { val: "3+",  label: "Yrs Exp",    color: "#00D4FF" },
                { val: "100%",label: "Satisfaction",color: "#FF8C00" },
              ].map((s, i) => (
                <div key={s.label} style={{
                  padding: "1.25rem 1rem", textAlign: "center",
                  borderRight: i < 2 ? "1px solid rgba(255,255,255,0.05)" : "none",
                }}>
                  <div style={{
                    fontSize: "clamp(1.3rem, 3vw, 1.65rem)", fontWeight: 900,
                    color: s.color, lineHeight: 1,
                    textShadow: `0 0 20px ${s.color}60`,
                  }}>
                    {s.val}
                  </div>
                  <div style={{
                    fontSize: "0.65rem", color: "#505068", fontWeight: 600,
                    letterSpacing: "0.06em", marginTop: "0.35rem", textTransform: "uppercase",
                  }}>
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
