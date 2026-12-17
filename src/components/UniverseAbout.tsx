"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

const highlights = [
  { icon: "🧠", label: "AI-Native",    desc: "LLMs, Agents, Automation",   color: "#00C6FF" },
  { icon: "🚀", label: "Ships Fast",   desc: "MVP to production in weeks", color: "#7B2FFF" },
  { icon: "⚡", label: "Full Stack",   desc: "Frontend to Backend",        color: "#00FFF0" },
  { icon: "🎯", label: "Problem Solver", desc: "First-principles thinking",color: "#00C6FF" },
];

const facts = [
  { icon: "🎓", text: "BS Computer Science — MNS University of Agriculture Multan (2022–2026)" },
  { icon: "⚡", text: "React, Next.js, Node.js, Python & FastAPI — production-ready SaaS & AI apps" },
  { icon: "🤖", text: "Claude, Gemini & OpenAI API integration into scalable backend systems" },
  { icon: "📡", text: "IT Intern at News Channel & SEO Intern at GAO Tech (2026)" },
  { icon: "🌍", text: "AI-driven CRM, lead-generation SaaS & automation for global clients" },
];

const ease = [0.22,1,0.36,1] as const;

export default function UniverseAbout() {
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [imgErr, setImgErr] = [false, () => {}];

  return (
    <section id="about" ref={ref} className="section-pad relative overflow-hidden"
      style={{ background: "linear-gradient(180deg, var(--bg-void) 0%, var(--bg-deep) 100%)" }}>
      <div className="space-grid" style={{ position: "absolute", inset: 0, opacity: 0.3, pointerEvents: "none" }} />
      <div style={{ position: "absolute", pointerEvents: "none", borderRadius: "50%", width: 600, height: 600, top: "-20%", right: "-10%", background: "radial-gradient(circle, rgba(123,47,255,0.08), transparent 65%)", filter: "blur(80px)" }} />
      <div style={{ position: "absolute", pointerEvents: "none", borderRadius: "50%", width: 400, height: 400, bottom: "-10%", left: "-5%", background: "radial-gradient(circle, rgba(0,198,255,0.07), transparent 65%)", filter: "blur(70px)" }} />

      <div className="wrap">
        <motion.div initial={{ opacity:0, y:28 }} animate={inView?{opacity:1,y:0}:{}} transition={{ duration:0.65, ease }} className="text-center mb-16">
          <div className="sec-label">About Me</div>
          <h2 style={{ fontSize: "clamp(2.2rem,5vw,3.25rem)", lineHeight: 1.15 }}>
            <span style={{ color: "var(--text-primary)" }}>Crafting </span>
            <span className="g-text">Intelligent</span>
            <br />
            <span style={{ color: "var(--text-primary)" }}>Solutions</span>
          </h2>
          <p style={{ fontSize: "1rem", color: "var(--text-secondary)", maxWidth: 520, margin: "1rem auto 0", lineHeight: 1.8 }}>
            Where cutting-edge AI meets elegant engineering — building systems that scale and generate real business value.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-14 xl:gap-20 items-start">
          {/* Left */}
          <motion.div initial={{ opacity:0, x:-40 }} animate={inView?{opacity:1,x:0}:{}} transition={{ duration:0.65, delay:0.1, ease }}>

            {/* Avatar + Bio card */}
            <div className="glass-blue" style={{ padding: "1.75rem", borderRadius: "1.5rem", marginBottom: "1.5rem" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "1.25rem", marginBottom: "1.25rem", paddingBottom: "1.25rem", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
                {/* Avatar */}
                <div style={{ width: 72, height: 72, borderRadius: "50%", overflow: "hidden", flexShrink: 0, border: "2px solid rgba(0,198,255,0.3)", boxShadow: "0 0 24px rgba(0,198,255,0.2)" }}>
                  <Image src="/avatar.jpg" alt="Muhammad Aqib" width={72} height={72} style={{ objectFit: "cover", objectPosition: "top" }} onError={() => {}} priority />
                </div>
                <div>
                  <div style={{ fontSize: "1rem", fontWeight: 800, color: "var(--text-primary)", lineHeight: 1.3 }}>Muhammad Aqib</div>
                  <div style={{ fontSize: "0.78rem", color: "#00C6FF", fontWeight: 600 }}>AI Automation Engineer · Full Stack Developer</div>
                  <div style={{ fontSize: "0.68rem", color: "var(--text-muted)", marginTop: "0.2rem" }}>📍 Pakistan · Available Worldwide</div>
                </div>
              </div>
              {facts.map(({ icon, text }) => (
                <div key={text} style={{ display: "flex", gap: "0.75rem", marginBottom: "0.65rem" }}>
                  <span style={{ fontSize: "0.9rem", flexShrink: 0, marginTop: "0.1rem" }}>{icon}</span>
                  <p style={{ fontSize: "0.84rem", color: "var(--text-secondary)", lineHeight: 1.65, margin: 0 }}>{text}</p>
                </div>
              ))}
            </div>

            {/* Highlight cards */}
            <div className="grid grid-cols-2 gap-3 mb-6">
              {highlights.map(({ icon, label, desc, color }, i) => (
                <motion.div key={label} initial={{ opacity:0, y:20 }} animate={inView?{opacity:1,y:0}:{}} transition={{ delay:0.3+i*0.08, duration:0.5, ease }} whileHover={{ y:-4 }}
                  style={{ padding: "1.1rem", background: "rgba(8,8,24,0.8)", border: `1px solid ${color}18`, borderRadius: "1rem", backdropFilter: "blur(12px)", position: "relative", overflow: "hidden" }}>
                  <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "2px", background: `linear-gradient(90deg,${color},transparent)` }} />
                  <div style={{ width: 36, height: 36, borderRadius: "0.6rem", background: `${color}12`, border: `1px solid ${color}22`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.1rem", marginBottom: "0.65rem" }}>{icon}</div>
                  <div style={{ fontWeight: 800, fontSize: "0.85rem", color: "var(--text-primary)", marginBottom: "0.2rem" }}>{label}</div>
                  <div style={{ fontSize: "0.72rem", color: "var(--text-muted)" }}>{desc}</div>
                </motion.div>
              ))}
            </div>

            <motion.a href="/resume.pdf" download whileHover={{ scale:1.03 }} whileTap={{ scale:0.97 }}
              style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", padding: "0.875rem 2rem", borderRadius: "0.875rem", background: "linear-gradient(135deg,#00C6FF,#00FFF0)", color: "#000", fontWeight: 800, fontSize: "0.88rem", textDecoration: "none", boxShadow: "0 4px 24px rgba(0,198,255,0.35)" }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>
              </svg>
              Download Resume
            </motion.a>
          </motion.div>

          {/* Right — services overview */}
          <motion.div initial={{ opacity:0, x:40 }} animate={inView?{opacity:1,x:0}:{}} transition={{ duration:0.65, delay:0.2, ease }}>
            <div className="glass-violet" style={{ borderRadius: "1.5rem", overflow: "hidden", marginBottom: "1.25rem" }}>
              <div style={{ padding: "1.25rem 1.5rem", borderBottom: "1px solid rgba(255,255,255,0.05)", background: "linear-gradient(135deg,rgba(123,47,255,0.08),transparent)" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
                  <div style={{ width: 4, height: 24, borderRadius: 4, background: "linear-gradient(180deg,#00C6FF,#7B2FFF)" }} />
                  <div>
                    <div style={{ fontSize: "0.9rem", fontWeight: 800, color: "var(--text-primary)" }}>What I Build</div>
                    <div style={{ fontSize: "0.68rem", color: "var(--text-muted)", marginTop: "0.1rem" }}>Core service offerings</div>
                  </div>
                </div>
              </div>
              <div style={{ padding: "1.25rem 1.5rem" }}>
                {[
                  { icon: "🤖", title: "AI Agents & Automation", color: "#00C6FF" },
                  { icon: "🚀", title: "SaaS Platform Development", color: "#7B2FFF" },
                  { icon: "⚡", title: "Full Stack Web Applications", color: "#00FFF0" },
                  { icon: "🧠", title: "LLM Integration & AI Products", color: "#00C6FF" },
                  { icon: "📊", title: "Data Engineering & Analytics", color: "#7B2FFF" },
                ].map((s, i) => (
                  <motion.div key={s.title} initial={{ opacity:0, x:16 }} animate={inView?{opacity:1,x:0}:{}} transition={{ delay:0.4+i*0.07, duration:0.4 }}
                    style={{ display: "flex", alignItems: "center", gap: "0.75rem", padding: "0.6rem 0.75rem", borderRadius: "0.6rem", marginBottom: "0.4rem", background: `${s.color}06`, border: `1px solid ${s.color}10` }}>
                    <span style={{ fontSize: "1rem" }}>{s.icon}</span>
                    <span style={{ fontSize: "0.82rem", fontWeight: 600, color: "var(--text-secondary)" }}>{s.title}</span>
                    <div style={{ marginLeft: "auto", width: 6, height: 6, borderRadius: "50%", background: s.color, opacity: 0.7 }} />
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Stats */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "0.75rem" }}>
              {[
                { val: "20+", label: "Projects",    color: "#00C6FF" },
                { val: "3+",  label: "Years Exp",   color: "#7B2FFF" },
                { val: "100%",label: "Satisfaction", color: "#00FFF0" },
              ].map(s => (
                <div key={s.label} style={{ padding: "1.1rem 0.75rem", textAlign: "center", background: "rgba(8,8,24,0.8)", border: `1px solid ${s.color}15`, borderRadius: "1rem", backdropFilter: "blur(12px)" }}>
                  <div style={{ fontSize: "1.5rem", fontWeight: 900, color: s.color, lineHeight: 1, textShadow: `0 0 20px ${s.color}60` }}>{s.val}</div>
                  <div style={{ fontSize: "0.62rem", color: "var(--text-muted)", fontWeight: 600, letterSpacing: "0.06em", marginTop: "0.3rem" }}>{s.label}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
