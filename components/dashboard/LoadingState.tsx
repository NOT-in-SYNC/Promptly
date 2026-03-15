"use client";

import { motion } from "framer-motion";

export function LoadingState() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "24px",
        width: "100%",
        padding: "8px 0",
      }}
    >
      {/* Label */}
      <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
        <span
          style={{
            fontFamily: "var(--font-sans)",
            fontSize: "12px",
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            color: "var(--accent)",
          }}
        >
          Analyzing
        </span>
        <motion.span
          animate={{ opacity: [0.3, 1, 0.3] }}
          transition={{ repeat: Infinity, duration: 1.2 }}
          style={{ color: "var(--accent)", fontSize: "12px" }}
        >
          ...
        </motion.span>
      </div>

      {/* Top row: score ring + bars skeleton */}
      <div style={{ display: "flex", gap: "24px", alignItems: "flex-start" }}>
        {/* Ring skeleton */}
        <div
          className="shimmer"
          style={{ width: "120px", height: "120px", borderRadius: "50%", flexShrink: 0 }}
        />

        {/* Metrics bars skeleton */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "14px", paddingTop: "8px" }}>
          {[80, 65, 90, 55, 75].map((w, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <div className="shimmer" style={{ width: "80px", height: "10px" }} />
              <div className="shimmer" style={{ flex: 1, height: "4px" }} />
              <div className="shimmer" style={{ width: "24px", height: "10px" }} />
            </div>
          ))}
        </div>
      </div>

      {/* Verdict skeleton */}
      <div className="shimmer" style={{ width: "100%", height: "52px", borderRadius: "10px" }} />

      {/* Changes skeleton */}
      {[1, 2, 3].map((i) => (
        <div key={i} className="shimmer" style={{ width: "100%", height: "40px", borderRadius: "10px" }} />
      ))}

      {/* Diff skeleton */}
      <div className="shimmer" style={{ width: "100%", height: "160px", borderRadius: "12px" }} />
    </motion.div>
  );
}
