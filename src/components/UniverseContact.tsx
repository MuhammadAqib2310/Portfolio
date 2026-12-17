"use client";
import { useState, useRef, FormEvent } from "react";
import { motion, useInView } from "framer-motion";
import emailjs from "@emailjs/browser";

// Owner: fill in your EmailJS credentials here
const EMAILJS_SERVICE_ID  = "YOUR_SERVICE_ID";
const EMAILJS_TEMPLATE_ID = "YOUR_TEMPLATE_ID";
const EMAILJS_PUBLIC_KEY  = "YOUR_PUBLIC_KEY";

const ease = [0.22, 1, 0.36, 1] as const;

const socials = [
  {
    label: "LinkedIn",
    icon: "in",
    href: "https://linkedin.com/in/muhammad-aqib-715397408",
    color: "#00C6FF",
    desc: "Connect professionally",
  },
  {
    label: "GitHub",
    icon: "⌥",
    href: "https://github.com/MuhammadAqib2310",
    color: "#9B5FFF",
    desc: "View my code",
  },
  {
    label: "WhatsApp",
    icon: "✉",
    href: "https://wa.me/923375013984",
    color: "#00FFF0",
    desc: "Chat instantly",
  },
  {
    label: "Email",
    icon: "@",
    href: "mailto:aqibm8123@gmail.com",
    color: "#7B2FFF",
    desc: "aqibm8123@gmail.com",
  },
];

