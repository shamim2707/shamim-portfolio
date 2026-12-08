"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

export function AmbientBackground() {
  const prefersReducedMotion = useReducedMotion();
  const [cursor, setCursor] = useState<{ x: number; y: number } | null>(null);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const isCoarse = window.matchMedia("(pointer: coarse)").matches;
    if (isCoarse) return;

    const handleMove = (event: MouseEvent) => {
      setCursor({ x: event.clientX, y: event.clientY });
    };

    const handleLeave = () => setCursor(null);

    window.addEventListener("mousemove", handleMove, { passive: true });
    document.addEventListener("mouseleave", handleLeave);
    return () => {
      window.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseleave", handleLeave);
    };
  }, [prefersReducedMotion]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* Subtle architectural grid */}
      <div className="bg-grid-pattern absolute inset-0 opacity-70" />

      {/* Radial vignette to keep edges deep navy / black */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,transparent_25%,var(--bg-primary)_85%)]" />

      {/* Floating gradient orbs */}
      <div className="animate-float-slow absolute -top-36 -left-24 h-[440px] w-[440px] rounded-full bg-purple-600/20 blur-[120px] dark:bg-purple-600/25" />
      <div className="animate-float-reverse absolute top-1/4 -right-32 h-[480px] w-[480px] rounded-full bg-cyan-500/15 blur-[130px] dark:bg-cyan-500/20" />
      <div className="animate-float-slow absolute -bottom-40 left-1/3 h-[420px] w-[420px] rounded-full bg-blue-600/15 blur-[130px] dark:bg-blue-600/20" />

      {/* Subtle desktop cursor glow */}
      {cursor && !prefersReducedMotion && (
        <div
          className="fixed h-[380px] w-[380px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-purple-500/10 via-blue-500/10 to-cyan-400/10 blur-[80px] transition-opacity duration-300"
          style={{ left: cursor.x, top: cursor.y }}
        />
      )}
    </div>
  );
}
