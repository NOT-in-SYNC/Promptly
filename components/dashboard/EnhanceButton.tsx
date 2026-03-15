"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, ArrowRight, Loader2 } from "lucide-react";

interface EnhanceButtonProps {
  onClick: () => Promise<void>;
  isLoading: boolean;
  disabled: boolean;
}

export function EnhanceButton({ onClick, isLoading, disabled }: EnhanceButtonProps) {
  return (
    <motion.button
      onClick={isLoading || disabled ? undefined : onClick}
      whileHover={disabled || isLoading ? {} : { scale: 1.02, filter: "brightness(1.1)" }}
      whileTap={disabled || isLoading ? {} : { scale: 0.97 }}
      disabled={disabled || isLoading}
      style={{
        width: "100%",
        height: "52px",
        borderRadius: "10px",
        border: "none",
        background: disabled
          ? "rgba(124,92,252,0.3)"
          : "linear-gradient(135deg, var(--accent), var(--accent-dark))",
        color: "white",
        fontFamily: "var(--font-sans)",
        fontSize: "15px",
        fontWeight: 600,
        letterSpacing: "0.05em",
        cursor: disabled || isLoading ? "not-allowed" : "pointer",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: "8px",
        transition: "box-shadow 0.25s ease",
        boxShadow: disabled ? "none" : "0 4px 20px rgba(124,92,252,0.4), 0 2px 0 rgba(255,255,255,0.05) inset",
        willChange: "transform",
      }}
      onMouseEnter={(e) => {
        if (!disabled && !isLoading) {
          (e.currentTarget as HTMLButtonElement).style.boxShadow =
            "0 8px 32px rgba(124,92,252,0.55), 0 2px 0 rgba(255,255,255,0.05) inset";
          (e.currentTarget as HTMLButtonElement).style.transform = "translateY(-1px)";
        }
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLButtonElement).style.boxShadow =
          "0 4px 20px rgba(124,92,252,0.4), 0 2px 0 rgba(255,255,255,0.05) inset";
        (e.currentTarget as HTMLButtonElement).style.transform = "translateY(0)";
      }}
    >
      <AnimatePresence mode="wait">
        {isLoading ? (
          <motion.span
            key="loading"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            style={{ display: "flex", alignItems: "center", gap: "8px" }}
          >
            <Loader2 size={16} style={{ animation: "spin 1s linear infinite" }} />
            Analyzing...
          </motion.span>
        ) : (
          <motion.span
            key="idle"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            style={{ display: "flex", alignItems: "center", gap: "8px" }}
          >
            <Sparkles size={16} />
            Enhance Prompt
            <ArrowRight size={15} />
          </motion.span>
        )}
      </AnimatePresence>
    </motion.button>
  );
}
