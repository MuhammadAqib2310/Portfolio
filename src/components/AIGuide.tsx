"use client";
import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface QA {
  question: string;
  answer: string;
}

const faq: QA[] = [
  {
    question: "Who is Muhammad Aqib?",
    answer:
      "Muhammad Aqib is an AI Automation Engineer & Full Stack Developer based in Pakistan, available worldwide. He builds AI agents, SaaS platforms, LLM integrations, and intelligent web applications. Currently pursuing BS Computer Science at MNS University (2022–2026).",
  },
  {
    question: "What services do you offer?",
    answer:
      "• AI Agents & Autonomous Systems\n• Full Stack Web Applications (Next.js, React, Node.js)\n• SaaS Platform Development (multi-tenant, billing, auth)\n• LLM Integration (OpenAI, Claude, Gemini)\n• Workflow Automation (n8n, Make, custom pipelines)\n• Data Engineering & Analytics Dashboards",
  },
  {
    question: "What are your top projects?",
    answer:
      "🚀 Nexora AI — Autonomous AI agent platform with LLM orchestration\n⚖️ QanoonBridge — Legal-Tech SaaS connecting lawyers & citizens\n🧠 BrainGrid — Enterprise analytics dashboard with RBAC\n🌿 Plant Disease Detection — CV + OpenCV cross-platform system\n🎯 AI B2B Lead Gen SaaS — OpenAI scoring + Stripe billing",
  },
  {
    question: "How can I hire you?",
    answer:
      "Reach out via any channel:\n📧 aqibm8123@gmail.com\n💬 WhatsApp: +92 337 501 3984\n🔗 linkedin.com/in/muhammad-aqib-715397408\n\nScroll down to the Contact section and send a message directly — I respond within 24 hours!",
  },
  {
    question: "What tech stack do you use?",
    answer:
      "Frontend: Next.js, React, TypeScript, Tailwind CSS\nBackend: Python, FastAPI, Node.js, Express\nAI: OpenAI API, LangChain, LLMs, Agents\nDatabase: PostgreSQL, MongoDB, Redis, Supabase\nMobile: Flutter (Dart)\nCloud: Vercel, Docker, GitHub Actions",
  },
];

interface Message {
  role: "user" | "ai";
  text: string;
}

const ease = [0.22, 1, 0.36, 1] as const;

