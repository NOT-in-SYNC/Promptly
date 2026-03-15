"use client";

import { useEffect, useRef, useState } from "react";

export function CursorGlow() {
  const [isTouch, setIsTouch] = useState(true); // Default true to avoid SSR hydration mismatch
  const glowRef1 = useRef<HTMLDivElement>(null);
  const glowRef2 = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Check if it's a touch device
    if (window.matchMedia("(pointer: coarse)").matches) {
      setIsTouch(true);
      return;
    }
    
    // Not a touch device, enable glow
    setIsTouch(false);

    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let currentX1 = targetX;
    let currentY1 = targetY;
    let currentX2 = targetX;
    let currentY2 = targetY;

    const onMouseMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
    };

    window.addEventListener("mousemove", onMouseMove);

    let animationFrameId: number;

    const update = () => {
      // Lerp for layer 1 (slow)
      currentX1 += (targetX - currentX1) * 0.08;
      currentY1 += (targetY - currentY1) * 0.08;

      // Lerp for layer 2 (fast)
      currentX2 += (targetX - currentX2) * 0.15;
      currentY2 += (targetY - currentY2) * 0.15;

      if (glowRef1.current) {
        glowRef1.current.style.transform = `translate(${currentX1}px, ${currentY1}px)`;
      }
      if (glowRef2.current) {
        glowRef2.current.style.transform = `translate(${currentX2}px, ${currentY2}px)`;
      }

      animationFrameId = requestAnimationFrame(update);
    };

    animationFrameId = requestAnimationFrame(update);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  if (isTouch) return null;

  return (
    <>
      <div
        ref={glowRef1}
        style={{
          position: "fixed",
          width: "600px",
          height: "600px",
          top: "-300px",
          left: "-300px",
          borderRadius: "50%",
          pointerEvents: "none",
          zIndex: 0,
          background:
            "radial-gradient(circle at center, rgba(124, 92, 252, 0.07) 0%, rgba(79, 70, 229, 0.04) 40%, transparent 70%)",
          willChange: "transform",
        }}
      />
      <div
        ref={glowRef2}
        style={{
          position: "fixed",
          width: "200px",
          height: "200px",
          top: "-100px",
          left: "-100px",
          borderRadius: "50%",
          pointerEvents: "none",
          zIndex: 0,
          background:
            "radial-gradient(circle at center, rgba(124, 92, 252, 0.05) 0%, transparent 60%)",
          willChange: "transform",
        }}
      />
    </>
  );
}
