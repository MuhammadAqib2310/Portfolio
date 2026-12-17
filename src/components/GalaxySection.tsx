"use client";
import { Suspense } from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";

const GalaxyScene = dynamic(() => import("./GalaxyScene"), {
  ssr: false,
  loading: () => (
    <div style={{
      width: "100%", height: "100%",
      display: "flex", alignItems: "center", justifyContent: "center",
      background: "#02020A",
      flexDirection: "column", gap: "1rem",
    }}>
      <div style={{
        width: 60, height: 60, borderRadius: "50%",
        background: "linear-gradient(135deg,#00C6FF,#7B2FFF)",
        display: "flex", alignItems: "center", justifyContent: "center",
        fontWeight: 900, fontSize: "0.9rem", color: "#fff",
        animation: "pulse-glow 2s ease-in-out infinite",
      }}>MA</div>
      <div style={{ fontSize: "0.65rem", color: "#3D4870", letterSpacing: "0.2em", fontWeight: 700 }}>
        LOADING UNIVERSE…
      </div>
    </div>
  ),
});

export default function GalaxySection() {
  return (
    <section
      id="galaxy"
      style={{
        width: "100%",
        height: "100vh",
        position: "relative",
        background: "#02020A",
        overflow: "hidden",
      }}
    >
      {/* Full screen galaxy */}
      <div style={{ position: "absolute", inset: 0 }}>
        <Suspense fallback={null}>
          <GalaxyScene />
        </Suspense>
      </div>

      {/* Scroll to explore */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        style={{
          position: "absolute", bottom: "2rem", left: "50%",
          transform: "translateX(-50%)",
          display: "flex", flexDirection: "column", alignItems: "center", gap: "0.5rem",
          zIndex: 30, pointerEvents: "none",
        }}
      >
        <span style={{ fontSize: "0.55rem", letterSpacing: "0.22em", color: "rgba(0,198,255,0.4)", fontWeight: 700 }}>
          SCROLL FOR FULL DETAILS
        </span>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.6, repeat: Infinity }}
          style={{ width: 1, height: 28, background: "linear-gradient(to bottom,#00C6FF,transparent)" }}
        />
      </motion.div>
    </section>
  );
}
