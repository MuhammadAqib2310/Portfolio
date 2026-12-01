"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&";
const taglines = ["AI AUTOMATION", "FULL STACK DEV", "AI AGENTS", "SAAS BUILDER"];

export default function LoadingScreen() {
  const [loading,  setLoading]  = useState(true);
  const [progress, setProgress] = useState(0);
  const [tagIdx,   setTagIdx]   = useState(0);
  const [scramble, setScramble] = useState("M.AQIB");

  useEffect(() => {
    const target = "M.AQIB";
    let frame = 0;
    const total = target.length * 5;
    const tick = () => {
      const chars = target.split("").map((ch, i) => {
        if (ch === ".") return ".";
        if (frame >= (i / target.length) * total * 1.3) return ch;
        return CHARS[Math.floor(Math.random() * CHARS.length)];
      });
      setScramble(chars.join(""));
      frame++;
      if (frame < total * 1.3) setTimeout(tick, 35);
      else setScramble(target);
    };
    const t = setTimeout(tick, 200);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const wt = setInterval(() => setTagIdx(i => (i + 1) % taglines.length), 480);
    const pt = setInterval(() => {
      setProgress(p => {
        const next = p + Math.random() * 12 + 3;
        if (next >= 100) {
          clearInterval(pt); clearInterval(wt);
          setTimeout(() => setLoading(false), 500);
          return 100;
        }
        return next;
      });
    }, 70);
    return () => { clearInterval(wt); clearInterval(pt); };
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.03 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[99999] flex flex-col items-center justify-center overflow-hidden"
          style={{ background: "#050508" }}
        >
          {/* Cinematic grid */}
          <div className="absolute inset-0 cinema-grid opacity-40" />

          {/* Orange orb top-left */}
          <div className="absolute pointer-events-none anim-aurora"
            style={{ width: 600, height: 600, top: "-10%", left: "-10%",
              background: "radial-gradient(circle, rgba(255,107,0,0.18) 0%, transparent 60%)",
              filter: "blur(80px)" }} />

          {/* Blue orb bottom-right */}
          <div className="absolute pointer-events-none"
            style={{ width: 500, height: 500, bottom: "-10%", right: "-10%",
              background: "radial-gradient(circle, rgba(0,212,255,0.14) 0%, transparent 60%)",
              filter: "blur(80px)",
              animation: "aurora 20s ease-in-out infinite reverse" }} />

          {/* Scan line */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            <div style={{
              position: "absolute", left: 0, right: 0, height: "2px",
              background: "linear-gradient(90deg, transparent, rgba(255,107,0,0.4), transparent)",
              animation: "scan-line 3s linear infinite",
            }} />
          </div>

          {/* Center content */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0, y: 40 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="text-center relative z-10 flex flex-col items-center"
            style={{ marginBottom: "3rem" }}
          >
            {/* Logo mark */}
            <motion.div
              animate={{
                boxShadow: [
                  "0 0 20px rgba(255,107,0,0.3), 0 0 40px rgba(255,107,0,0.1)",
                  "0 0 40px rgba(255,107,0,0.6), 0 0 80px rgba(255,107,0,0.2)",
                  "0 0 20px rgba(255,107,0,0.3), 0 0 40px rgba(255,107,0,0.1)",
                ]
              }}
              transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
              className="w-20 h-20 rounded-2xl flex items-center justify-center font-black text-black mx-auto mb-8 relative overflow-hidden"
              style={{ background: "linear-gradient(135deg, #FF6B00, #FF8C00)", fontSize: "1.1rem" }}
            >
              <div className="absolute inset-0" style={{
                background: "linear-gradient(135deg, transparent 40%, rgba(255,255,255,0.15) 50%, transparent 60%)",
                animation: "shimmer 2s ease-in-out infinite",
              }} />
              <span style={{ position: "relative", zIndex: 1 }}>MA</span>
            </motion.div>

            {/* Scramble name */}
            <div style={{
              fontSize: "clamp(2.8rem, 8vw, 4rem)",
              fontWeight: 900,
              letterSpacing: "-0.02em",
              fontFamily: "var(--font-space-grotesk, sans-serif)",
              fontVariantNumeric: "tabular-nums",
              marginBottom: "0.5rem",
            }}>
              <span style={{
                background: "linear-gradient(135deg, #FF6B00 0%, #FF8C00 50%, #00D4FF 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}>
                {scramble}
              </span>
            </div>

            {/* Rotating tagline */}
            <AnimatePresence mode="wait">
              <motion.p
                key={tagIdx}
                initial={{ opacity: 0, y: 8, filter: "blur(4px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -8, filter: "blur(4px)" }}
                transition={{ duration: 0.25 }}
                style={{
                  fontSize: "0.65rem",
                  letterSpacing: "0.3em",
                  fontWeight: 700,
                  color: "#FF6B00",
                  textTransform: "uppercase",
                }}
              >
                {taglines[tagIdx]}
              </motion.p>
            </AnimatePresence>
          </motion.div>

          {/* Progress bar */}
          <div style={{ width: "clamp(200px, 36vw, 300px)", position: "relative", zIndex: 10 }}>
            {/* Bar track */}
            <div className="relative rounded-full overflow-hidden mb-3"
              style={{ height: "2px", background: "rgba(255,255,255,0.08)" }}>
              <motion.div
                className="absolute top-0 left-0 h-full rounded-full"
                style={{
                  width: `${Math.min(progress, 100)}%`,
                  background: "linear-gradient(90deg, #FF6B00, #FF8C00, #00D4FF)",
                  boxShadow: "0 0 10px rgba(255,107,0,0.6)",
                  transition: "width 0.07s linear",
                }}
              />
              {/* Shimmer on bar */}
              <motion.div
                className="absolute top-0 h-full w-16 rounded-full"
                animate={{ left: ["-15%", "115%"] }}
                transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
                style={{ background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent)" }}
              />
            </div>

            <div className="flex justify-between items-center">
              <span style={{ fontSize: "0.6rem", color: "#505068", fontWeight: 600, letterSpacing: "0.15em" }}>
                INITIALIZING
              </span>
              <span style={{
                fontSize: "0.72rem", fontWeight: 900,
                color: progress === 100 ? "#FF6B00" : "#A0A0B8",
                fontVariantNumeric: "tabular-nums",
                transition: "color 0.3s",
              }}>
                {Math.min(Math.round(progress), 100)}%
              </span>
            </div>
          </div>

          {/* Bottom label */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.3 }}
            transition={{ delay: 1 }}
            style={{
              position: "absolute", bottom: "2rem",
              fontSize: "0.6rem", color: "#505068",
              letterSpacing: "0.25em", fontWeight: 600,
            }}
          >
            BUILDING INTELLIGENT DIGITAL EXPERIENCES
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
