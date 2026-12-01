"use client";
import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { services } from "@/lib/utils";

const serviceAccents = [
  { color: "#FF6B00", tag: "AI & ML" },
  { color: "#00D4FF", tag: "Automation" },
  { color: "#FF8C00", tag: "Full Stack" },
  { color: "#00D4FF", tag: "LLM" },
  { color: "#FF6B00", tag: "Voice AI" },
  { color: "#00D4FF", tag: "Data" },
];

export default function Services() {
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <section
      id="services"
      ref={ref}
      className="section-pad relative overflow-hidden"
      style={{ background: "linear-gradient(180deg, #080810 0%, #050508 100%)" }}
    >
      <div className="absolute inset-0 cinema-grid opacity-20 pointer-events-none" />
      <div className="absolute pointer-events-none rounded-full"
        style={{ width: 700, height: 700, bottom: "-20%", left: "-15%",
          background: "radial-gradient(circle, rgba(0,212,255,0.08), transparent 65%)", filter: "blur(90px)" }} />
      <div className="absolute pointer-events-none rounded-full"
        style={{ width: 500, height: 500, top: "-10%", right: "-5%",
          background: "radial-gradient(circle, rgba(255,107,0,0.09), transparent 65%)", filter: "blur(80px)" }} />

      <div className="wrap">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.65 }}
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
            What I Do
          </div>
          <h2 style={{ fontSize: "clamp(2.2rem, 5vw, 3.25rem)", lineHeight: 1.15 }}>
            <span style={{ color: "#F0F0F5" }}>AI-Powered </span>
            <span className="g-text">Services</span>
          </h2>
          <p className="mt-4 mx-auto"
            style={{ fontSize: "1rem", color: "#A0A0B8", maxWidth: 500, lineHeight: 1.8 }}>
            End-to-end solutions — from intelligent autonomous agents to production-grade SaaS platforms
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((s, i) => {
            const acc = serviceAccents[i % serviceAccents.length];
            const isHov = hovered === i;
            return (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 40 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.55, delay: i * 0.09 }}
                onMouseEnter={() => setHovered(i)}
                onMouseLeave={() => setHovered(null)}
                onClick={() => window.open(`https://wa.me/923375013984?text=${encodeURIComponent(`Hi Aqib! I'm interested in your ${s.title} service.`)}`, "_blank")}
                style={{
                  position: "relative", overflow: "hidden",
                  borderRadius: "1.5rem", padding: "1.75rem",
                  background: isHov ? "rgba(18,18,30,0.95)" : "rgba(15,15,26,0.8)",
                  border: isHov ? `1px solid ${acc.color}35` : "1px solid rgba(255,255,255,0.06)",
                  boxShadow: isHov ? `0 20px 60px rgba(0,0,0,0.5), 0 0 60px ${acc.color}10` : "0 4px 24px rgba(0,0,0,0.3)",
                  transform: isHov ? "translateY(-6px)" : "translateY(0)",
                  transition: "all 0.4s cubic-bezier(0.22,1,0.36,1)",
                  cursor: "pointer",
                  backdropFilter: "blur(16px)",
                }}
              >
                {/* Top glow line */}
                <div style={{
                  position: "absolute", top: 0, left: 0, right: 0, height: "2px",
                  background: `linear-gradient(90deg, transparent 5%, ${acc.color} 50%, transparent 95%)`,
                  opacity: isHov ? 1 : 0.4, transition: "opacity 0.4s",
                }} />

                {/* BG tint */}
                <div style={{
                  position: "absolute", inset: 0, borderRadius: "inherit",
                  background: `radial-gradient(ellipse at top left, ${acc.color}08, transparent 60%)`,
                  opacity: isHov ? 1 : 0, transition: "opacity 0.4s", pointerEvents: "none",
                }} />

                {/* Icon */}
                <div style={{
                  width: 52, height: 52, borderRadius: "1rem",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: "1.6rem", marginBottom: "1.25rem",
                  background: `${acc.color}10`, border: `1px solid ${acc.color}22`,
                  boxShadow: isHov ? `0 4px 20px ${acc.color}25` : "none",
                  transform: isHov ? "scale(1.08)" : "scale(1)",
                  transition: "all 0.35s cubic-bezier(0.22,1,0.36,1)",
                  position: "relative",
                }}>
                  {s.icon}
                </div>

                {/* Tag */}
                <div style={{
                  position: "absolute", top: "1.25rem", right: "1.25rem",
                  padding: "0.2rem 0.6rem", borderRadius: "999px",
                  background: `${acc.color}10`, border: `1px solid ${acc.color}20`,
                  fontSize: "0.6rem", fontWeight: 700, color: acc.color, letterSpacing: "0.08em",
                }}>
                  {acc.tag}
                </div>

                <h3 style={{ fontSize: "1.05rem", fontWeight: 800, color: "#F0F0F5", marginBottom: "0.625rem", lineHeight: 1.3 }}>
                  {s.title}
                </h3>
                <p style={{ fontSize: "0.84rem", color: "#A0A0B8", lineHeight: 1.75, marginBottom: "1.25rem" }}>
                  {s.desc}
                </p>

                <div style={{
                  display: "flex", alignItems: "center", gap: "0.4rem",
                  fontSize: "0.78rem", fontWeight: 700,
                  color: isHov ? acc.color : "#505068",
                  transition: "color 0.25s",
                }}>
                  Discuss this service
                  <svg width="13" height="13" viewBox="0 0 14 14" fill="none"
                    style={{ transform: isHov ? "translateX(3px)" : "translateX(0)", transition: "transform 0.25s" }}>
                    <path d="M3 7h8M8 4l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.7 }}
          className="text-center mt-14"
        >
          <div style={{ height: "1px", background: "linear-gradient(90deg, transparent, rgba(255,107,0,0.3), transparent)", marginBottom: "2.5rem" }} />
          <p style={{ fontSize: "0.875rem", color: "#A0A0B8", marginBottom: "1.25rem" }}>
            Need something custom? Let&apos;s discuss your exact requirements.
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
            Discuss Your Project
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M3 7h8M8 4l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
