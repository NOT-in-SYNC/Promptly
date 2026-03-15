"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Zap, ArrowRight, Copy, Check, Loader2 } from "lucide-react";
import { ScoreRing } from "@/components/dashboard/ScoreRing";
import { MetricsBar } from "@/components/dashboard/MetricsBar";
import { DiffView } from "@/components/dashboard/DiffView";
import type { PromptResult } from "@/lib/types";

/* ── Impact badge ─────────────────────────────── */
function ImpactBadge({ impact }: { impact: "high" | "medium" | "low" }) {
  const cfg = {
    high:   { bg: "rgba(239,68,68,0.15)",   color: "#EF4444" },
    medium: { bg: "rgba(245,158,11,0.15)",  color: "#F59E0B" },
    low:    { bg: "rgba(16,185,129,0.15)",  color: "#10B981" },
  }[impact];
  return (
    <span
      style={{
        display: "inline-block",
        padding: "2px 8px",
        borderRadius: "4px",
        background: cfg.bg,
        color: cfg.color,
        fontFamily: "var(--font-sans)",
        fontSize: "10px",
        letterSpacing: "0.08em",
        textTransform: "uppercase",
        fontWeight: 600,
        flexShrink: 0,
        whiteSpace: "nowrap",
      }}
    >
      {impact}
    </span>
  );
}

/* ── Loading skeleton ─────────────────────────── */
function DemoSkeleton() {
  return (
    <div style={{ padding: "28px 32px", display: "flex", flexDirection: "column", gap: "20px" }}>
      <div style={{ display: "flex", gap: "24px" }}>
        <div className="shimmer" style={{ width: "100px", height: "100px", borderRadius: "50%", flexShrink: 0 }} />
        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "12px", paddingTop: "8px" }}>
          {[80, 65, 90, 55, 75].map((_, i) => (
            <div key={i} style={{ display: "flex", gap: "10px", alignItems: "center" }}>
              <div className="shimmer" style={{ width: "72px", height: "9px" }} />
              <div className="shimmer" style={{ flex: 1, height: "4px" }} />
              <div className="shimmer" style={{ width: "22px", height: "9px" }} />
            </div>
          ))}
        </div>
      </div>
      <div className="shimmer" style={{ width: "100%", height: "48px", borderRadius: "10px" }} />
      {[1, 2].map((i) => (
        <div key={i} className="shimmer" style={{ width: "100%", height: "36px", borderRadius: "8px" }} />
      ))}
      <div className="shimmer" style={{ width: "100%", height: "140px", borderRadius: "12px" }} />
    </div>
  );
}

