"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import {
  ChevronDown,
  BarChart3,
  Layers,
  Wand2,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { MiniDemo } from "@/components/shared/MiniDemo";
import { Navbar } from "@/components/shared/Navbar";
import { Footer } from "@/components/shared/Footer";

/* ── Animation variants ────────────────────────── */
const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.08 } },
};

/* ── Section wrapper with scroll reveal ─────────── */
function Section({
  children,
  className = "",
  delay = 0,
  style,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  style?: React.CSSProperties;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.section
      ref={ref}
      className={className}
      style={style}
      variants={fadeUp}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      transition={{ duration: 0.6, ease: "easeOut", delay }}
    >
      {children}
    </motion.section>
  );
}

/* ── Testimonial data ────────────────────────────── */
const TESTIMONIALS = [
  {
    initials: "AK",
    name: "Alex Kumar",
    role: "ML Engineer @ Stripe",
    text: "Promptly cut my prompt iteration time in half. The diff view alone is worth it.",
    gradient: "from-violet-600 to-indigo-600",
  },
  {
    initials: "SR",
    name: "Sarah Reyes",
    role: "Product Designer @ Figma",
    text: "I had no idea my prompts were so vague. That 40-point improvement hit different.",
    gradient: "from-pink-600 to-rose-500",
  },
  {
    initials: "JM",
    name: "James Mueller",
    role: "Founder @ Cohere startup",
    text: "The verdict feature is brutal and I love it. Finally honest feedback on my prompts.",
    gradient: "from-emerald-600 to-teal-600",
  },
  {
    initials: "LT",
    name: "Ling Tan",
    role: "AI Researcher @ Anthropic",
    text: "The specificity and context metrics alone changed how I think about prompt structure.",
    gradient: "from-amber-500 to-orange-500",
  },
  {
    initials: "DO",
    name: "Daniel Osei",
    role: "CTO @ SeedAI",
    text: "We onboarded our whole engineering team. Everyone writes sharper prompts now.",
    gradient: "from-blue-600 to-cyan-500",
  },
  {
    initials: "PP",
    name: "Priya Patel",
    role: "Head of AI @ Notion",
    text: "Best prompt tool I've found. Clean, opinionated, and actually useful.",
    gradient: "from-fuchsia-600 to-purple-700",
  },
];

/* ── How it works steps ──────────────────────────── */
const STEPS = [
  {
    num: "01",
    icon: <Sparkles className="w-5 h-5" />,
    title: "Write your prompt",
    desc: "Type or paste any prompt — a coding task, creative brief, or analysis request.",
  },
  {
    num: "02",
    icon: <BarChart3 className="w-5 h-5" />,
    title: "Get scored instantly",
    desc: "Our 70B model analyzes 5 dimensions and gives you an objective 0–100 score.",
  },
  {
    num: "03",
    icon: <Wand2 className="w-5 h-5" />,
    title: "See it perfected",
    desc: "The AI rewrites your prompt dramatically better, showing every change made.",
  },
];

/* ── Feature cards ───────────────────────────────── */
const FEATURES = [
  {
    icon: <BarChart3 className="w-8 h-8" />,
    title: "Objective Scoring",
    desc: "Get a 0–100 score across Clarity, Specificity, Context, Constraints, and Output Definition. No more guessing if your prompt is good.",
  },
  {
    icon: <Layers className="w-8 h-8" />,
    title: "Surgical Analysis",
    desc: "See exactly where your prompt fails. The AI identifies ambiguities, missing constraints, and vague intent with word-level precision.",
  },
  {
    icon: <Wand2 className="w-8 h-8" />,
    title: "One-Click Enhancement",
    desc: "Transform vague ideas into structurally perfect prompts optimized for GPT-4, Claude, Gemini, and every frontier model.",
  },
];

/* ══════════════════════════════════════════════════
   PAGE COMPONENT
   ══════════════════════════════════════════════════ */
