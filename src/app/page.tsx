"use client";
import dynamic from "next/dynamic";

const CinematicWorld = dynamic(
  () => import("@/components/three/CinematicWorld"),
  {
    ssr: false,
    loading: () => (
      <div style={{
        width: "100vw", height: "100vh", background: "#050508",
        display: "flex", flexDirection: "column",
        alignItems: "center", justifyContent: "center", gap: "1.5rem",
      }}>
        <div style={{
          width: 72, height: 72, borderRadius: "1rem",
          background: "linear-gradient(135deg,#FF6B00,#FF8C00)",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontWeight: 900, fontSize: "1.1rem", color: "#000",
          boxShadow: "0 0 40px rgba(255,107,0,0.6)",
        }}>MA</div>
        <div style={{ width: 220 }}>
          <div style={{ height: 2, background: "rgba(255,255,255,0.08)", borderRadius: 999, overflow: "hidden" }}>
            <div style={{
              height: "100%", width: "100%",
              background: "linear-gradient(90deg,#FF6B00,#FF8C00,#00D4FF)",
              borderRadius: 999,
              animation: "load 1.8s ease-in-out infinite",
            }} />
          </div>
          <div style={{ marginTop: "0.75rem", textAlign: "center", fontSize: "0.6rem", color: "#505068", fontWeight: 700, letterSpacing: "0.2em" }}>
            LOADING 3D ENVIRONMENT…
          </div>
        </div>
        <style>{`
          @keyframes load {
            0%   { transform: translateX(-100%); }
            100% { transform: translateX(100%); }
          }
        `}</style>
      </div>
    ),
  }
);

export default function Home() {
  return <CinematicWorld />;
}
