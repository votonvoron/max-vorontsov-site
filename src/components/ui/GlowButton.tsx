"use client";

import { useEffect, useRef } from "react";
import { isDevPerf } from "@/lib/devPerf";

interface GlowButtonProps {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary";
  className?: string;
}

export default function GlowButton({
  href,
  children,
  variant = "primary",
  className = "",
}: GlowButtonProps) {
  const glowRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (isDevPerf) return;
    const glow = glowRef.current;
    if (!glow) return;

    let rafId = 0;
    let pending = { x: 50, y: 50 };
    const onMove = (e: MouseEvent) => {
      pending.x = (e.clientX / window.innerWidth) * 100;
      pending.y = (e.clientY / window.innerHeight) * 100;
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        rafId = 0;
        glow.style.transform = `translate(-${50 - (pending.x - 50) / 5}%, -${50 - (pending.y - 50) / 5}%)`;
      });
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMove);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  const animName = variant === "primary" ? "glowPulsePrimary" : "glowPulseSecondary";
  const pulseFrom = variant === "primary" ? "0.30" : "0.18";
  const pulseTo = variant === "primary" ? "0.40" : "0.28";
  const blurClass = isDevPerf ? "blur-xl" : "blur-3xl";
  const backdropClass = isDevPerf ? "backdrop-blur-sm" : "backdrop-blur-md";

  return (
    <div className="relative inline-flex items-center justify-center group">
      <style>{`
        @keyframes ${animName} {
          0%, 100% { opacity: ${pulseFrom}; }
          50% { opacity: ${pulseTo}; }
        }
      `}</style>
      <div
        ref={glowRef}
        className={`pointer-events-none absolute w-[220%] h-[220%] rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 ${blurClass} ${variant === "primary" ? "opacity-[0.35]" : "opacity-20"}`}
        style={{
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          transition: "transform 150ms ease-out",
          animation: isDevPerf ? "none" : `${animName} 6s ease-in-out infinite`,
        }}
      />
      <a
        href={href}
        role="button"
        className={`relative inline-flex items-center justify-center gap-2 text-sm sm:text-base font-medium tracking-tight text-white whitespace-nowrap bg-white/10 ${backdropClass} border border-white/20 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.06)] transition-[background-color,border-color] duration-300 hover:bg-white/15 hover:border-white/30 focus:outline-none focus:ring-2 focus:ring-white/35 min-h-[52px] [border-radius:var(--ui-radius)] [padding-left:var(--spacing-x)] [padding-right:var(--spacing-x)] [padding-top:var(--spacing-s)] [padding-bottom:var(--spacing-s)] ${className}`}
      >
        {children}
      </a>
    </div>
  );
}