export default function UniverseContact() {
  const ref = useRef<HTMLElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [copied, setCopied] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    setStatus("sending");
    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name:    form.name,
          from_email:   form.email,
          subject:      form.subject,
          message:      form.message,
          to_name:      "Muhammad Aqib",
          reply_to:     form.email,
        },
        EMAILJS_PUBLIC_KEY
      );
      setStatus("sent");
      setForm({ name: "", email: "", subject: "", message: "" });
      setTimeout(() => setStatus("idle"), 5000);
    } catch {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 4000);
    }
  };

  const copyEmail = () => {
    navigator.clipboard.writeText("aqibm8123@gmail.com").then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    });
  };

  return (
    <section
      id="contact"
      ref={ref}
      className="section-pad relative overflow-hidden"
      style={{ background: "linear-gradient(180deg, var(--bg-void) 0%, var(--bg-deep) 50%, var(--bg-void) 100%)" }}
    >
      {/* BG */}
      <div className="space-grid" style={{ position: "absolute", inset: 0, opacity: 0.2, pointerEvents: "none" }} />
      <div
        style={{
          position: "absolute",
          bottom: "-20%",
          left: "50%",
          transform: "translateX(-50%)",
          width: 800,
          height: 400,
          borderRadius: "50%",
          background: "radial-gradient(ellipse, rgba(0,198,255,0.08) 0%, rgba(123,47,255,0.06) 40%, transparent 70%)",
          filter: "blur(80px)",
          pointerEvents: "none",
        }}
      />

      <div className="wrap" style={{ position: "relative", zIndex: 2 }}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.65, ease }}
          style={{ textAlign: "center", marginBottom: "4rem", maxWidth: 680, margin: "0 auto 4rem" }}
        >
          <div className="sec-label">Contact</div>
          <h2
            style={{
              fontSize: "clamp(1.75rem,4.5vw,2.75rem)",
              lineHeight: 1.15,
              marginBottom: "1rem",
            }}
          >
            <span className="g-text-full">HAVE A PROJECT IN MIND?</span>
            <br />
            <span style={{ color: "var(--text-primary)", fontSize: "clamp(1.5rem,3.5vw,2.25rem)" }}>
              LET&apos;S BUILD SOMETHING AMAZING.
            </span>
          </h2>
          <p style={{ fontSize: "0.95rem", color: "var(--text-secondary)", maxWidth: 460, margin: "0 auto" }}>
            Drop a message below or reach out on any platform. I respond within 24 hours.
          </p>
        </motion.div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%,420px),1fr))",
            gap: "2rem",
            alignItems: "start",
          }}
        >
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.65, delay: 0.1, ease }}
          >
            <div
              style={{
                padding: "2rem",
                borderRadius: "1.5rem",
                background: "rgba(8,8,24,0.85)",
                border: "1px solid rgba(0,198,255,0.12)",
                backdropFilter: "blur(20px)",
                WebkitBackdropFilter: "blur(20px)",
              }}
            >
              <div
                style={{
                  fontSize: "0.75rem",
                  fontWeight: 800,
                  color: "#00C6FF",
                  letterSpacing: "0.14em",
                  marginBottom: "1.5rem",
                  display: "flex",
                  alignItems: "center",
                  gap: "0.5rem",
                }}
              >
                <span
                  style={{
                    width: 6,
                    height: 6,
                    borderRadius: "50%",
                    background: "#00FFF0",
                    boxShadow: "0 0 8px #00FFF0",
                    display: "inline-block",
                    animation: "pulse-glow 2s ease-in-out infinite",
                  }}
                />
                SEND A MESSAGE
              </div>

              <form ref={formRef} onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                {/* Name + Email row */}
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.75rem" }}>
                  {[
                    { name: "name",  placeholder: "Your Name",  type: "text",  required: true },
                    { name: "email", placeholder: "Your Email", type: "email", required: true },
                  ].map((f) => (
                    <input
                      key={f.name}
                      type={f.type}
                      name={f.name}
                      placeholder={f.placeholder}
                      required={f.required}
                      value={form[f.name as keyof typeof form]}
                      onChange={handleChange}
                      style={{
                        padding: "0.75rem 1rem",
                        borderRadius: "0.75rem",
                        background: "rgba(255,255,255,0.03)",
                        border: "1px solid rgba(255,255,255,0.08)",
                        color: "var(--text-primary)",
                        fontSize: "0.85rem",
                        outline: "none",
                        transition: "border-color 0.2s, box-shadow 0.2s",
                        fontFamily: "inherit",
                        width: "100%",
                      }}
                      onFocus={(e) => {
                        e.currentTarget.style.borderColor = "rgba(0,198,255,0.4)";
                        e.currentTarget.style.boxShadow = "0 0 0 3px rgba(0,198,255,0.08)";
                      }}
                      onBlur={(e) => {
                        e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)";
                        e.currentTarget.style.boxShadow = "none";
                      }}
                    />
                  ))}
                </div>

                {/* Subject */}
                <input
                  type="text"
                  name="subject"
                  placeholder="Subject"
                  value={form.subject}
                  onChange={handleChange}
                  style={{
                    padding: "0.75rem 1rem",
                    borderRadius: "0.75rem",
                    background: "rgba(255,255,255,0.03)",
                    border: "1px solid rgba(255,255,255,0.08)",
                    color: "var(--text-primary)",
                    fontSize: "0.85rem",
                    outline: "none",
                    transition: "border-color 0.2s, box-shadow 0.2s",
                    fontFamily: "inherit",
                  }}
                  onFocus={(e) => {
                    e.currentTarget.style.borderColor = "rgba(0,198,255,0.4)";
                    e.currentTarget.style.boxShadow = "0 0 0 3px rgba(0,198,255,0.08)";
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)";
                    e.currentTarget.style.boxShadow = "none";
                  }}
                />

                {/* Message */}
                <textarea
                  name="message"
                  placeholder="Tell me about your project..."
                  required
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  style={{
                    padding: "0.75rem 1rem",
                    borderRadius: "0.75rem",
                    background: "rgba(255,255,255,0.03)",
                    border: "1px solid rgba(255,255,255,0.08)",
                    color: "var(--text-primary)",
                    fontSize: "0.85rem",
                    outline: "none",
                    resize: "vertical",
                    transition: "border-color 0.2s, box-shadow 0.2s",
                    fontFamily: "inherit",
                    lineHeight: 1.65,
                  }}
                  onFocus={(e) => {
                    e.currentTarget.style.borderColor = "rgba(0,198,255,0.4)";
                    e.currentTarget.style.boxShadow = "0 0 0 3px rgba(0,198,255,0.08)";
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)";
                    e.currentTarget.style.boxShadow = "none";
                  }}
                />

                {/* Send button */}
                <motion.button
                  type="submit"
                  disabled={status === "sending" || status === "sent"}
                  whileHover={{ scale: status === "idle" ? 1.03 : 1 }}
                  whileTap={{ scale: status === "idle" ? 0.97 : 1 }}
                  style={{
                    padding: "0.9rem",
                    borderRadius: "0.875rem",
                    background:
                      status === "sent"
                        ? "linear-gradient(135deg,#00FFF0,#00C6FF)"
                        : status === "error"
                        ? "linear-gradient(135deg,#FF2D8B,#7B2FFF)"
                        : "linear-gradient(135deg,#00C6FF,#00FFF0)",
                    color: "#000",
                    fontWeight: 900,
                    fontSize: "0.9rem",
                    border: "none",
                    cursor: status === "idle" ? "pointer" : "default",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "0.5rem",
                    boxShadow: "0 4px 24px rgba(0,198,255,0.35)",
                    letterSpacing: "0.02em",
                    transition: "background 0.3s",
                  }}
                >
                  {status === "sending" && (
                    <>
                      <span
                        style={{
                          width: 14,
                          height: 14,
                          border: "2px solid rgba(0,0,0,0.3)",
                          borderTopColor: "#000",
                          borderRadius: "50%",
                          display: "inline-block",
                          animation: "spin-slow 0.8s linear infinite",
                        }}
                      />
                      Sending...
                    </>
                  )}
                  {status === "sent" && <>✓ Message Sent!</>}
                  {status === "error" && <>✕ Failed — Try Again</>}
                  {status === "idle" && (
                    <>
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <line x1="22" y1="2" x2="11" y2="13" />
                        <polygon points="22 2 15 22 11 13 2 9 22 2" />
                      </svg>
                      Send Message
                    </>
                  )}
                </motion.button>
              </form>
            </div>
          </motion.div>

          {/* Right column — socials + CV */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.65, delay: 0.2, ease }}
            style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}
          >
            {/* Socials */}
            <div
              style={{
                padding: "1.75rem",
                borderRadius: "1.5rem",
                background: "rgba(8,8,24,0.85)",
                border: "1px solid rgba(123,47,255,0.15)",
                backdropFilter: "blur(20px)",
                WebkitBackdropFilter: "blur(20px)",
              }}
            >
              <div
                style={{
                  fontSize: "0.65rem",
                  fontWeight: 700,
                  letterSpacing: "0.14em",
                  color: "var(--text-muted)",
                  marginBottom: "1.25rem",
                }}
              >
                FIND ME ON
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                {socials.map((s) => (
                  <motion.a
                    key={s.label}
                    href={s.href}
                    target={s.href.startsWith("mailto:") ? undefined : "_blank"}
                    rel="noopener noreferrer"
                    whileHover={{ x: 4 }}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "1rem",
                      padding: "0.875rem 1rem",
                      borderRadius: "0.875rem",
                      background: `${s.color}08`,
                      border: `1px solid ${s.color}18`,
                      textDecoration: "none",
                      transition: "all 0.2s",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = `${s.color}15`;
                      e.currentTarget.style.borderColor = `${s.color}35`;
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = `${s.color}08`;
                      e.currentTarget.style.borderColor = `${s.color}18`;
                    }}
                  >
                    <div
                      style={{
                        width: 36,
                        height: 36,
                        borderRadius: "0.6rem",
                        background: `${s.color}18`,
                        border: `1px solid ${s.color}30`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontWeight: 900,
                        fontSize: s.icon.length === 1 ? "0.9rem" : "0.75rem",
                        color: s.color,
                        fontFamily: s.label === "LinkedIn" ? "inherit" : "inherit",
                        flexShrink: 0,
                      }}
                    >
                      {s.icon}
                    </div>
                    <div>
                      <div style={{ fontSize: "0.85rem", fontWeight: 700, color: "var(--text-primary)", lineHeight: 1.2 }}>
                        {s.label}
                      </div>
                      <div style={{ fontSize: "0.7rem", color: "var(--text-muted)" }}>{s.desc}</div>
                    </div>
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 12 12"
                      fill="none"
                      style={{ marginLeft: "auto", color: s.color, opacity: 0.6 }}
                    >
                      <path d="M3 6h6M6 3l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Copy email */}
            <motion.button
              onClick={copyEmail}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              style={{
                width: "100%",
                padding: "1rem",
                borderRadius: "1rem",
                background: copied ? "rgba(0,255,240,0.1)" : "rgba(255,255,255,0.03)",
                border: `1px solid ${copied ? "rgba(0,255,240,0.3)" : "rgba(255,255,255,0.08)"}`,
                color: copied ? "#00FFF0" : "var(--text-secondary)",
                fontSize: "0.82rem",
                fontWeight: 700,
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "0.5rem",
                transition: "all 0.3s",
              }}
            >
              {copied ? (
                <>
                  <span>✓</span> Copied to clipboard!
                </>
              ) : (
                <>
                  <span>⎘</span> Copy email: aqibm8123@gmail.com
                </>
              )}
            </motion.button>

            {/* Download CV */}
            <motion.a
              href="/resume.pdf"
              download
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              style={{
                width: "100%",
                padding: "1rem",
                borderRadius: "1rem",
                background: "linear-gradient(135deg,rgba(123,47,255,0.2),rgba(0,198,255,0.1))",
                border: "1px solid rgba(123,47,255,0.3)",
                color: "var(--text-primary)",
                fontWeight: 800,
                fontSize: "0.88rem",
                textDecoration: "none",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "0.5rem",
                transition: "all 0.3s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "linear-gradient(135deg,rgba(123,47,255,0.3),rgba(0,198,255,0.15))";
                e.currentTarget.style.boxShadow = "0 4px 24px rgba(123,47,255,0.2)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "linear-gradient(135deg,rgba(123,47,255,0.2),rgba(0,198,255,0.1))";
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              Download CV / Resume
            </motion.a>

            {/* Availability info */}
            <div
              style={{
                padding: "1.25rem",
                borderRadius: "1rem",
                background: "rgba(0,255,240,0.04)",
                border: "1px solid rgba(0,255,240,0.15)",
                display: "flex",
                alignItems: "center",
                gap: "0.75rem",
              }}
            >
              <span
                style={{
                  width: 10,
                  height: 10,
                  borderRadius: "50%",
                  background: "#00FFF0",
                  boxShadow: "0 0 10px #00FFF0",
                  flexShrink: 0,
                  animation: "pulse-glow 2s ease-in-out infinite",
                }}
              />
              <div>
                <div style={{ fontSize: "0.78rem", fontWeight: 700, color: "#00FFF0", marginBottom: "0.15rem" }}>
                  Available Now
                </div>
                <div style={{ fontSize: "0.68rem", color: "var(--text-muted)", lineHeight: 1.4 }}>
                  Open to freelance projects, full-time roles & collaborations
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