/* ── Main MiniDemo ────────────────────────────── */
export function MiniDemo() {
  const [prompt, setPrompt] = useState("Write a python script to scrape a website");
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<PromptResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleEnhance = async () => {
    if (!prompt.trim() || isLoading) return;
    setIsLoading(true);
    setResult(null);
    setError(null);
    try {
      const res = await fetch("/api/enhance-demo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error ?? "Failed to enhance.");
      setResult(data as PromptResult);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = () => {
    if (!result?.enhanced_prompt) return;
    navigator.clipboard.writeText(result.enhanced_prompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
      {/* Mac toolbar */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "8px",
          padding: "14px 20px",
          borderBottom: "1px solid rgba(255,255,255,0.05)",
          background: "rgba(10,10,10,0.6)",
        }}
      >
        {["#EF4444", "#F59E0B", "#10B981"].map((c) => (
          <div key={c} style={{ width: "10px", height: "10px", borderRadius: "50%", background: c, opacity: 0.6 }} />
        ))}
        <span
          style={{
            marginLeft: "8px",
            fontFamily: "var(--font-sans)",
            fontSize: "11px",
            letterSpacing: "0.08em",
            color: "rgba(255,255,255,0.25)",
            textTransform: "uppercase",
          }}
        >
          Promptly — Live Preview
        </span>
      </div>

      {/* Two-column layout */}
      <div style={{ display: "flex", flex: 1, minHeight: "500px", flexWrap: "wrap" }}>

        {/* ── LEFT: Input ──────────────────────── */}
        <div
          style={{
            width: "clamp(280px, 40%, 100%)",
            flex: "0 0 40%",
            display: "flex",
            flexDirection: "column",
            padding: "28px",
            borderRight: "1px solid rgba(255,255,255,0.05)",
            background: "rgba(10,10,10,0.4)",
            gap: "16px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "8px", color: "var(--accent)" }}>
            <Sparkles size={14} />
            <span style={{ fontFamily: "var(--font-sans)", fontSize: "11px", letterSpacing: "0.1em", textTransform: "uppercase", color: "rgba(124,92,252,0.7)" }}>
              Your Prompt
            </span>
          </div>

          <div style={{ flex: 1, position: "relative" }}>
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              disabled={isLoading}
              placeholder="Describe anything — a task, idea, or request..."
              maxLength={2000}
              style={{
                width: "100%",
                height: "100%",
                minHeight: "180px",
                background: "rgba(0,0,0,0.3)",
                border: "1px solid var(--border)",
                borderRadius: "10px",
                padding: "14px",
                fontFamily: "var(--font-sans)",
                fontSize: "15px",
                lineHeight: 1.7,
                color: "var(--text-primary)",
                resize: "none",
                outline: "none",
                transition: "border-color var(--transition-fast), box-shadow var(--transition-fast)",
              }}
              onFocus={(e) => {
                e.currentTarget.style.borderColor = "rgba(124,92,252,0.4)";
                e.currentTarget.style.boxShadow = "0 0 0 3px rgba(124,92,252,0.1)";
              }}
              onBlur={(e) => {
                e.currentTarget.style.borderColor = "var(--border)";
                e.currentTarget.style.boxShadow = "none";
              }}
            />
            <div
              style={{
                position: "absolute",
                bottom: "10px",
                right: "12px",
                fontFamily: "var(--font-sans)",
                fontSize: "11px",
                color: "var(--text-faint)",
              }}
            >
              {prompt.length}/2000
            </div>
          </div>

          {/* Enhance button */}
          <motion.button
            whileHover={!isLoading && prompt.trim() ? { scale: 1.02 } : {}}
            whileTap={!isLoading && prompt.trim() ? { scale: 0.97 } : {}}
            onClick={handleEnhance}
            disabled={!prompt.trim() || isLoading}
            style={{
              width: "100%",
              height: "48px",
              borderRadius: "10px",
              border: "none",
              background: !prompt.trim()
                ? "rgba(124,92,252,0.3)"
                : "linear-gradient(135deg, var(--accent), var(--accent-dark))",
              color: "white",
              fontFamily: "var(--font-sans)",
              fontSize: "14px",
              fontWeight: 600,
              letterSpacing: "0.04em",
              cursor: !prompt.trim() || isLoading ? "not-allowed" : "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "8px",
              boxShadow: !prompt.trim() ? "none" : "0 4px 16px rgba(124,92,252,0.4)",
            }}
          >
            {isLoading ? (
              <><Loader2 size={15} style={{ animation: "spin 1s linear infinite" }} /> Analyzing...</>
            ) : (
              <><Zap size={15} /> Enhance Prompt <ArrowRight size={14} /></>
            )}
          </motion.button>

          <AnimatePresence>
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                style={{
                  padding: "10px 14px",
                  borderRadius: "8px",
                  background: "rgba(239,68,68,0.08)",
                  border: "1px solid rgba(239,68,68,0.2)",
                  fontFamily: "var(--font-sans)",
                  fontSize: "12px",
                  color: "#EF4444",
                }}
              >
                {error}
              </motion.div>
            )}
          </AnimatePresence>

          {!result && !isLoading && !error && (
            <p style={{ fontFamily: "var(--font-sans)", fontSize: "11px", color: "rgba(255,255,255,0.2)", textAlign: "center", letterSpacing: "0.06em" }}>
              REAL AI · NO SIGN-IN REQUIRED
            </p>
          )}
        </div>

        {/* ── RIGHT: Results ───────────────────── */}
        <div style={{ flex: 1, minWidth: "280px", overflowY: "auto", background: "rgba(15,15,15,0.5)" }}>
          <AnimatePresence mode="wait">

            {/* Empty */}
            {!isLoading && !result && (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  height: "100%",
                  minHeight: "400px",
                  textAlign: "center",
                  padding: "40px",
                  gap: "12px",
                }}
              >
                <div style={{ width: "56px", height: "56px", borderRadius: "50%", background: "rgba(124,92,252,0.06)", border: "1px solid rgba(124,92,252,0.12)", display: "flex", alignItems: "center", justifyContent: "center", color: "rgba(124,92,252,0.4)" }}>
                  <Sparkles size={22} />
                </div>
                <p style={{ fontFamily: "var(--font-display)", fontSize: "20px", color: "rgba(245,245,240,0.3)" }}>
                  Results appear here
                </p>
                <p style={{ fontFamily: "var(--font-sans)", fontSize: "12px", color: "rgba(136,136,136,0.4)", letterSpacing: "0.06em", textTransform: "uppercase" }}>
                  Score · Metrics · Enhanced Prompt · Changes
                </p>
              </motion.div>
            )}

            {/* Loading */}
            {isLoading && (
              <motion.div key="loading" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <DemoSkeleton />
              </motion.div>
            )}

            {/* Result */}
            {!isLoading && result && (
              <motion.div
                key="result"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                style={{ padding: "28px 32px", display: "flex", flexDirection: "column", gap: "20px" }}
              >
                {/* Verdict */}
                <div
                  style={{
                    padding: "14px 18px",
                    borderRadius: "10px",
                    background: "rgba(124,92,252,0.08)",
                    border: "1px solid rgba(124,92,252,0.2)",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: "12px",
                    flexWrap: "wrap",
                  }}
                >
                  <p style={{ fontFamily: "var(--font-sans)", fontSize: "13px", fontStyle: "italic", color: "var(--text-primary)" }}>
                    "{result.one_line_verdict}"
                  </p>
                  <span style={{ fontFamily: "var(--font-sans)", fontSize: "10px", letterSpacing: "0.08em", textTransform: "uppercase", padding: "3px 10px", borderRadius: "20px", background: "rgba(124,92,252,0.15)", color: "var(--accent)", flexShrink: 0 }}>
                    {result.category}
                  </span>
                </div>

                {/* Score + Metrics */}
                <div style={{ display: "flex", gap: "20px", alignItems: "flex-start", flexWrap: "wrap" }}>
                  <ScoreRing score={result.score} size={100} />
                  <div style={{ flex: 1, minWidth: "180px" }}>
                    <p style={{ fontFamily: "var(--font-sans)", fontSize: "10px", color: "var(--text-muted)", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: "10px" }}>
                      Metric Breakdown
                    </p>
                    <MetricsBar metrics={result.metrics} />
                  </div>
                </div>

                {/* Changes */}
                <div>
                  <p style={{ fontFamily: "var(--font-sans)", fontSize: "10px", color: "var(--text-muted)", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: "10px" }}>
                    What changed
                  </p>
                  <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                    {result.changes_made.map((c, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.07 }}
                        style={{
                          display: "flex",
                          gap: "10px",
                          alignItems: "flex-start",
                          padding: "10px 14px",
                          borderRadius: "8px",
                          background: "rgba(0,0,0,0.3)",
                          border: "1px solid var(--border)",
                        }}
                      >
                        <ImpactBadge impact={c.impact} />
                        <p style={{ fontFamily: "var(--font-sans)", fontSize: "12px", color: "var(--text-secondary)", lineHeight: 1.5 }}>
                          <span style={{ color: "var(--text-primary)", fontWeight: 500 }}>{c.type}: </span>
                          {c.description}
                        </p>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Diff */}
                <DiffView original={prompt} enhanced={result.enhanced_prompt} />

                {/* Actions */}
                <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={handleCopy}
                    style={{
                      flex: 1,
                      minWidth: "140px",
                      height: "40px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: "7px",
                      border: "1px solid var(--border-mid)",
                      borderRadius: "8px",
                      background: "transparent",
                      color: copied ? "#10B981" : "var(--text-secondary)",
                      fontFamily: "var(--font-sans)",
                      fontSize: "12px",
                      cursor: "pointer",
                      transition: "all var(--transition-fast)",
                    }}
                  >
                    <AnimatePresence mode="wait">
                      {copied
                        ? <motion.span key="c" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}><Check size={13} /></motion.span>
                        : <motion.span key="d" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}><Copy size={13} /></motion.span>}
                    </AnimatePresence>
                    {copied ? "Copied!" : "Copy Enhanced"}
                  </motion.button>

                  <a
                    href="/sign-up"
                    style={{
                      flex: 1,
                      minWidth: "140px",
                      height: "40px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: "7px",
                      borderRadius: "8px",
                      background: "rgba(124,92,252,0.12)",
                      border: "1px solid rgba(124,92,252,0.2)",
                      color: "var(--accent)",
                      fontFamily: "var(--font-sans)",
                      fontSize: "12px",
                      textDecoration: "none",
                      transition: "background var(--transition-fast)",
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(124,92,252,0.2)")}
                    onMouseLeave={(e) => (e.currentTarget.style.background = "rgba(124,92,252,0.12)")}
                  >
                    Save to History <ArrowRight size={12} />
                  </a>
                </div>

              </motion.div>
            )}

          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
