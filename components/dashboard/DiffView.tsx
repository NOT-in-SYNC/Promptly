"use client";

import { useState } from "react";
import { getWordDiff } from "@/lib/diff";

export function DiffView({ original, enhanced }: { original: string; enhanced: string }) {
  const [view, setView] = useState<"diff" | "clean">("diff");
  const diffs = getWordDiff(original, enhanced);

  const btnStyle = (active: boolean): React.CSSProperties => ({
    fontFamily: "var(--font-sans)",
    fontSize: "12px",
    padding: "6px 14px",
    borderRadius: "6px",
    border: "none",
    cursor: "pointer",
    letterSpacing: "0.02em",
    transition: "all var(--transition-fast)",
    background: active ? "rgba(124,92,252,0.15)" : "transparent",
    color: active ? "var(--accent)" : "var(--text-muted)",
  });

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "12px", height: "100%" }}>
      {/* Toggle */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span
          style={{
            fontFamily: "var(--font-sans)",
            fontSize: "11px",
            color: "var(--text-muted)",
            letterSpacing: "0.08em",
            textTransform: "uppercase",
          }}
        >
          Prompt Output
        </span>
        <div
          style={{
            display: "flex",
            border: "1px solid var(--border)",
            borderRadius: "8px",
            padding: "2px",
            background: "var(--bg)",
          }}
        >
          <button style={btnStyle(view === "diff")} onClick={() => setView("diff")}>
            Diff
          </button>
          <button style={btnStyle(view === "clean")} onClick={() => setView("clean")}>
            Clean
          </button>
        </div>
      </div>

      {/* Output box */}
      <div
        style={{
          flex: 1,
          background: "var(--bg)",
          border: "1px solid var(--border)",
          borderRadius: "12px",
          padding: "20px",
          overflowY: "auto",
          fontFamily: "var(--font-sans)",
          fontSize: "15px",
          lineHeight: 1.8,
          minHeight: "160px",
        }}
      >
        {view === "clean" ? (
          <span style={{ color: "var(--text-primary)" }}>{enhanced}</span>
        ) : (
          <span>
            {diffs.map((part, i) => {
              if (part.added) {
                return (
                  <span
                    key={i}
                    style={{
                      background: "rgba(16,185,129,0.15)",
                      color: "#10B981",
                      borderRadius: "3px",
                      padding: "0 3px",
                    }}
                  >
                    {part.value}
                  </span>
                );
              }
              if (part.removed) {
                return (
                  <span
                    key={i}
                    style={{
                      background: "rgba(239,68,68,0.1)",
                      color: "#EF4444",
                      textDecoration: "line-through",
                      borderRadius: "3px",
                      padding: "0 3px",
                      opacity: 0.7,
                    }}
                  >
                    {part.value}
                  </span>
                );
              }
              return (
                <span key={i} style={{ color: "var(--text-secondary)" }}>
                  {part.value}
                </span>
              );
            })}
          </span>
        )}
      </div>
    </div>
  );
}
