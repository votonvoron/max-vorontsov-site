"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

interface ProgressProps {
  value: number;
  variant?: "primary" | "secondary" | "muted";
  size?: "default" | "sm" | "lg";
  animated?: boolean;
  showValue?: boolean;
  className?: string;
}

export function Progress({
  value,
  variant = "primary",
  size = "default",
  animated = false,
  showValue = false,
  className,
}: ProgressProps) {
  const clampedValue = Math.min(100, Math.max(0, value));
  const [displayValue, setDisplayValue] = useState(animated ? 0 : clampedValue);

  useEffect(() => {
    if (!animated) return;
    const id = setTimeout(() => setDisplayValue(clampedValue), 80);
    return () => clearTimeout(id);
  }, [clampedValue, animated]);

  const widthValue = animated ? displayValue : clampedValue;

  return (
    <div className={cn("a-progress", className)}>
      <div
        role="progressbar"
        aria-valuenow={clampedValue}
        aria-valuemin={0}
        aria-valuemax={100}
        className="a-progress-track"
      >
        <div
          className={cn(
            "a-progress-fill transition-[width] duration-500 ease-out",
            animated && "transition-[width] duration-700 ease-out"
          )}
          style={{ width: `${widthValue}%` }}
        />
      </div>
      {showValue && (
        <span className="sr-only">{clampedValue}%</span>
      )}
    </div>
  );
}
