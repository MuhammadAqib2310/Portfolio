"use client";
import { motion } from "framer-motion";

const socials = [
  { label: "LinkedIn", href: "https://linkedin.com/in/muhammad-aqib-715397408", icon: "in" },
  { label: "GitHub",   href: "https://github.com/MuhammadAqib2310",             icon: "⌥" },
  { label: "Email",    href: "mailto:aqibm8123@gmail.com",                       icon: "@" },
  { label: "WhatsApp", href: "https://wa.me/923375013984",                       icon: "✉" },
];

const navLinks = [
  { label: "Home",     id: "home" },
  { label: "About",    id: "about" },
  { label: "Projects", id: "projects" },
  { label: "Skills",   id: "skills" },
  { label: "Journey",  id: "journey" },
  { label: "Contact",  id: "contact" },
];

export default function UniverseFooter() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const year = new Date().getFullYear();

  return (
    <footer
      style={{
        background: "var(--bg-void)",
        borderTop: "1px solid rgba(255,255,255,0.04)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Top glow */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: "50%",
          transform: "translateX(-50%)",
          width: "60%",
          height: "1px",
          background: "linear-gradient(90deg, transparent, rgba(0,198,255,0.4), rgba(123,47,255,0.4), transparent)",
        }}
      />

      <div className="wrap" style={{ paddingTop: "3rem", paddingBottom: "2rem" }}>
        {/* Top row */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "2rem",
            justifyContent: "space-between",
            alignItems: "flex-start",
            marginBottom: "2.5rem",
            paddingBottom: "2rem",
            borderBottom: "1px solid rgba(255,255,255,0.04)",
          }}
        >
          {/* Brand */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "0.75rem" }}>
              <div
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: "0.6rem",
                  background: "linear-gradient(135deg,#00C6FF,#7B2FFF)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontWeight: 900,
                  fontSize: "0.8rem",
                  color: "#fff",
                  boxShadow: "0 4px 16px rgba(0,198,255,0.4)",
                }}
              >
                MA
              </div>
              <div>
                <div
                  style={{
                    fontSize: "1.05rem",
                    fontWeight: 800,
                    color: "#F0F2FF",
                    letterSpacing: "-0.03em",
                    lineHeight: 1.1,
                  }}
                >
                  Muhammad{" "}
                  <span
                    style={{
                      background: "linear-gradient(135deg,#00C6FF,#00FFF0)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                    }}
                  >
                    Aqib
                  </span>
                </div>
                <div style={{ fontSize: "0.52rem", color: "var(--text-muted)", letterSpacing: "0.14em", fontWeight: 600 }}>
                  DIGITAL UNIVERSE
                </div>
              </div>
            </div>
            <p style={{ fontSize: "0.78rem", color: "var(--text-muted)", maxWidth: 220, lineHeight: 1.65 }}>
              Building intelligent digital experiences — AI agents, SaaS platforms & automation.
            </p>
          </div>

          {/* Nav links */}
          <div>
            <div
              style={{
                fontSize: "0.6rem",
                fontWeight: 700,
                letterSpacing: "0.14em",
                color: "var(--text-muted)",
                marginBottom: "0.75rem",
              }}
            >
              NAVIGATE
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.4rem" }}>
              {navLinks.map((l) => (
                <button
                  key={l.id}
                  onClick={() => scrollTo(l.id)}
                  style={{
                    background: "none",
                    border: "none",
                    color: "var(--text-secondary)",
                    fontSize: "0.8rem",
                    fontWeight: 600,
                    cursor: "pointer",
                    textAlign: "left",
                    padding: "0.1rem 0",
                    transition: "color 0.2s",
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.color = "#00C6FF"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.color = "var(--text-secondary)"; }}
                >
                  {l.label}
                </button>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <div
              style={{
                fontSize: "0.6rem",
                fontWeight: 700,
                letterSpacing: "0.14em",
                color: "var(--text-muted)",
                marginBottom: "0.75rem",
              }}
            >
              CONNECT
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
              <a
                href="mailto:aqibm8123@gmail.com"
                style={{ fontSize: "0.78rem", color: "var(--text-secondary)", textDecoration: "none", transition: "color 0.2s" }}
                onMouseEnter={(e) => { e.currentTarget.style.color = "#00C6FF"; }}
                onMouseLeave={(e) => { e.currentTarget.style.color = "var(--text-secondary)"; }}
              >
                aqibm8123@gmail.com
              </a>
              <a
                href="https://wa.me/923375013984"
                target="_blank"
                rel="noopener noreferrer"
                style={{ fontSize: "0.78rem", color: "var(--text-secondary)", textDecoration: "none", transition: "color 0.2s" }}
                onMouseEnter={(e) => { e.currentTarget.style.color = "#00FFF0"; }}
                onMouseLeave={(e) => { e.currentTarget.style.color = "var(--text-secondary)"; }}
              >
                +92 337 501 3984
              </a>
              <div style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>📍 Pakistan · Remote Worldwide</div>
            </div>
          </div>
        </div>

        {/* Bottom row */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "1rem",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div style={{ fontSize: "0.72rem", color: "var(--text-muted)" }}>
            © {year} Muhammad Aqib — AQIB · DIGITAL UNIVERSE. All rights reserved.
          </div>

          {/* Social icons */}
          <div style={{ display: "flex", gap: "0.5rem" }}>
            {socials.map((s) => (
              <motion.a
                key={s.label}
                href={s.href}
                target={s.href.startsWith("mailto:") ? undefined : "_blank"}
                rel="noopener noreferrer"
                whileHover={{ scale: 1.15, y: -2 }}
                whileTap={{ scale: 0.9 }}
                title={s.label}
                style={{
                  width: 34,
                  height: 34,
                  borderRadius: "0.6rem",
                  background: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(255,255,255,0.07)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "var(--text-muted)",
                  fontSize: "0.75rem",
                  fontWeight: 900,
                  textDecoration: "none",
                  transition: "all 0.2s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "rgba(0,198,255,0.1)";
                  e.currentTarget.style.borderColor = "rgba(0,198,255,0.3)";
                  e.currentTarget.style.color = "#00C6FF";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "rgba(255,255,255,0.03)";
                  e.currentTarget.style.borderColor = "rgba(255,255,255,0.07)";
                  e.currentTarget.style.color = "var(--text-muted)";
                }}
              >
                {s.icon}
              </motion.a>
            ))}
          </div>

          {/* Back to top */}
          <motion.button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.4rem",
              padding: "0.4rem 0.9rem",
              borderRadius: "0.6rem",
              background: "rgba(0,198,255,0.06)",
              border: "1px solid rgba(0,198,255,0.15)",
              color: "#00C6FF",
              fontSize: "0.7rem",
              fontWeight: 700,
              cursor: "pointer",
              letterSpacing: "0.06em",
            }}
          >
            ↑ TOP
          </motion.button>
        </div>
      </div>
    </footer>
  );
}
