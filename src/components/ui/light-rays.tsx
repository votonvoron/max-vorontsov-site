"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";

export interface LightRaysProps {
  /** Количество лучей */
  count?: number;
  /** Цвет лучей (rgba) */
  color?: string;
  /** Размытие в px */
  blur?: number;
  /** Длина лучей */
  length?: string;
  /** Скорость анимации (секунды) */
  speed?: number;
  /** Включить мягкое радиальное свечение сверху (ambient glow) */
  ambient?: boolean;
  className?: string;
}

function seeded(i: number, max: number) {
  const x = Math.sin(i * 12.9898) * 43758.5453;
  return (x - Math.floor(x)) * max;
}

/**
 * Световые лучи сверху в стиле Magic UI — лучи идут от верхней части контейнера вниз,
 * с мягким свечением и лёгкой анимацией.
 */
export function LightRays({
  count = 9,
  color = "rgba(255, 255, 255, 0.9)",
  blur = 24,
  length = "95%",
  speed = 12,
  ambient = true,
  className = "",
}: LightRaysProps) {
  const rays = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        left: `${(i / Math.max(1, count - 1)) * 100}%`,
        width: `${30 + seeded(i + 1, 100)}%`,
        rotation: -15 + seeded(i + 2, 30),
        delay: seeded(i + 3, 1.5),
        duration: speed + (seeded(i + 4, 1) - 0.5) * 6,
      })),
    [count, speed]
  );

  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      aria-hidden
    >
      {/* Мягкое радиальное свечение сверху (ambient glow) */}
      {ambient && (
        <div
          className="absolute inset-0"
          style={{
            background: `radial-gradient(
              ellipse 160% 120% at 50% -20%,
              rgba(255, 255, 255, 0.85) 0%,
              rgba(255, 255, 255, 0.45) 25%,
              rgba(255, 255, 255, 0.15) 50%,
              rgba(255, 255, 255, 0.04) 70%,
              transparent 90%
            )`,
            mixBlendMode: "screen",
          }}
        />
      )}

      {/* Лучи: от верхнего края вниз */}
      {rays.map((ray) => (
        <motion.div
          key={ray.id}
          className="absolute top-0 origin-top"
          style={{
            left: ray.left,
            width: ray.width,
            height: length,
            transform: `translateX(-50%) rotate(${ray.rotation}deg)`,
            background: `linear-gradient(
              to bottom,
              ${color} 0%,
              rgba(255,255,255,0.5) 18%,
              rgba(255,255,255,0.2) 40%,
              rgba(255,255,255,0.06) 60%,
              transparent 80%,
              transparent 100%
            )`,
            filter: `blur(${blur}px)`,
            mixBlendMode: "screen",
          }}
          initial={{ opacity: 0.85 }}
          animate={{
            opacity: [0.85, 1, 0.85],
          }}
          transition={{
            duration: ray.duration,
            delay: ray.delay,
            repeat: Infinity,
            repeatType: "reverse",
          }}
        />
      ))}
    </div>
  );
}