export default function LandingPage() {
  const [scrolled, setScrolled] = useState(false);
  const chevronRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <main
      className="min-h-screen flex flex-col overflow-x-hidden"
      style={{ background: "transparent", color: "var(--text-primary)" }}
    >
      <Navbar />

      {/* ════════════════════════════════════════════
          HERO — 100vh
      ════════════════════════════════════════════ */}
      <section className="relative flex flex-col items-center justify-center min-h-screen px-6 text-center overflow-hidden">
        {/* Background layers */}
        <div className="gradient-mesh" />
        <div className="grid-overlay" />
        <div className="hero-spotlight" />
        <div className="gradient-mesh-pink" />

        {/* Content — sits above all layers */}
        <div className="relative z-10 flex flex-col items-center max-w-4xl mx-auto">
          {/* Pill badge */}
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mb-8"
          >
            <span
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-sans"
              style={{
                border: "1px solid rgba(124,92,252,0.4)",
                background: "rgba(124,92,252,0.08)",
                color: "var(--accent)",
                letterSpacing: "0.1em",
              }}
            >
              <span>✦</span>
              <span>AI-Powered Prompt Intelligence</span>
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-display text-balance"
            style={{
              fontSize: "clamp(52px, 8vw, 96px)",
              lineHeight: 1.05,
              letterSpacing: "-0.02em",
              color: "white",
              marginBottom: "24px",
            }}
          >
            Your prompts,{" "}
            <span className="gradient-text">perfected.</span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            style={{
              fontSize: "20px",
              color: "var(--text-muted)",
              maxWidth: "480px",
              lineHeight: 1.7,
              marginBottom: "40px",
            }}
          >
            Rate, analyze, and enhance any prompt instantly.
            <br />
            Get dramatically better AI outputs.
          </motion.p>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col items-center gap-4"
          >
            <Link href="/sign-up">
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 font-sans font-semibold text-white"
                style={{
                  padding: "16px 48px",
                  borderRadius: "12px",
                  fontSize: "16px",
                  letterSpacing: "0.02em",
                  background: "linear-gradient(135deg, var(--accent), var(--accent-dark))",
                  boxShadow: "0 0 48px rgba(124,92,252,0.4), 0 4px 16px rgba(0,0,0,0.4)",
                  transition: "box-shadow 0.2s ease",
                }}
              >
                Start for Free
                <ArrowRight className="w-4 h-4" />
              </motion.button>
            </Link>
            <p style={{ fontSize: "12px", color: "var(--text-faint)" }}>
              No credit card required • Free forever
            </p>
          </motion.div>

          {/* Stats bar */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex items-center gap-0 mt-14 flex-wrap justify-center"
            style={{
              fontSize: "13px",
              color: "var(--text-dim)",
              border: "1px solid var(--border)",
              borderRadius: "12px",
              background: "rgba(255,255,255,0.02)",
              backdropFilter: "blur(12px)",
            }}
          >
            {[
              "10,000+ Prompts Enhanced",
              "avg 40pt improvement",
              "< 3s analysis time",
            ].map((stat, i) => (
              <span key={i} className="flex items-center">
                {i > 0 && (
                  <span
                    style={{
                      width: "1px",
                      height: "20px",
                      background: "var(--border)",
                      display: "block",
                    }}
                  />
                )}
                <span className="px-5 py-3">{stat}</span>
              </span>
            ))}
          </motion.div>
        </div>

        {/* Scroll chevron */}
        <div
          ref={chevronRef}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 scroll-chevron"
          style={{
            opacity: scrolled ? 0 : 1,
            transition: "opacity 0.3s ease",
          }}
        >
          <ChevronDown
            className="w-6 h-6"
            style={{ color: "rgba(124,92,252,0.5)" }}
          />
        </div>
      </section>

      {/* ════════════════════════════════════════════
          LIVE DEMO SECTION
      ════════════════════════════════════════════ */}
      <Section
        className="px-4 sm:px-6 py-24 md:py-32"
      >
        <div className="max-w-5xl mx-auto">
          {/* Section header */}
          <div className="text-center mb-14">
            <h2
              className="font-display text-white mb-4"
              style={{ fontSize: "clamp(36px, 5vw, 48px)", lineHeight: 1.1, letterSpacing: "-0.02em" }}
            >
              See it in action
            </h2>
            <p style={{ fontSize: "17px", color: "var(--text-muted)" }}>
              Type your own prompt below — this calls real AI, no sign-in needed.
            </p>
          </div>

          {/* Demo wrapper */}
          <div
            style={{
              border: "1px solid rgba(255,255,255,0.06)",
              background: "rgba(255,255,255,0.02)",
              borderRadius: "24px",
              backdropFilter: "blur(20px)",
              boxShadow: "0 0 80px rgba(124,92,252,0.08)",
              overflow: "hidden",
            }}
          >
            <MiniDemo />
          </div>
        </div>
      </Section>

      {/* ════════════════════════════════════════════
          FEATURE CARDS
      ════════════════════════════════════════════ */}
      <Section className="px-6 py-24 md:py-32" style={{}}>
        <div className="max-w-6xl mx-auto">
          <motion.div variants={stagger} className="text-center mb-16">
            <motion.p
              variants={fadeUp}
              className="font-sans uppercase"
              style={{ fontSize: "12px", color: "var(--accent)", letterSpacing: "0.1em", marginBottom: "16px" }}
            >
              Why Promptly
            </motion.p>
            <motion.h2
              variants={fadeUp}
              className="font-display text-white text-balance"
              style={{ fontSize: "clamp(32px, 4vw, 48px)", lineHeight: 1.1, letterSpacing: "-0.02em" }}
            >
              The complete toolkit for prompt perfection.
            </motion.h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {FEATURES.map((f, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                transition={{ delay: i * 0.08 }}
                className="card-gradient-border p-8 md:p-10 flex flex-col"
              >
                <div
                  className="mb-6 w-12 h-12 flex items-center justify-center rounded-xl"
                  style={{ background: "rgba(124,92,252,0.1)", color: "var(--accent)" }}
                >
                  {f.icon}
                </div>
                <h3
                  className="font-display mb-3"
                  style={{ fontSize: "22px", color: "white" }}
                >
                  {f.title}
                </h3>
                <p style={{ fontSize: "15px", color: "var(--text-muted)", lineHeight: 1.7 }}>
                  {f.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* ════════════════════════════════════════════
          HOW IT WORKS
      ════════════════════════════════════════════ */}
      <Section
        className="px-6 py-24 md:py-32"
        style={{ borderTop: "1px solid var(--border)" }}
      >
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <p
              className="font-sans uppercase"
              style={{ fontSize: "12px", color: "var(--accent)", letterSpacing: "0.1em", marginBottom: "16px" }}
            >
              How It Works
            </p>
            <h2
              className="font-display text-white"
              style={{ fontSize: "clamp(32px, 4vw, 48px)", lineHeight: 1.1, letterSpacing: "-0.02em" }}
            >
              Three steps. Total clarity.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 relative">
            {/* Connector line (desktop only) */}
            <div
              className="hidden md:block absolute top-10 left-[calc(16.66%+1rem)] right-[calc(16.66%+1rem)]"
              style={{ height: "1px", background: "linear-gradient(90deg, transparent, var(--accent), transparent)", opacity: 0.3 }}
            />

            {STEPS.map((step, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                transition={{ delay: i * 0.1 }}
                className="flex flex-col items-center md:items-start text-center md:text-left"
              >
                {/* Big number */}
                <div
                  className="font-display select-none mb-4"
                  style={{
                    fontSize: "80px",
                    lineHeight: 1,
                    color: "rgba(124,92,252,0.2)",
                    letterSpacing: "-0.04em",
                  }}
                >
                  {step.num}
                </div>
                {/* Icon */}
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
                  style={{ background: "rgba(124,92,252,0.1)", color: "var(--accent)" }}
                >
                  {step.icon}
                </div>
                <h3
                  className="font-display mb-3"
                  style={{ fontSize: "22px", color: "white" }}
                >
                  {step.title}
                </h3>
                <p style={{ fontSize: "15px", color: "var(--text-muted)", lineHeight: 1.7 }}>
                  {step.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* ════════════════════════════════════════════
          SOCIAL PROOF — MARQUEE
      ════════════════════════════════════════════ */}
      <Section
        className="py-24 md:py-32 overflow-hidden"
        style={{ borderTop: "1px solid var(--border)" }}
      >
        <div className="text-center mb-12">
          <p style={{ fontSize: "13px", color: "var(--text-muted)", letterSpacing: "0.08em" }} className="uppercase font-sans">
            Trusted by prompt engineers worldwide
          </p>
        </div>

        {/* Marquee */}
        <div
          className="relative"
          style={{
            maskImage: "linear-gradient(90deg, transparent, black 10%, black 90%, transparent)",
            WebkitMaskImage: "linear-gradient(90deg, transparent, black 10%, black 90%, transparent)",
          }}
        >
          <div className="marquee-track">
            {[...TESTIMONIALS, ...TESTIMONIALS].map((t, i) => (
              <div
                key={i}
                className="mx-3 flex-shrink-0"
                style={{
                  width: "320px",
                  background: "var(--bg-card)",
                  border: "1px solid var(--border-mid)",
                  borderRadius: "16px",
                  padding: "24px",
                }}
              >
                {/* Avatar + name */}
                <div className="flex items-center gap-3 mb-4">
                  <div
                    className={`w-9 h-9 rounded-full flex items-center justify-center text-white text-xs font-sans font-semibold bg-gradient-to-br ${t.gradient} shrink-0`}
                  >
                    {t.initials}
                  </div>
                  <div>
                    <p className="font-sans text-sm font-medium" style={{ color: "var(--text-primary)" }}>
                      {t.name}
                    </p>
                    <p className="font-sans" style={{ fontSize: "12px", color: "var(--text-dim)" }}>
                      {t.role}
                    </p>
                  </div>
                </div>
                <p className="font-sans" style={{ fontSize: "14px", color: "var(--text-secondary)", lineHeight: 1.6 }}>
                  "{t.text}"
                </p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* ════════════════════════════════════════════
          BOTTOM CTA
      ════════════════════════════════════════════ */}
      <Section
        className="px-6 py-32 text-center"
        style={{ borderTop: "1px solid var(--border)" }}
      >
        <div className="max-w-2xl mx-auto">
          <h2
            className="font-display text-white mb-6"
            style={{ fontSize: "clamp(36px, 5vw, 60px)", lineHeight: 1.05, letterSpacing: "-0.02em" }}
          >
            Stop guessing.{" "}
            <span className="gradient-text">Start perfecting.</span>
          </h2>
          <p style={{ fontSize: "18px", color: "var(--text-muted)", lineHeight: 1.7, marginBottom: "40px" }}>
            Join engineers and creators who build sharper prompts, faster.
          </p>
          <Link href="/sign-up">
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 font-sans font-semibold text-white"
              style={{
                padding: "16px 48px",
                borderRadius: "12px",
                fontSize: "16px",
                background: "linear-gradient(135deg, var(--accent), var(--accent-dark))",
                boxShadow: "0 0 48px rgba(124,92,252,0.35)",
              }}
            >
              Get Started Free
              <ArrowRight className="w-4 h-4" />
            </motion.button>
          </Link>
        </div>
      </Section>

      <Footer />
    </main>
  );
}
