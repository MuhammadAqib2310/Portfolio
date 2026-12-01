"use client";
import { useState } from "react";
import dynamic from "next/dynamic";

/* Load 3D world client-side only (Three.js needs browser) */
const CinematicWorld = dynamic(
  () => import("@/components/three/CinematicWorld"),
  {
    ssr: false,
    loading: () => (
      <div
        style={{
          width: "100vw", height: "100vh",
          background: "#050508",
          display: "flex", flexDirection: "column",
          alignItems: "center", justifyContent: "center",
          gap: "1.5rem",
        }}
      >
        {/* Logo */}
        <div style={{
          width: 72, height: 72, borderRadius: "1rem",
          background: "linear-gradient(135deg,#FF6B00,#FF8C00)",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontWeight: 900, fontSize: "1.1rem", color: "#000",
          boxShadow: "0 0 32px rgba(255,107,0,0.5)",
          animation: "pulse-glow 2s ease-in-out infinite",
        }}>
          MA
        </div>

        {/* Loading bar */}
        <div style={{ width: 220, position: "relative" }}>
          <div style={{
            height: 2, background: "rgba(255,255,255,0.08)",
            borderRadius: 999, overflow: "hidden",
          }}>
            <div style={{
              height: "100%", width: "60%",
              background: "linear-gradient(90deg,#FF6B00,#00D4FF)",
              borderRadius: 999,
              animation: "shimmer 1.4s ease-in-out infinite",
            }} />
          </div>
          <div style={{
            marginTop: "0.75rem", textAlign: "center",
            fontSize: "0.65rem", color: "#505068",
            fontWeight: 700, letterSpacing: "0.2em",
          }}>
            INITIALIZING 3D ENVIRONMENT…
          </div>
        </div>

        <style>{`
          @keyframes shimmer {
            0%   { transform: translateX(-100%); width: 60%; }
            50%  { width: 80%; }
            100% { transform: translateX(200%); width: 60%; }
          }
          @keyframes pulse-glow {
            0%,100% { box-shadow: 0 0 20px rgba(255,107,0,0.4); }
            50%     { box-shadow: 0 0 48px rgba(255,107,0,0.9); }
          }
        `}</style>
      </div>
    ),
  }
);

/* Classic portfolio kept accessible via a toggle */
const Navbar        = dynamic(() => import("@/components/Navbar"),        { ssr: false });
const Hero          = dynamic(() => import("@/components/Hero"),          { ssr: false });
const About         = dynamic(() => import("@/components/About"),         { ssr: false });
const TechStack     = dynamic(() => import("@/components/TechStack"),     { ssr: false });
const Services      = dynamic(() => import("@/components/Services"),      { ssr: false });
const WhyMe         = dynamic(() => import("@/components/WhyMe"),         { ssr: false });
const Projects      = dynamic(() => import("@/components/Projects"),      { ssr: false });
const Process       = dynamic(() => import("@/components/Process"),       { ssr: false });
const Experience    = dynamic(() => import("@/components/Experience"),    { ssr: false });
const Pricing       = dynamic(() => import("@/components/Pricing"),       { ssr: false });
const Testimonials  = dynamic(() => import("@/components/Testimonials"),  { ssr: false });
const Contact       = dynamic(() => import("@/components/Contact"),       { ssr: false });
const Footer        = dynamic(() => import("@/components/Footer"),        { ssr: false });
const SocialProof   = dynamic(() => import("@/components/SocialProof"),   { ssr: false });
const Cursor        = dynamic(() => import("@/components/Cursor"),        { ssr: false });
const LoadingScreen = dynamic(() => import("@/components/LoadingScreen"), { ssr: false });
const SmoothScroll  = dynamic(() => import("@/components/SmoothScroll"),  { ssr: false });
const FloatingWhatsApp = dynamic(() => import("@/components/FloatingWhatsApp"), { ssr: false });
const ScrollProgress   = dynamic(() => import("@/components/ScrollProgress"),   { ssr: false });

export default function Home() {
  const [mode,       setMode]       = useState<"3d" | "classic">("3d");
  const [isTerminal, setIsTerminal] = useState(true);

  return (
    <>
      {/* Mode toggle — always visible */}
      <div
        style={{
          position: "fixed",
          bottom: "1.5rem",
          left: "1.5rem",
          zIndex: 9999,
          display: "flex",
          gap: "0.5rem",
        }}
      >
        {(["3d", "classic"] as const).map(m => (
          <button
            key={m}
            onClick={() => setMode(m)}
            style={{
              padding: "0.45rem 0.9rem",
              borderRadius: "999px",
              background: mode === m ? "rgba(255,107,0,0.2)" : "rgba(5,5,8,0.7)",
              border: `1px solid ${mode === m ? "rgba(255,107,0,0.5)" : "rgba(255,255,255,0.08)"}`,
              color: mode === m ? "#FF6B00" : "#505068",
              fontSize: "0.62rem",
              fontWeight: 700,
              letterSpacing: "0.1em",
              cursor: "none",
              textTransform: "uppercase",
              backdropFilter: "blur(8px)",
              transition: "all 0.3s",
            }}
          >
            {m === "3d" ? "⬡ 3D World" : "≡ Classic"}
          </button>
        ))}
      </div>

      {/* ── 3D World ── */}
      {mode === "3d" && <CinematicWorld />}

      {/* ── Classic Portfolio ── */}
      {mode === "classic" && (
        <>
          <SmoothScroll />
          <LoadingScreen />
          <Cursor />
          <FloatingWhatsApp />
          <ScrollProgress />

          <div style={{ visibility: isTerminal ? "hidden" : "visible", pointerEvents: isTerminal ? "none" : "auto" }}>
            <Navbar />
          </div>

          <main>
            <Hero onTerminalChange={setIsTerminal} />
            <SocialProof />
            <About />
            <TechStack />
            <Services />
            <WhyMe />
            <Projects />
            <Process />
            <Experience />
            <Pricing />
            <Testimonials />
            <Contact />
          </main>
          <Footer />
        </>
      )}
    </>
  );
}