export default function AIGuide() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "ai",
      text: "👋 Hey! I'm Aqib's AI Guide. Ask me anything about his work, skills, or how to hire him.",
    },
  ]);
  const [inputting, setInputting] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) {
      setTimeout(() => bottomRef.current?.scrollIntoView({ behavior: "smooth" }), 80);
    }
  }, [messages, open]);

  const handleQuestion = (qa: QA) => {
    setInputting(true);
    const userMsg: Message = { role: "user", text: qa.question };
    setMessages((prev) => [...prev, userMsg]);
    setTimeout(() => {
      setMessages((prev) => [...prev, { role: "ai", text: qa.answer }]);
      setInputting(false);
    }, 600);
  };

  const handleReset = () => {
    setMessages([
      {
        role: "ai",
        text: "👋 Hey! I'm Aqib's AI Guide. Ask me anything about his work, skills, or how to hire him.",
      },
    ]);
  };

  return (
    <>
      {/* Panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ duration: 0.3, ease }}
            style={{
              position: "fixed",
              bottom: "5.5rem",
              right: "1.5rem",
              width: "min(380px, calc(100vw - 3rem))",
              maxHeight: "75vh",
              borderRadius: "1.25rem",
              background: "rgba(4,4,20,0.97)",
              border: "1px solid rgba(0,198,255,0.2)",
              backdropFilter: "blur(32px)",
              WebkitBackdropFilter: "blur(32px)",
              zIndex: 1500,
              display: "flex",
              flexDirection: "column",
              overflow: "hidden",
              boxShadow: "0 24px 80px rgba(0,0,0,0.7), 0 0 60px rgba(0,198,255,0.08)",
            }}
          >
            {/* Header */}
            <div
              style={{
                padding: "1rem 1.25rem",
                background: "linear-gradient(135deg, rgba(0,198,255,0.08), rgba(123,47,255,0.06))",
                borderBottom: "1px solid rgba(255,255,255,0.05)",
                display: "flex",
                alignItems: "center",
                gap: "0.75rem",
              }}
            >
              <div
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: "50%",
                  background: "linear-gradient(135deg,#00C6FF,#7B2FFF)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "1rem",
                  flexShrink: 0,
                  boxShadow: "0 0 16px rgba(0,198,255,0.4)",
                }}
              >
                🤖
              </div>
              <div>
                <div style={{ fontSize: "0.85rem", fontWeight: 800, color: "var(--text-primary)", lineHeight: 1.2 }}>
                  Aqib&apos;s AI Guide
                </div>
                <div style={{ fontSize: "0.62rem", color: "#00FFF0", display: "flex", alignItems: "center", gap: "0.3rem" }}>
                  <span
                    style={{
                      width: 6,
                      height: 6,
                      borderRadius: "50%",
                      background: "#00FFF0",
                      boxShadow: "0 0 6px #00FFF0",
                      display: "inline-block",
                      animation: "pulse-glow 2s ease-in-out infinite",
                    }}
                  />
                  Online
                </div>
              </div>
              <div style={{ marginLeft: "auto", display: "flex", gap: "0.4rem" }}>
                <button
                  onClick={handleReset}
                  title="Reset chat"
                  style={{
                    width: 28,
                    height: 28,
                    borderRadius: "50%",
                    background: "rgba(255,255,255,0.05)",
                    border: "1px solid rgba(255,255,255,0.08)",
                    color: "var(--text-muted)",
                    fontSize: "0.7rem",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    cursor: "pointer",
                    transition: "all 0.2s",
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.color = "#00C6FF"; e.currentTarget.style.borderColor = "rgba(0,198,255,0.3)"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.color = "var(--text-muted)"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)"; }}
                >
                  ↺
                </button>
                <button
                  onClick={() => setOpen(false)}
                  style={{
                    width: 28,
                    height: 28,
                    borderRadius: "50%",
                    background: "rgba(255,255,255,0.05)",
                    border: "1px solid rgba(255,255,255,0.08)",
                    color: "var(--text-muted)",
                    fontSize: "0.75rem",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    cursor: "pointer",
                    transition: "all 0.2s",
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.color = "#FF2D8B"; e.currentTarget.style.borderColor = "rgba(255,45,139,0.3)"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.color = "var(--text-muted)"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)"; }}
                >
                  ✕
                </button>
              </div>
            </div>

            {/* Messages */}
            <div
              style={{
                flex: 1,
                overflowY: "auto",
                padding: "1rem",
                display: "flex",
                flexDirection: "column",
                gap: "0.75rem",
                scrollbarWidth: "thin",
                scrollbarColor: "rgba(0,198,255,0.2) transparent",
              }}
            >
              {messages.map((msg, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25 }}
                  style={{
                    display: "flex",
                    justifyContent: msg.role === "user" ? "flex-end" : "flex-start",
                  }}
                >
                  <div
                    style={{
                      maxWidth: "85%",
                      padding: "0.65rem 0.875rem",
                      borderRadius:
                        msg.role === "user"
                          ? "1rem 1rem 0.25rem 1rem"
                          : "1rem 1rem 1rem 0.25rem",
                      background:
                        msg.role === "user"
                          ? "linear-gradient(135deg, rgba(0,198,255,0.2), rgba(123,47,255,0.15))"
                          : "rgba(255,255,255,0.04)",
                      border:
                        msg.role === "user"
                          ? "1px solid rgba(0,198,255,0.25)"
                          : "1px solid rgba(255,255,255,0.07)",
                      fontSize: "0.78rem",
                      color: msg.role === "user" ? "#F0F2FF" : "var(--text-secondary)",
                      lineHeight: 1.6,
                      whiteSpace: "pre-line",
                    }}
                  >
                    {msg.text}
                  </div>
                </motion.div>
              ))}

              {/* Typing indicator */}
              {inputting && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  style={{ display: "flex", justifyContent: "flex-start" }}
                >
                  <div
                    style={{
                      padding: "0.65rem 1rem",
                      borderRadius: "1rem 1rem 1rem 0.25rem",
                      background: "rgba(255,255,255,0.04)",
                      border: "1px solid rgba(255,255,255,0.07)",
                      display: "flex",
                      gap: "0.3rem",
                      alignItems: "center",
                    }}
                  >
                    {[0, 1, 2].map((i) => (
                      <span
                        key={i}
                        style={{
                          width: 6,
                          height: 6,
                          borderRadius: "50%",
                          background: "#00C6FF",
                          opacity: 0.5,
                          animation: `pulse-glow 1.2s ease-in-out ${i * 0.2}s infinite`,
                        }}
                      />
                    ))}
                  </div>
                </motion.div>
              )}
              <div ref={bottomRef} />
            </div>

            {/* FAQ Quick Buttons */}
            <div
              style={{
                padding: "0.75rem",
                borderTop: "1px solid rgba(255,255,255,0.05)",
                display: "flex",
                flexDirection: "column",
                gap: "0.4rem",
              }}
            >
              <div
                style={{
                  fontSize: "0.58rem",
                  fontWeight: 700,
                  letterSpacing: "0.1em",
                  color: "var(--text-muted)",
                  paddingLeft: "0.25rem",
                  marginBottom: "0.1rem",
                }}
              >
                QUICK QUESTIONS
              </div>
              {faq.map((qa) => (
                <button
                  key={qa.question}
                  onClick={() => handleQuestion(qa)}
                  disabled={inputting}
                  style={{
                    padding: "0.5rem 0.75rem",
                    borderRadius: "0.6rem",
                    background: "rgba(0,198,255,0.05)",
                    border: "1px solid rgba(0,198,255,0.12)",
                    color: "var(--text-secondary)",
                    fontSize: "0.72rem",
                    fontWeight: 600,
                    textAlign: "left",
                    cursor: inputting ? "default" : "pointer",
                    transition: "all 0.2s",
                    opacity: inputting ? 0.5 : 1,
                  }}
                  onMouseEnter={(e) => {
                    if (!inputting) {
                      e.currentTarget.style.background = "rgba(0,198,255,0.1)";
                      e.currentTarget.style.borderColor = "rgba(0,198,255,0.25)";
                      e.currentTarget.style.color = "#00C6FF";
                    }
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = "rgba(0,198,255,0.05)";
                    e.currentTarget.style.borderColor = "rgba(0,198,255,0.12)";
                    e.currentTarget.style.color = "var(--text-secondary)";
                  }}
                >
                  {qa.question}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating button */}
      <motion.button
        onClick={() => setOpen((v) => !v)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        animate={open ? { rotate: 0 } : { rotate: 0 }}
        style={{
          position: "fixed",
          bottom: "1.5rem",
          right: "1.5rem",
          width: 54,
          height: 54,
          borderRadius: "50%",
          background: open
            ? "rgba(255,45,139,0.15)"
            : "linear-gradient(135deg,#00C6FF,#7B2FFF)",
          border: open ? "1px solid rgba(255,45,139,0.4)" : "none",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: "1.4rem",
          cursor: "pointer",
          zIndex: 1600,
          boxShadow: open
            ? "0 4px 24px rgba(255,45,139,0.3)"
            : "0 4px 24px rgba(0,198,255,0.5), 0 0 60px rgba(123,47,255,0.2)",
          transition: "background 0.3s, border 0.3s, box-shadow 0.3s",
        }}
      >
        {open ? "✕" : "🤖"}
      </motion.button>

      {/* Notification badge (shown when closed) */}
      {!open && (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          style={{
            position: "fixed",
            bottom: "2.9rem",
            right: "1.25rem",
            width: 16,
            height: 16,
            borderRadius: "50%",
            background: "#00FFF0",
            border: "2px solid var(--bg-void)",
            zIndex: 1601,
            pointerEvents: "none",
            boxShadow: "0 0 8px #00FFF0",
            animation: "pulse-glow 2s ease-in-out infinite",
          }}
        />
      )}
    </>
  );
}
