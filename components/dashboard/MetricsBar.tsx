"use client";

import { motion } from "framer-motion";
import type { PromptMetric } from "@/lib/types";

const METRICS = [
  { key: "clarity" as const,           label: "Clarity" },
  { key: "specificity" as const,       label: "Specificity" },
  { key: "context" as const,           label: "Context" },
  { key: "constraints" as const,       label: "Constraints" },
  { key: "output_definition" as const, label: "Output Def." },
];

function getBarColor(val: number) {
  if (val >= 71) return "var(--score-high)";
  if (val >= 41) return "var(--score-mid)";
  return "var(--score-low)";
}

export function MetricsBar({ metrics }: { metrics: PromptMetric }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "12px", width: "100%" }}>
      {METRICS.map((m, i) => {
        const val = metrics[m.key];
        const color = getBarColor(val);
        return (
          <div key={m.key} style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            {/* Label */}
            <span
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: "12px",
                color: "var(--text-muted)",
                width: "90px",
                flexShrink: 0,
                letterSpacing: "0.02em",
              }}
            >
              {m.label}
            </span>

            {/* Track */}
            <div
              style={{
                flex: 1,
                height: "4px",
                borderRadius: "2px",
                background: "var(--border-hover)",
                overflow: "hidden",
              }}
            >
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${val}%` }}
                transition={{ duration: 0.8, delay: i * 0.06, ease: "easeOut" }}
                style={{
                  height: "100%",
                  borderRadius: "2px",
                  background: color,
                  willChange: "width",
                }}
              />
            </div>

            {/* Value */}
            <span
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: "12px",
                color: "var(--text-primary)",
                width: "26px",
                textAlign: "right",
                flexShrink: 0,
              }}
            >
              {val}
            </span>
          </div>
        );
      })}
    </div>
  );
}
