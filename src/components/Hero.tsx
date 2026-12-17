"use client";
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import dynamic from "next/dynamic";
import MagneticButton from "@/components/MagneticButton";
import CountUp from "@/components/CountUp";
import TextScramble from "@/components/TextScramble";

const ParticleField = dynamic(() => import("@/components/ParticleField"), { ssr: false });
const TerminalHero  = dynamic(() => import("@/components/TerminalHero"),  { ssr: false });

const roles = [
  "AI Automation Engineer",
  "Full Stack Developer",
  "AI Agent Builder",
  "SaaS Developer",
];
const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.11, delayChildren: 0.3 } },
};
const item = {
  hidden: { opacity: 0, y: 32 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.75, ease } },
};

/* Floating tech badge data */
const techBadges = [
  { label: "OpenAI", emoji: "🧠", delay: 0 },
  { label: "React",  emoji: "⚛️", delay: 0.3 },
  { label: "Python", emoji: "🐍", delay: 0.6 },
  { label: "Next.js",emoji: "▲",  delay: 0.9 },
];

export default function Hero({ onTerminalChange }: { onTerminalChange?: (v: boolean) => void }) {
  const roleRef     = useRef<HTMLSpanElement>(null);
  const indexRef    = useRef(0);
  const charRef     = useRef(0);
  const deletingRef = useRef(false);
  const [imgError,  setImgError]  = useState(false);
  const [mode,      setMode]      = useState<"terminal" | "visual">("visual");
  const [revealed,  setRevealed]  = useState(true);

  // Tell parent navbar is visible from start
  useEffect(() => {
    onTerminalChange?.(false);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleExitTerminal = () => {
    setMode("visual");
    onTerminalChange?.(false);
    setTimeout(() => setRevealed(true), 120);
  };

  /* Typewriter — starts immediately since visual mode is default */
  useEffect(() => {
    if (mode !== "visual") return;
    const type = () => {
      const el = roleRef.current;
      if (!el) return;
      const word = roles[indexRef.current];
      if (!deletingRef.current) {
        el.textContent = word.slice(0, ++charRef.current);
        if (charRef.current === word.length) {
          deletingRef.current = true;
          setTimeout(type, 2000);
          return;
        }
      } else {
        el.textContent = word.slice(0, --charRef.current);
        if (charRef.current === 0) {
          deletingRef.current = false;
          indexRef.current = (indexRef.current + 1) % roles.length;
        }
      }
      setTimeout(type, deletingRef.current ? 48 : 85);
    };
    const t = setTimeout(type, 500);
    return () => clearTimeout(t);
  }, [mode]);

  return (
    <>
      {/* Terminal Mode */}
      <AnimatePresence>
        {mode === "terminal" && (
          <TerminalHero key="terminal" onExit={handleExitTerminal} />
        )}
      </AnimatePresence>

      {/* Visual Mode */}
      <AnimatePresence mode="wait">
        {mode === "visual" && (
          <motion.section
            key="visual-hero"
            id="hero"
            initial={{ opacity: 0, scale: 0.98, filter: "blur(16px)" }}
            animate={{
              opacity:  revealed ? 1 : 0,
              scale:    revealed ? 1 : 0.98,
              filter:   revealed ? "blur(0px)" : "blur(16px)",
            }}
            transition={{ duration: 1.1, ease }}
            className="relative min-h-screen flex items-center overflow-hidden"
            style={{ background: "#050508" }}
          >
            {/* ── Deep space background ── */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
              {/* Cinema grid */}
              <div className="absolute inset-0 cinema-grid opacity-30" />

              {/* Orange fire orb — left */}
              <div className="absolute rounded-full anim-aurora pointer-events-none"
                style={{
                  width: "min(900px,120vw)", height: "min(900px,120vw)",
                  top: "-30%", left: "-25%",
                  background: "radial-gradient(circle, rgba(255,107,0,0.18) 0%, rgba(255,60,0,0.08) 40%, transparent 65%)",
                  filter: "blur(80px)",
                }}
              />
              {/* Blue neon orb — right */}
              <div className="absolute rounded-full pointer-events-none"
                style={{
                  width: "min(700px,90vw)", height: "min(700px,90vw)",
                  bottom: "-20%", right: "-15%",
                  background: "radial-gradient(circle, rgba(0,212,255,0.14) 0%, transparent 60%)",
                  filter: "blur(80px)",
                  animation: "aurora 22s ease-in-out infinite reverse",
                }}
              />
              {/* Center subtle glow */}
              <div className="absolute rounded-full pointer-events-none"
                style={{
                  width: "min(500px,60vw)", height: "min(500px,60vw)",
                  top: "30%", left: "40%",
                  background: "radial-gradient(circle, rgba(255,107,0,0.07) 0%, transparent 65%)",
                  filter: "blur(60px)",
                  animation: "aurora 16s ease-in-out infinite",
                }}
              />
              {/* Scan line */}
              <div className="absolute inset-0 overflow-hidden pointer-events-none" style={{ zIndex: 1 }}>
                <div style={{
                  position: "absolute", left: 0, right: 0, height: "1px",
                  background: "linear-gradient(90deg, transparent 10%, rgba(255,107,0,0.2) 50%, transparent 90%)",
                  animation: "scan-line 8s linear infinite",
                  opacity: 0.6,
                }} />
              </div>
            </div>

            <ParticleField />

            {/* Back to Terminal */}
            <motion.button
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.4 }}
              onClick={() => {
                setRevealed(false);
                setTimeout(() => { setMode("terminal"); onTerminalChange?.(true); }, 300);
              }}
              className="absolute top-24 right-6 z-50 flex items-center gap-2 text-xs font-bold transition-all duration-200"
              style={{
                padding: "0.4rem 1rem", borderRadius: "999px",
                background: "rgba(255,107,0,0.08)",
                border: "1px solid rgba(255,107,0,0.2)",
                color: "#FF6B00",
                fontFamily: "'Courier New', monospace",
                letterSpacing: "0.05em",
              }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLButtonElement).style.background = "rgba(255,107,0,0.15)";
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLButtonElement).style.background = "rgba(255,107,0,0.08)";
              }}
            >
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <rect x="0.5" y="0.5" width="11" height="11" rx="1.5" stroke="currentColor" strokeWidth="1"/>
                <path d="M2 4l2 1.5L2 7M5.5 7h2.5" stroke="currentColor" strokeWidth="1" strokeLinecap="round"/>
              </svg>
              &gt;_ Terminal
            </motion.button>

            {/* ── Main content ── */}
            <div className="wrap relative z-10" style={{ paddingTop: "7rem", paddingBottom: "5rem" }}>
              <div className="flex flex-col lg:flex-row items-center justify-between gap-10 lg:gap-16">

                {/* Left side */}
                <motion.div
                  variants={stagger}
                  initial="hidden"
                  animate={revealed ? "show" : "hidden"}
                  className="flex-1 w-full text-center lg:text-left"
                  style={{ maxWidth: 640 }}
                >
                  {/* Availability badge */}
                  <motion.div variants={item}>
                    <div className="inline-flex items-center gap-2.5 mb-8 font-semibold"
                      style={{
                        padding: "0.45rem 1.1rem", borderRadius: "999px", fontSize: "0.78rem",
                        background: "rgba(255,107,0,0.08)",
                        border: "1px solid rgba(255,107,0,0.25)",
                        color: "#FF8C00", letterSpacing: "0.02em",
                      }}>
                      <span className="w-2 h-2 rounded-full flex-shrink-0 anim-pulse-orange"
                        style={{ background: "#FF6B00" }} />
                      Available for Projects
                    </div>
                  </motion.div>

                  {/* Main heading */}
                  <motion.h1
                    variants={item}
                    style={{
                      fontSize: "clamp(2.6rem, 6vw, 5rem)",
                      lineHeight: 1.05,
                      marginBottom: "1.5rem",
                      color: "#F0F0F5",
                    }}
                  >
                    Building{" "}
                    <TextScramble
                      text="Intelligent"
                      className="g-text"
                      trigger={revealed}
                      delay={400}
                      speed={28}
                    />
                    <br />
                    <span>Digital </span>
                    <TextScramble
                      text="Experiences"
                      className="g-text-blue"
                      trigger={revealed}
                      delay={700}
                      speed={28}
                    />
                  </motion.h1>

                  {/* Typewriter role */}
                  <motion.div
                    variants={item}
                    className="flex items-center justify-center lg:justify-start gap-1 mb-6"
                    style={{
                      fontSize: "clamp(1rem, 2.5vw, 1.3rem)",
                      color: "#A0A0B8",
                      minHeight: "2.2rem",
                      fontWeight: 500,
                    }}
                  >
                    <span>I&apos;m a&nbsp;</span>
                    <span ref={roleRef} className="g-text font-bold" />
                    <span
                      style={{
                        color: "#FF6B00", fontSize: "1.1em", marginLeft: "1px",
                        animation: "blink 1s ease-in-out infinite",
                      }}
                    >|</span>
                  </motion.div>

                  {/* Description */}
                  <motion.p
                    variants={item}
                    style={{
                      fontSize: "0.95rem",
                      color: "#A0A0B8",
                      lineHeight: 1.8,
                      marginBottom: "2.5rem",
                      maxWidth: "520px",
                    }}
                    className="mx-auto lg:mx-0"
                  >
                    Specializing in AI Agents, SaaS Platforms, Workflow Automation,
                    and Modern Web Applications. Turning complex ideas into elegant,
                    scalable solutions that generate real revenue.
                  </motion.p>

                  {/* Stats */}
                  <motion.div
                    variants={item}
                    className="flex justify-center lg:justify-start gap-10 mb-10"
                  >
                    {[
                      { end: 20,  suffix: "+", label: "Projects Done" },
                      { end: 3,   suffix: "+", label: "Years Exp." },
                      { end: 100, suffix: "%", label: "Client Satisfaction" },
                    ].map(({ end, suffix, label }) => (
                      <div key={label} className="text-center lg:text-left">
                        <div className="font-extrabold g-text"
                          style={{ fontSize: "clamp(1.6rem, 4vw, 2.2rem)", lineHeight: 1 }}>
                          <CountUp end={end} suffix={suffix} duration={2000} />
                        </div>
                        <div style={{
                          fontSize: "0.68rem", color: "#505068",
                          marginTop: "0.4rem", fontWeight: 600, letterSpacing: "0.06em",
                        }}>
                          {label}
                        </div>
                      </div>
                    ))}
                  </motion.div>

                  {/* CTAs */}
                  <motion.div
                    variants={item}
                    className="flex flex-col sm:flex-row flex-wrap justify-center lg:justify-start gap-3"
                  >
                    <MagneticButton
                      onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
                      className="font-black text-black text-sm rounded-2xl w-full sm:w-auto justify-center"
                      style={{
                        padding: "0.9rem 2.2rem",
                        background: "linear-gradient(135deg, #FF6B00, #FF8C00)",
                        boxShadow: "0 4px 32px rgba(255,107,0,0.4)",
                      }}
                    >
                      Explore My Work →
                    </MagneticButton>
                    <MagneticButton
                      onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
                      className="font-bold text-sm rounded-2xl w-full sm:w-auto justify-center"
                      style={{
                        padding: "0.9rem 2.2rem",
                        background: "rgba(255,107,0,0.06)",
                        border: "1px solid rgba(255,107,0,0.3)",
                        color: "#FF6B00",
                      }}
                    >
                      Let&apos;s Work Together
                    </MagneticButton>
                    <MagneticButton
                      href="/resume.pdf"
                      download
                      className="font-bold text-sm rounded-2xl flex items-center gap-2 w-full sm:w-auto justify-center"
                      style={{
                        padding: "0.9rem 2.2rem",
                        border: "1px solid rgba(0,212,255,0.3)",
                        color: "#00D4FF",
                        background: "rgba(0,212,255,0.05)",
                      }}
                    >
                      ↓ Resume
                    </MagneticButton>
                  </motion.div>
                </motion.div>

                {/* Right: Photo + floating elements */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.8, y: 20 }}
                  animate={revealed ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.8, y: 20 }}
                  transition={{ duration: 1, delay: 0.5, ease }}
                  className="flex-shrink-0 relative flex justify-center"
                  style={{ padding: "0 24px", marginTop: "2rem" }}
                >
                  {/* Orange glow behind photo */}
                  <div className="absolute inset-0 pointer-events-none"
                    style={{
                      background: "radial-gradient(circle, rgba(255,107,0,0.25) 0%, rgba(0,212,255,0.08) 45%, transparent 70%)",
                      filter: "blur(50px)",
                      transform: "scale(1.6)",
                    }}
                  />

                  {/* Outer spinning ring — orange */}
                  <div className="absolute anim-spin-slow pointer-events-none"
                    style={{
                      inset: "-20px", borderRadius: "50%",
                      background: "conic-gradient(from 0deg, #FF6B00 0%, transparent 30%, #00D4FF 60%, transparent 85%, #FF6B00 100%)",
                      WebkitMask: "radial-gradient(farthest-side, transparent calc(100% - 2px), black calc(100% - 2px))",
                      mask: "radial-gradient(farthest-side, transparent calc(100% - 2px), black calc(100% - 2px))",
                    }}
                  />

                  {/* Inner counter-spinning ring — blue */}
                  <div className="absolute anim-spin-reverse pointer-events-none"
                    style={{
                      inset: "-6px", borderRadius: "50%",
                      background: "conic-gradient(from 0deg, #00D4FF 0%, transparent 40%, #FF6B00 70%, transparent 90%, #00D4FF 100%)",
                      WebkitMask: "radial-gradient(farthest-side, transparent calc(100% - 1.5px), black calc(100% - 1.5px))",
                      mask: "radial-gradient(farthest-side, transparent calc(100% - 1.5px), black calc(100% - 1.5px))",
                      opacity: 0.5,
                    }}
                  />

                  {/* Photo */}
                  <div className="relative rounded-full overflow-hidden"
                    style={{
                      width: "clamp(170px, 55vw, 290px)",
                      height: "clamp(170px, 55vw, 290px)",
                      border: "2px solid rgba(255,107,0,0.3)",
                      boxShadow: "0 0 0 1px rgba(0,212,255,0.1), 0 0 60px rgba(255,107,0,0.15), inset 0 0 40px rgba(255,107,0,0.05)",
                    }}
                  >
                    {imgError ? (
                      <div className="absolute inset-0 flex items-center justify-center font-black select-none"
                        style={{
                          fontSize: "clamp(3rem,8vw,5rem)",
                          background: "linear-gradient(135deg, rgba(255,107,0,0.15), rgba(0,212,255,0.08))",
                          color: "#FF6B00",
                        }}>
                        MA
                      </div>
                    ) : (
                      <Image
                        src="/avatar.jpg"
                        alt="Muhammad Aqib — AI Engineer"
                        fill
                        className="object-cover object-top"
                        priority
                        onError={() => setImgError(true)}
                      />
                    )}
                  </div>

                  {/* Floating badge — AI */}
                  <motion.div
                    animate={{ y: [-8, 8, -8] }}
                    transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute whitespace-nowrap font-bold text-xs hidden sm:flex items-center gap-1.5"
                    style={{
                      left: -8, top: "24%",
                      padding: "0.5rem 0.875rem", borderRadius: "0.875rem",
                      background: "rgba(255,107,0,0.1)",
                      border: "1px solid rgba(255,107,0,0.3)",
                      color: "#FF8C00",
                      backdropFilter: "blur(16px)",
                      boxShadow: "0 4px 20px rgba(255,107,0,0.2)",
                    }}
                  >
                    🤖 AI Specialist
                  </motion.div>

                  {/* Floating badge — Full Stack */}
                  <motion.div
                    animate={{ y: [8, -8, 8] }}
                    transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute whitespace-nowrap font-bold text-xs hidden sm:flex items-center gap-1.5"
                    style={{
                      right: -8, bottom: "28%",
                      padding: "0.5rem 0.875rem", borderRadius: "0.875rem",
                      background: "rgba(0,212,255,0.08)",
                      border: "1px solid rgba(0,212,255,0.25)",
                      color: "#00D4FF",
                      backdropFilter: "blur(16px)",
                      boxShadow: "0 4px 20px rgba(0,212,255,0.15)",
                    }}
                  >
                    ⚡ Full Stack
                  </motion.div>

                  {/* Open to work */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.5 }}
                    className="absolute whitespace-nowrap font-bold text-xs flex items-center gap-2"
                    style={{
                      bottom: "-30px", left: "50%", transform: "translateX(-50%)",
                      padding: "0.4rem 1rem", borderRadius: "999px",
                      background: "rgba(0,255,120,0.08)",
                      border: "1px solid rgba(0,255,120,0.25)",
                      color: "#00FF78",
                    }}
                  >
                    <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#00FF78",
                      display: "inline-block", animation: "pulse-glow 2s ease-in-out infinite" }} />
                    Open to Work
                  </motion.div>

                  {/* Floating tech pills — orbiting */}
                  {techBadges.map((badge, bi) => {
                    const angles = [0, 90, 180, 270];
                    const angle = (angles[bi] * Math.PI) / 180;
                    const radius = 165;
                    const x = Math.cos(angle) * radius;
                    const y = Math.sin(angle) * radius;
                    return (
                      <motion.div
                        key={badge.label}
                        className="absolute hidden lg:flex items-center gap-1 text-xs font-bold"
                        style={{
                          left: `calc(50% + ${x}px)`,
                          top: `calc(50% + ${y}px)`,
                          transform: "translate(-50%, -50%)",
                          padding: "0.25rem 0.6rem",
                          borderRadius: "999px",
                          background: "rgba(10,10,20,0.9)",
                          border: "1px solid rgba(255,107,0,0.2)",
                          color: "#A0A0B8",
                          backdropFilter: "blur(12px)",
                          pointerEvents: "none",
                        }}
                        animate={{ y: [0, -6, 0] }}
                        transition={{
                          duration: 3 + bi * 0.5,
                          repeat: Infinity,
                          ease: "easeInOut",
                          delay: badge.delay,
                        }}
                      >
                        <span>{badge.emoji}</span>
                        {badge.label}
                      </motion.div>
                    );
                  })}
                </motion.div>
              </div>
            </div>

            {/* Scroll indicator */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: revealed ? 1 : 0 }}
              transition={{ delay: 2.5 }}
              className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
            >
              <span style={{ fontSize: "0.6rem", letterSpacing: "0.22em", color: "#505068", fontWeight: 600 }}>
                SCROLL
              </span>
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 1.6, repeat: Infinity }}
                style={{
                  width: "1px", height: "36px",
                  background: "linear-gradient(to bottom, #FF6B00, transparent)",
                  borderRadius: "1px",
                  boxShadow: "0 0 6px rgba(255,107,0,0.5)",
                }}
              />
            </motion.div>
          </motion.section>
        )}
      </AnimatePresence>
    </>
  );
}
