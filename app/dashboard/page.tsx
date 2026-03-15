"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Copy, Check, Save, Sparkles } from "lucide-react";
import { PromptTextarea } from "@/components/dashboard/PromptTextarea";
import { EnhanceButton } from "@/components/dashboard/EnhanceButton";
import { LoadingState } from "@/components/dashboard/LoadingState";
import { ScoreRing } from "@/components/dashboard/ScoreRing";
import { MetricsBar } from "@/components/dashboard/MetricsBar";
import { DiffView } from "@/components/dashboard/DiffView";
import type { PromptResult } from "@/lib/types";

/* ── Impact badge ────────────────────────────────── */
function ImpactBadge({ impact }: { impact: "high" | "medium" | "low" }) {
  const cfg = {
    high:   { bg: "rgba(239,68,68,0.15)",    color: "#EF4444" },
    medium: { bg: "rgba(245,158,11,0.15)",   color: "#F59E0B" },
    low:    { bg: "rgba(16,185,129,0.15)",   color: "#10B981" },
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
      }}
    >
      {impact}
    </span>
  );
}

/* ── Empty state SVG illustration ─────────────────── */
function EmptyState() {
  return (
    <div
      style={{
        flex: 1,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        padding: "40px",
      }}
    >
      {/* Abstract SVG */}
      <svg width="120" height="120" viewBox="0 0 120 120" fill="none" style={{ marginBottom: "24px", opacity: 0.4 }}>
        <circle cx="60" cy="60" r="48" stroke="rgba(124,92,252,0.3)" strokeWidth="1.5" strokeDasharray="6 4" />
        <circle cx="60" cy="60" r="32" stroke="rgba(124,92,252,0.2)" strokeWidth="1" />
        <circle cx="60" cy="60" r="8" fill="rgba(124,92,252,0.3)" />
        <line x1="60" y1="12" x2="60" y2="28" stroke="rgba(124,92,252,0.4)" strokeWidth="2" strokeLinecap="round" />
        <line x1="60" y1="92" x2="60" y2="108" stroke="rgba(124,92,252,0.4)" strokeWidth="2" strokeLinecap="round" />
        <line x1="12" y1="60" x2="28" y2="60" stroke="rgba(124,92,252,0.4)" strokeWidth="2" strokeLinecap="round" />
        <line x1="92" y1="60" x2="108" y2="60" stroke="rgba(124,92,252,0.4)" strokeWidth="2" strokeLinecap="round" />
        <circle cx="60" cy="60" r="20" stroke="rgba(124,92,252,0.15)" strokeWidth="8" />
      </svg>
      <p
        style={{
          fontFamily: "var(--font-display)",
          fontSize: "22px",
          color: "var(--text-primary)",
          marginBottom: "10px",
          opacity: 0.5,
        }}
      >
        Your enhanced prompt appears here
      </p>
      <p
        style={{
          fontFamily: "var(--font-sans)",
          fontSize: "14px",
          color: "var(--text-muted)",
          opacity: 0.6,
        }}
      >
        Write a prompt and click Enhance
      </p>
    </div>
  );
}

/* ══════════════════════════════════════════════════
   DASHBOARD PAGE
   ══════════════════════════════════════════════════ */
