"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";

const links = [
  { id: "home",     label: "HOME" },
  { id: "about",    label: "ABOUT" },
  { id: "projects", label: "PROJECTS" },
  { id: "skills",   label: "SKILLS" },
  { id: "journey",  label: "JOURNEY" },
  { id: "contact",  label: "CONTACT" },
];

export default function UniverseNav() {
  const [scrolled, setScrolled] = useState(false);
  const [active,   setActive]   = useState("home");
  const [open,     setOpen]     = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 60);
      const scrollY = window.scrollY + 140;
      for (let i = links.length - 1; i >= 0; i--) {
        const el = document.getElementById(links[i].id);
        if (el && el.offsetTop <= scrollY) { setActive(links[i].id); break; }
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (window.innerWidth >= 768) setOpen(false);
  });

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setOpen(false); setActive(id);
  };

  return (
    <>
      {/* Progress bar */}
      <motion.div
        className="fixed top-0 left-0 h-[2px] z-[1001] origin-left w-full"
        style={{
          background: "linear-gradient(90deg, #7B2FFF, #00C6FF, #00FFF0)",
          scaleX,
          boxShadow: "0 0 10px rgba(0,198,255,0.6)",
        }}
      />

      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.22,1,0.36,1] }}
        className="fixed top-4 left-1/2 z-[1000] -translate-x-1/2"
        style={{ width: "min(96vw, 1100px)" }}
      >
        <div
          style={{
            display: "flex", alignItems: "center", justifyContent: "space-between",
            padding: "0.75rem 1.5rem",
            background: scrolled ? "rgba(2,2,15,0.95)" : "rgba(4,4,20,0.6)",
            backdropFilter: "blur(32px)", WebkitBackdropFilter: "blur(32px)",
            border: `1px solid ${scrolled ? "rgba(0,198,255,0.2)" : "rgba(255,255,255,0.05)"}`,
            borderRadius: "1.25rem",
            boxShadow: scrolled ? "0 8px 48px rgba(0,0,0,0.6), 0 0 60px rgba(0,198,255,0.05)" : "0 4px 24px rgba(0,0,0,0.3)",
            transition: "all 0.5s",
          }}
        >
          {/* Logo */}
          <button
            onClick={() => scrollTo("home")}
            style={{ display: "flex", alignItems: "center", gap: "0.75rem", background: "none", border: "none" }}
          >
            <div style={{
              width: 36, height: 36, borderRadius: "0.6rem",
              background: "linear-gradient(135deg, #00C6FF, #7B2FFF)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontWeight: 900, fontSize: "0.8rem", color: "#fff",
              boxShadow: "0 4px 16px rgba(0,198,255,0.4)",
              letterSpacing: "-0.02em",
            }}>
              MA
            </div>
            <div>
              <div style={{
                fontSize: "1.05rem", fontWeight: 800, color: "#F0F2FF",
                fontFamily: "var(--font-space-grotesk)",
                letterSpacing: "-0.03em",
              }}>
                M<span style={{ color: "#00C6FF" }}>.</span>Aqib
              </div>
              <div style={{ fontSize: "0.52rem", color: "var(--text-muted)", letterSpacing: "0.14em", fontWeight: 600 }}>
                DIGITAL UNIVERSE
              </div>
            </div>
          </button>

          {/* Desktop links */}
          <div className="hidden md:flex items-center" style={{ gap: "0.15rem" }}>
            {links.map(l => {
              const isActive = active === l.id;
              return (
                <button
                  key={l.id}
                  onClick={() => scrollTo(l.id)}
                  style={{
                    position: "relative", padding: "0.45rem 0.9rem",
                    borderRadius: "0.75rem", border: "none", background: "none",
                    fontSize: "0.72rem", fontWeight: 700, letterSpacing: "0.08em",
                    color: isActive ? "#00C6FF" : "var(--text-secondary)",
                    transition: "color 0.2s",
                  }}
                  onMouseEnter={e => { if (!isActive) (e.currentTarget as HTMLButtonElement).style.color = "#F0F2FF"; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.color = isActive ? "#00C6FF" : "var(--text-secondary)"; }}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-pill"
                      style={{
                        position: "absolute", inset: 0, borderRadius: "0.75rem",
                        background: "rgba(0,198,255,0.1)",
                        border: "1px solid rgba(0,198,255,0.2)",
                      }}
                      transition={{ type: "spring", bounce: 0.2, duration: 0.4 }}
                    />
                  )}
                  <span style={{ position: "relative", zIndex: 1 }}>{l.label}</span>
                </button>
              );
            })}
          </div>

          {/* CTA + hamburger */}
          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
            <motion.button
              onClick={() => scrollTo("contact")}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="hidden md:flex"
              style={{
                padding: "0.55rem 1.3rem", borderRadius: "0.75rem",
                background: "linear-gradient(135deg,#00C6FF,#00FFF0)",
                color: "#000", fontWeight: 800, fontSize: "0.78rem",
                border: "none",
                boxShadow: "0 4px 20px rgba(0,198,255,0.35)",
                display: "flex", alignItems: "center", gap: "0.4rem",
              }}
            >
              Hire Me
              <svg width="11" height="11" viewBox="0 0 12 12" fill="none">
                <path d="M2.5 6h7m-3-3L9.5 6 6.5 9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </motion.button>

            <button
              onClick={() => setOpen(v => !v)}
              className="md:hidden"
              style={{
                width: 38, height: 38, borderRadius: "0.6rem",
                background: open ? "rgba(0,198,255,0.1)" : "rgba(255,255,255,0.04)",
                border: `1px solid ${open ? "rgba(0,198,255,0.3)" : "rgba(255,255,255,0.08)"}`,
                display: "flex", flexDirection: "column", alignItems: "center",
                justifyContent: "center", gap: "5px",
              }}
            >
              {[0,1,2].map(i => (
                <span key={i} style={{
                  display: "block", width: 18, height: 2, borderRadius: 999,
                  background: open ? "#00C6FF" : "var(--text-secondary)",
                  transform: open && i===0 ? "rotate(45deg) translateY(7px)"
                    : open && i===2 ? "rotate(-45deg) translateY(-7px)" : "",
                  opacity: open && i===1 ? 0 : 1,
                  transition: "all 0.3s",
                }} />
              ))}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity:0, y:-10, scale:0.97 }}
              animate={{ opacity:1, y:0,  scale:1 }}
              exit={{ opacity:0, y:-10, scale:0.97 }}
              transition={{ duration:0.2 }}
              style={{
                marginTop: "0.5rem", borderRadius: "1.25rem", overflow: "hidden",
                background: "rgba(4,4,20,0.98)", backdropFilter: "blur(32px)",
                border: "1px solid rgba(0,198,255,0.15)",
                boxShadow: "0 16px 64px rgba(0,0,0,0.6)",
              }}
            >
              {links.map((l,i) => (
                <motion.button
                  key={l.id}
                  initial={{ opacity:0, x:-12 }}
                  animate={{ opacity:1, x:0 }}
                  transition={{ delay: i*0.05 }}
                  onClick={() => scrollTo(l.id)}
                  style={{
                    width: "100%", padding: "0.9rem 1.5rem",
                    display: "flex", alignItems: "center", justifyContent: "space-between",
                    background: "none", border: "none",
                    borderBottom: "1px solid rgba(255,255,255,0.04)",
                    color: "var(--text-secondary)", fontSize: "0.82rem",
                    fontWeight: 700, letterSpacing: "0.08em",
                  }}
                  onMouseEnter={e => { e.currentTarget.style.color = "#00C6FF"; e.currentTarget.style.background = "rgba(0,198,255,0.05)"; }}
                  onMouseLeave={e => { e.currentTarget.style.color = "var(--text-secondary)"; e.currentTarget.style.background = "none"; }}
                >
                  {l.label}
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" style={{ opacity:0.4 }}>
                    <path d="M3 6h6M6 3l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </motion.button>
              ))}
              <div style={{ padding: "0.75rem" }}>
                <button
                  onClick={() => scrollTo("contact")}
                  style={{
                    width: "100%", padding: "0.75rem", borderRadius: "0.75rem",
                    background: "linear-gradient(135deg,#00C6FF,#00FFF0)",
                    color: "#000", fontWeight: 800, fontSize: "0.85rem", border: "none",
                  }}
                >
                  Hire Me →
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </>
  );
}
