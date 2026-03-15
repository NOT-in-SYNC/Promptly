"use client";

import { useEffect, useRef, useState } from "react";

const CATEGORIES = [
  { keywords: ["code","function","api","react","typescript","python","script","debug","error","sql","git","css","html","node","bash"], label: "coding",   color: "var(--cat-coding)" },
  { keywords: ["write","blog","article","poem","story","essay","copy","headline","caption","email","letter"], label: "writing",  color: "var(--cat-writing)" },
  { keywords: ["analyze","data","metrics","chart","report","extract","summary","compare","research","survey"], label: "analysis", color: "var(--cat-analysis)" },
  { keywords: ["task","schedule","manage","organize","plan","steps","checklist","project","workflow", "priority"], label: "task",     color: "var(--cat-task)" },
  { keywords: ["design","ui","ux","layout","color","logo","brand","visual","illustration","artwork"], label: "creative", color: "var(--cat-creative)" },
];

function detectCategory(text: string): { label: string; color: string } | null {
  if (text.length < 20) return null;
  const lower = text.toLowerCase();
  for (const cat of CATEGORIES) {
    if (cat.keywords.some((kw) => lower.includes(kw))) {
      return { label: cat.label, color: cat.color };
    }
  }
  return { label: "other", color: "var(--cat-other)" };
}

export function PromptTextarea({
  value,
  onChange,
  disabled = false,
}: {
  value: string;
  onChange: (val: string) => void;
  disabled?: boolean;
}) {
  const [category, setCategory] = useState<{ label: string; color: string } | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Auto-resize
  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.max(300, el.scrollHeight)}px`;
  }, [value]);

  // Category detection
  useEffect(() => {
    const t = setTimeout(() => setCategory(detectCategory(value)), 150);
    return () => clearTimeout(t);
  }, [value]);

  return (
    <div style={{ position: "relative", flex: 1, display: "flex", flexDirection: "column" }}>
      {/* Category badge */}
      {category && (
        <div
          style={{
            position: "absolute",
            top: "12px",
            right: "12px",
            zIndex: 2,
            display: "inline-flex",
            alignItems: "center",
            padding: "3px 10px",
            borderRadius: "20px",
            border: `1px solid ${category.color}40`,
            background: `${category.color}15`,
            fontFamily: "var(--font-sans)",
            fontSize: "11px",
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            color: category.color,
            animation: "fade-up 0.2s ease-out",
          }}
        >
          {category.label}
        </div>
      )}

      {/* Textarea */}
      <textarea
        ref={textareaRef}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
        placeholder="Describe anything — a coding task, a creative brief, a business idea..."
        style={{
          flex: 1,
          width: "100%",
          minHeight: "300px",
          resize: "none",
          background: "transparent",
          border: "none",
          outline: "none",
          fontFamily: "var(--font-sans)",
          fontSize: "17px",
          lineHeight: 1.8,
          color: "var(--text-primary)",
          padding: "16px 48px 48px 16px",
          boxSizing: "border-box",
          overflowY: "auto",
          opacity: disabled ? 0.5 : 1,
          cursor: disabled ? "not-allowed" : "text",
        }}
      />

      {/* Char count */}
      <div
        style={{
          position: "absolute",
          bottom: "12px",
          left: "16px",
          fontFamily: "var(--font-sans)",
          fontSize: "13px",
          color: "var(--text-faint)",
        }}
      >
        {value.length} chars
      </div>
    </div>
  );
}
