"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

type SwitchProps = {
  checked: boolean;
  onCheckedChange: (next: boolean) => void;
  children?: React.ReactNode;
  className?: string;
  disabled?: boolean;
};

export function Switch({
  checked,
  onCheckedChange,
  children,
  className,
  disabled,
}: SwitchProps) {
  return (
    <button
      type="button"
      aria-pressed={checked}
      aria-label={typeof children === "string" ? children : "Switch"}
      disabled={disabled}
      onClick={() => onCheckedChange(!checked)}
      className={cn(
        "a-switch",
        className,
        disabled && "opacity-60 cursor-not-allowed"
      )}
      style={{ WebkitTapHighlightColor: "transparent" }}
    >
      <span className={cn("a-switch-track", checked && "is-on")}>
        <span className={cn("a-switch-thumb", checked && "is-on")} />
      </span>
      {children ? <span className="a-switch-label">{children}</span> : null}
    </button>
  );
}


