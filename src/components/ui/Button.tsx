"use client";

import type { ReactNode } from "react";
import { cloneElement, isValidElement } from "react";

type ButtonVariant = "primary" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

export interface ButtonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  asChild?: boolean;
  className?: string;
  children: ReactNode;
  /** Only when asChild is false */
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary: "btn btn-primary",
  ghost: "btn btn-ghost",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "btn-sm",
  md: "",
  lg: "btn-lg",
};

export default function Button({
  variant = "primary",
  size = "md",
  asChild = false,
  className = "",
  children,
  type = "button",
  disabled,
}: ButtonProps) {
  const base = variantClasses[variant];
  const sizeClass = sizeClasses[size];
  const combined = [base, sizeClass, className].filter(Boolean).join(" ");

  if (asChild && isValidElement(children)) {
    return cloneElement(children as React.ReactElement<{ className?: string }>, {
      className: [combined, (children as React.ReactElement<{ className?: string }>).props?.className].filter(Boolean).join(" "),
    });
  }

  return (
    <button type={type} className={combined} disabled={disabled}>
      {children}
    </button>
  );
}
