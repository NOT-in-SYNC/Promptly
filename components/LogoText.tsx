"use client";

import { useRef, useState, useEffect } from "react";

const TARGET_TEXT = "Promptly";
const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz!@#$%";

export default function LogoText() {
  const [text, setText] = useState(TARGET_TEXT);
  const [isScrambling, setIsScrambling] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const handleMouseEnter = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    
    setIsScrambling(true);
    let iteration = 0;

    intervalRef.current = setInterval(() => {
      setText(() => 
        TARGET_TEXT.split("")
          .map((char, index) => {
            if (index < Math.floor(iteration)) {
              return TARGET_TEXT[index];
            }
            return CHARS[Math.floor(Math.random() * CHARS.length)];
          })
          .join("")
      );

      // 600ms total, 30ms each = 20 frames. Target is 8 letters.
      // 8 / 20 = 0.4 letters resolved per frame.
      iteration += 0.4;

      if (iteration >= TARGET_TEXT.length) {
        if (intervalRef.current) clearInterval(intervalRef.current);
        setText(TARGET_TEXT);
        setIsScrambling(false);
      }
    }, 30);
  };

  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  const firstChar = text.charAt(0) || "P";
  const restChars = text.slice(1);

  return (
    <span
      onMouseEnter={handleMouseEnter}
      style={{
        display: "inline-flex",
        alignItems: "center",
        fontFamily: "var(--font-display)",
        fontSize: "22px",
        fontWeight: 400,
        letterSpacing: "-0.02em",
        color: isScrambling ? "#7C5CFC" : "#F5F5F0",
        transition: isScrambling ? "none" : "color 0.2s ease",
        cursor: "pointer",
      }}
    >
      <span
        style={{
          color: "#7C5CFC",
          fontSize: "14px",
          marginRight: "6px",
          animation: "logo-pulse 2.5s ease-in-out infinite",
          display: "inline-block",
        }}
      >
        ✦
      </span>
      <span style={{ fontSize: "26px", lineHeight: "1" }}>{firstChar}</span>
      <span style={{ lineHeight: "1" }}>{restChars}</span>
      
      <style>{`
        @keyframes logo-pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.6; transform: scale(0.85); }
        }
      `}</style>
    </span>
  );
}
