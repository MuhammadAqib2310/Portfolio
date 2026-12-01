"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const steps = [
  {
    icon: "🖱️",
    title: "Move Your Mouse",
    desc: "Camera follows your cursor — explore the space naturally.",
    hint: "Try moving your mouse around",
  },
  {
    icon: "📺",
    title: "Click The Screens",
    desc: "6 project screens surround you. Click any screen to open project details.",
    hint: "Each screen = one project",
  },
  {
    icon: "🖱️",
    title: "Scroll To Switch Scenes",
    desc: "Scroll down to enter the Portal. Scroll up to return to Command Center.",
    hint: "Two immersive scenes await",
  },
  {
    icon: "⬡",
    title: "Scene Buttons",
    desc: "Use Command / Portal buttons on the bottom-right to switch scenes instantly.",
    hint: "Bottom-right corner",
  },
];

export default function OnboardingOverlay({ onDone }: { onDone: () => void }) {
  const [step, setStep]       = useState(0);
  const [visible, setVisible] = useState(true);

  const next = () => {
    if (step < steps.length - 1) {
      setStep(s => s + 1);
    } else {
      setVisible(false);
      setTimeout(onDone, 500);
    }
  };

  const skip = () => {
    setVisible(false);
    setTimeout(onDone, 300);
  };

  /* Auto-advance after 5s */
  useEffect(() => {
    const t = setTimeout(next, 5000);
    return () => clearTimeout(t);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          style={{
            position: "fixed", inset: 0, zIndex: 100,
            display: "flex", alignItems: "center", justifyContent: "center",
            background: "rgba(5,5,8,0.75)",
            backdropFilter: "blur(6px)",
          }}
          onClick={next}
        >
          {/* Corner borders */}
          {[
            { top: "1.5rem",  left: "1.5rem",  borderTop: "2px solid #FF6B00", borderLeft:  "2px solid #FF6B00" },
            { top: "1.5rem",  right: "1.5rem", borderTop: "2px solid #FF6B00", borderRight: "2px solid #FF6B00" },
            { bottom: "1.5rem", left: "1.5rem",  borderBottom: "2px solid #FF6B00", borderLeft:  "2px solid #FF6B00" },
            { bottom: "1.5rem", right: "1.5rem", borderBottom: "2px solid #FF6B00", borderRight: "2px solid #FF6B00" },
          ].map((s, i) => (
            <div key={i} style={{ position: "fixed", width: 32, height: 32, ...s }} />
          ))}

          {/* Card */}
          <motion.div
            key={step}
            initial={{ opacity: 0, y: 24, scale: 0.95 }}
            animate={{ opacity: 1, y: 0,  scale: 1 }}
            exit={{ opacity: 0, y: -16, scale: 0.97 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            onClick={e => e.stopPropagation()}
            style={{
              width: "min(90vw, 480px)",
              background: "rgba(10,10,20,0.95)",
              border: "1px solid rgba(255,107,0,0.35)",
              borderRadius: "1.5rem",
              overflow: "hidden",
              boxShadow: "0 32px 80px rgba(255,107,0,0.15)",
            }}
          >
            {/* Top bar */}
            <div style={{
              height: 3,
              background: "linear-gradient(90deg,#FF6B00,#FF8C00,#00D4FF)",
            }} />

            <div style={{ padding: "2rem" }}>
              {/* Step indicators */}
              <div style={{ display: "flex", gap: "0.4rem", marginBottom: "1.75rem" }}>
                {steps.map((_, i) => (
                  <div key={i} style={{
                    flex: 1, height: 3, borderRadius: 999,
                    background: i <= step
                      ? "linear-gradient(90deg,#FF6B00,#FF8C00)"
                      : "rgba(255,255,255,0.08)",
                    transition: "background 0.4s",
                  }} />
                ))}
              </div>

              {/* Icon */}
              <div style={{
                width: 64, height: 64, borderRadius: "1rem",
                background: "rgba(255,107,0,0.1)",
                border: "1px solid rgba(255,107,0,0.3)",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: "2rem", marginBottom: "1.25rem",
                boxShadow: "0 0 24px rgba(255,107,0,0.2)",
              }}>
                {steps[step].icon}
              </div>

              {/* Step count */}
              <div style={{
                fontSize: "0.6rem", fontWeight: 700, letterSpacing: "0.2em",
                color: "#FF6B00", marginBottom: "0.5rem",
              }}>
                STEP {step + 1} OF {steps.length}
              </div>

              {/* Title */}
              <h2 style={{
                fontSize: "1.4rem", fontWeight: 900, color: "#F0F0F5",
                marginBottom: "0.75rem", lineHeight: 1.2,
              }}>
                {steps[step].title}
              </h2>

              {/* Desc */}
              <p style={{
                fontSize: "0.9rem", color: "#A0A0B8",
                lineHeight: 1.75, marginBottom: "0.75rem",
              }}>
                {steps[step].desc}
              </p>

              {/* Hint */}
              <div style={{
                display: "inline-flex", alignItems: "center", gap: "0.4rem",
                padding: "0.3rem 0.75rem", borderRadius: "999px",
                background: "rgba(0,212,255,0.08)",
                border: "1px solid rgba(0,212,255,0.2)",
                fontSize: "0.72rem", color: "#00D4FF", fontWeight: 600,
                marginBottom: "1.75rem",
              }}>
                💡 {steps[step].hint}
              </div>

              {/* Buttons */}
              <div style={{ display: "flex", gap: "0.75rem" }}>
                <button
                  onClick={next}
                  style={{
                    flex: 1, padding: "0.75rem",
                    borderRadius: "0.75rem",
                    background: "linear-gradient(135deg,#FF6B00,#FF8C00)",
                    color: "#000", fontWeight: 800, fontSize: "0.875rem",
                    border: "none", cursor: "none",
                  }}
                >
                  {step < steps.length - 1 ? "Next →" : "Let's Go! 🚀"}
                </button>
                <button
                  onClick={skip}
                  style={{
                    padding: "0.75rem 1.25rem",
                    borderRadius: "0.75rem",
                    background: "rgba(255,255,255,0.04)",
                    border: "1px solid rgba(255,255,255,0.08)",
                    color: "#505068", fontWeight: 600, fontSize: "0.875rem",
                    cursor: "none",
                  }}
                >
                  Skip
                </button>
              </div>

              {/* Click anywhere hint */}
              <p style={{
                textAlign: "center", marginTop: "1rem",
                fontSize: "0.65rem", color: "#505068",
                letterSpacing: "0.1em",
              }}>
                CLICK ANYWHERE OR WAIT TO CONTINUE
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
