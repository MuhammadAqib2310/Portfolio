import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const projects = [
  {
    id: 1,
    title: "QanoonBridge",
    category: "SaaS",
    description: "Multi-tenant AI-assisted Legal-Tech SaaS platform connecting citizens with verified lawyers across Pakistan. Features real-time case management, AI document review, and lawyer verification.",
    image: "/projects/qanoon.jpg",
    features: ["Multi-tenant Platform", "AI Legal Assistance", "Lawyer Verification", "Case Management"],
    tech: ["Next.js", "TypeScript", "React", "Express.js", "PostgreSQL"],
    demo: "https://github.com/Jawadahmad9938/QanoonBridge",
    github: "https://github.com/Jawadahmad9938/QanoonBridge",
    metrics: { type: "Legal SaaS", stack: "Next.js", status: "Built ✓" },
  },
  {
    id: 2,
    title: "Weather Web App",
    category: "AI",
    description: "Real-time AI-powered weather forecasting platform with natural language queries, hyper-local precision, and predictive analytics dashboard.",
    image: "/projects/weather.jpg",
    features: ["Natural Language Queries", "Hyper-local Forecasting", "Predictive Analytics", "Real-time Data"],
    tech: ["Next.js", "OpenAI", "Python", "FastAPI", "PostgreSQL"],
    demo: "https://weather-web-ruby-psi.vercel.app/",
    github: "https://github.com/MuhammadAqib2310",
    metrics: { type: "AI + Web", stack: "Next.js", status: "Live ✓" },
  },
  {
    id: 3,
    title: "Nexora AI",
    category: "AI Agent",
    description: "Autonomous AI agent platform for business process automation with multi-model LLM orchestration, real-time workflow intelligence, and intelligent task execution.",
    image: "/projects/nexora.jpg",
    features: ["Multi-Agent Orchestration", "Auto Workflow", "LLM Integration", "Real-time Processing"],
    tech: ["LangChain", "OpenAI", "FastAPI", "React", "Celery"],
    demo: "https://nexora-ai-ten-mu.vercel.app/",
    github: "https://github.com/MuhammadAqib2310",
    metrics: { type: "AI Agent", stack: "FastAPI", status: "Live ✓" },
  },
  {
    id: 4,
    title: "BrainGrid",
    category: "SaaS",
    description: "Multi-tenant enterprise analytics dashboard with real-time data visualization, role-based access control, and AI-powered business insights.",
    image: "/projects/dashboard.jpg",
    features: ["Multi-tenant Architecture", "Real-time Analytics", "RBAC System", "AI Insights"],
    tech: ["React", "TypeScript", "Node.js", "Redis", "MongoDB"],
    demo: "https://braingrid.vercel.app/dashboard",
    github: "https://github.com/MuhammadAqib2310",
    metrics: { type: "SaaS", stack: "React", status: "Live ✓" },
  },
  {
    id: 5,
    title: "Plant Disease Detection",
    category: "AI",
    description: "Cross-platform (web + Android) plant disease detection system using computer vision, OpenCV, CIELAB color-space analysis, and Python FastAPI backend for real-time leaf health assessment.",
    image: "/projects/phyto.jpg",
    features: ["Disease Detection", "OpenCV + CIELAB", "Android + Web", "Leaf Health Assessment"],
    tech: ["React 19", "TypeScript", "FastAPI", "Python", "OpenCV"],
    demo: "https://github.com/MuhammadAqib2310",
    github: "https://github.com/MuhammadAqib2310",
    metrics: { type: "AI Vision", stack: "Python", status: "Built ✓" },
  },
  {
    id: 6,
    title: "AI B2B Lead Generation SaaS",
    category: "SaaS",
    description: "Full-stack AI-powered B2B lead generation platform with JWT auth, OpenAI-driven lead scoring, PostgreSQL backend, and Stripe subscription billing for enterprise clients.",
    image: "/projects/lead.jpg",
    features: ["OpenAI Lead Scoring", "JWT Authentication", "Stripe Billing", "B2B Pipeline"],
    tech: ["Next.js", "FastAPI", "Python", "PostgreSQL", "OpenAI"],
    demo: "https://github.com/MuhammadAqib2310",
    github: "https://github.com/MuhammadAqib2310",
    metrics: { type: "SaaS + AI", stack: "FastAPI", status: "Built ✓" },
  },
];

export const services = [
  { icon: "🤖", title: "AI Agents", desc: "Autonomous AI agents that think, decide, and execute complex tasks without human intervention." },
  { icon: "⚡", title: "Workflow Automation", desc: "End-to-end business process automation with intelligent orchestration and real-time monitoring." },
  { icon: "🚀", title: "SaaS Development", desc: "Production-ready SaaS platforms with multi-tenancy, billing, and enterprise-grade security." },
  { icon: "🧠", title: "LLM Integration", desc: "Seamless integration of GPT-4, Claude, Gemini, and custom fine-tuned models into your products." },
  { icon: "💬", title: "Voice AI", desc: "Human-like voice AI systems with real-time synthesis, emotion detection, and multi-language support." },
  { icon: "📊", title: "Data Engineering", desc: "Real-time data pipelines, analytics dashboards, and predictive modeling at enterprise scale." },
];

export const techStack = [
  { name: "Next.js", level: 95 },
  { name: "TypeScript", level: 92 },
  { name: "Python", level: 90 },
  { name: "OpenAI API", level: 95 },
  { name: "LangChain", level: 88 },
  { name: "React", level: 93 },
  { name: "Node.js", level: 89 },
  { name: "FastAPI", level: 87 },
  { name: "PostgreSQL", level: 85 },
  { name: "AWS", level: 82 },
  { name: "Docker", level: 84 },
  { name: "Supabase", level: 90 },
];

// kept for backward compat
export const testimonials: { name: string; role: string; avatar: string; text: string; rating: number }[] = [];