export default function DashboardPage() {
  const [prompt, setPrompt]       = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult]       = useState<PromptResult | null>(null);
  const [error, setError]         = useState<string | null>(null);
  const [copied, setCopied]       = useState(false);
  const [saved, setSaved]         = useState(false);

  /* ── Enhance handler ─── */
  const handleEnhance = async () => {
    if (!prompt.trim()) return;
    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      const res = await fetch("/api/enhance", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error ?? "Failed to enhance prompt.");
      setResult(data as PromptResult);
    } catch (err) {
      setError(err instanceof Error ? err.message : "An unknown error occurred.");
    } finally {
      setIsLoading(false);
    }
  };

  /* ── Copy handler ─── */
  const handleCopy = () => {
    if (!result?.enhanced_prompt) return;
    navigator.clipboard.writeText(result.enhanced_prompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  /* ── Save handler (just feedback, already saved server-side) ─── */
  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div
      style={{
        display: "flex",
        flex: 1,
        height: "100%",
        overflow: "hidden",
      }}
    >
      {/* ════════════════════════════════════════
          LEFT PANEL — Input (42%)
      ════════════════════════════════════════ */}
      <div
        style={{
          width: "42%",
          flexShrink: 0,
          display: "flex",
          flexDirection: "column",
          borderRight: "1px solid var(--border)",
          overflow: "hidden",
        }}
      >
        {/* Header */}
        <div
          style={{
            padding: "28px 28px 20px",
            borderBottom: "1px solid var(--border)",
            flexShrink: 0,
          }}
        >
          <h1
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "28px",
              color: "var(--text-primary)",
              lineHeight: 1.2,
              letterSpacing: "-0.02em",
            }}
          >
            Craft your prompt
          </h1>
        </div>

        {/* Textarea area */}
        <div
          style={{
            flex: 1,
            overflowY: "auto",
            padding: "20px 28px",
            display: "flex",
            flexDirection: "column",
          }}
        >
          <PromptTextarea
            value={prompt}
            onChange={setPrompt}
            disabled={isLoading}
          />
        </div>

        {/* Bottom toolbar */}
        <div
          style={{
            padding: "16px 28px 28px",
            flexShrink: 0,
            display: "flex",
            flexDirection: "column",
            gap: "12px",
            borderTop: "1px solid var(--border)",
          }}
        >
          {/* Error */}
          <AnimatePresence>
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                style={{
                  padding: "12px 16px",
                  borderRadius: "10px",
                  background: "rgba(239,68,68,0.08)",
                  border: "1px solid rgba(239,68,68,0.2)",
                  fontFamily: "var(--font-sans)",
                  fontSize: "13px",
                  color: "#EF4444",
                }}
              >
                {error}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Clear + Enhance row */}
          <div style={{ display: "flex", gap: "10px" }}>
            {prompt && (
              <button
                onClick={() => { setPrompt(""); setResult(null); setError(null); }}
                style={{
                  flexShrink: 0,
                  height: "52px",
                  padding: "0 20px",
                  borderRadius: "10px",
                  border: "1px solid var(--border)",
                  background: "transparent",
                  color: "var(--text-muted)",
                  fontFamily: "var(--font-sans)",
                  fontSize: "14px",
                  cursor: "pointer",
                  transition: "all var(--transition-fast)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "var(--border-hover)";
                  e.currentTarget.style.color = "var(--text-primary)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "var(--border)";
                  e.currentTarget.style.color = "var(--text-muted)";
                }}
              >
                Clear
              </button>
            )}
            <div style={{ flex: 1 }}>
              <EnhanceButton
                onClick={handleEnhance}
                isLoading={isLoading}
                disabled={!prompt.trim() || isLoading}
              />
            </div>
          </div>
        </div>
      </div>

      {/* ════════════════════════════════════════
          RIGHT PANEL — Results (58%)
      ════════════════════════════════════════ */}
      <div
        style={{
          flex: 1,
          overflowY: "auto",
          background: "var(--bg-card)",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <AnimatePresence mode="wait">

          {/* ── Empty state ── */}
          {!isLoading && !result && (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              style={{ flex: 1, display: "flex", flexDirection: "column" }}
            >
              <EmptyState />
            </motion.div>
          )}

          {/* ── Loading state ── */}
          {isLoading && (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              style={{ padding: "32px" }}
            >
              <LoadingState />
            </motion.div>
          )}

          {/* ── Results ── */}
          {!isLoading && result && (
            <motion.div
              key="result"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              style={{
                padding: "28px 32px",
                display: "flex",
                flexDirection: "column",
                gap: "20px",
              }}
            >

              {/* a) VERDICT BAR */}
              <div
                style={{
                  padding: "16px 20px",
                  borderRadius: "10px",
                  background: "rgba(124,92,252,0.08)",
                  border: "1px solid rgba(124,92,252,0.2)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "16px",
                  flexWrap: "wrap",
                }}
              >
                <p
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontSize: "14px",
                    fontStyle: "italic",
                    color: "var(--text-primary)",
                    lineHeight: 1.5,
                  }}
                >
                  "{result.one_line_verdict}"
                </p>
                <span
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontSize: "11px",
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    padding: "4px 10px",
                    borderRadius: "20px",
                    background: "rgba(124,92,252,0.15)",
                    color: "var(--accent)",
                    flexShrink: 0,
                  }}
                >
                  {result.category}
                </span>
              </div>

              {/* b) SCORE + METRICS */}
              <div
                style={{
                  display: "flex",
                  gap: "24px",
                  alignItems: "flex-start",
                  flexWrap: "wrap",
                }}
              >
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "8px" }}>
                  <ScoreRing score={result.score} size={120} />
                </div>

                <div style={{ flex: 1, minWidth: "200px" }}>
                  <p
                    style={{
                      fontFamily: "var(--font-sans)",
                      fontSize: "11px",
                      color: "var(--text-muted)",
                      letterSpacing: "0.08em",
                      textTransform: "uppercase",
                      marginBottom: "12px",
                    }}
                  >
                    Breakdown
                  </p>
                  <MetricsBar metrics={result.metrics} />
                </div>
              </div>

              {/* c) DIFF VIEW */}
              <DiffView original={prompt} enhanced={result.enhanced_prompt} />

              {/* d) CHANGES MADE */}
              <div>
                <p
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontSize: "11px",
                    color: "var(--text-muted)",
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    marginBottom: "12px",
                  }}
                >
                  What changed
                </p>
                <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                  {result.changes_made.map((change, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.08 }}
                      style={{
                        display: "flex",
                        alignItems: "flex-start",
                        gap: "12px",
                        padding: "12px 16px",
                        borderRadius: "10px",
                        background: "transparent",
                        border: "1px solid var(--border)",
                      }}
                    >
                      <ImpactBadge impact={change.impact} />
                      <p
                        style={{
                          fontFamily: "var(--font-sans)",
                          fontSize: "13px",
                          color: "var(--text-secondary)",
                          lineHeight: 1.5,
                        }}
                      >
                        <span style={{ color: "var(--text-primary)", fontWeight: 500 }}>
                          {change.type}:{" "}
                        </span>
                        {change.description}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* e) ACTION BAR */}
              <div
                style={{
                  display: "flex",
                  gap: "10px",
                  paddingTop: "4px",
                  flexWrap: "wrap",
                }}
              >
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={handleCopy}
                  style={{
                    flex: 1,
                    minWidth: "160px",
                    height: "44px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "8px",
                    border: "1px solid var(--border)",
                    borderRadius: "10px",
                    background: "transparent",
                    color: copied ? "#10B981" : "var(--text-secondary)",
                    fontFamily: "var(--font-sans)",
                    fontSize: "13px",
                    cursor: "pointer",
                    transition: "all var(--transition-fast)",
                  }}
                >
                  {copied ? <Check size={15} /> : <Copy size={15} />}
                  {copied ? "Copied!" : "Copy Enhanced"}
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={handleSave}
                  style={{
                    flex: 1,
                    minWidth: "160px",
                    height: "44px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "8px",
                    borderRadius: "10px",
                    border: "none",
                    background: saved ? "rgba(16,185,129,0.15)" : "rgba(124,92,252,0.12)",
                    color: saved ? "#10B981" : "var(--accent)",
                    fontFamily: "var(--font-sans)",
                    fontSize: "13px",
                    cursor: "pointer",
                    transition: "all var(--transition-fast)",
                  }}
                >
                  {saved ? <Check size={15} /> : <Save size={15} />}
                  {saved ? "Saved!" : "Save to History"}
                </motion.button>
              </div>

            </motion.div>
          )}

        </AnimatePresence>
      </div>

      {/* ── Mobile: stack panels vertically (via CSS media) ── */}
      <style>{`
        @media (max-width: 768px) {
          div[style*="42%"] {
            width: 100% !important;
            height: auto !important;
            border-right: none !important;
            border-bottom: 1px solid var(--border) !important;
          }
        }
      `}</style>
    </div>
  );
}
