import type { ButtonHTMLAttributes } from "react";

export type ButtonVariant = "primary" | "secondary" | "cta";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-400 focus-visible:ring-offset-2 focus-visible:ring-offset-background";

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-accent-500 text-white shadow-[var(--shadow-button)] hover:bg-accent-400 hover:shadow-[var(--shadow-button-hover)]",
  secondary:
    "glass text-foreground hover:border-foreground/20 hover:bg-foreground/[0.06]",
  // Shared booking-CTA treatment: gradient bg, glow, hover lift — reuse everywhere a
  // primary "Book Discovery/Strategy Call" button appears so they stay in sync.
  cta:
    "!font-semibold bg-gradient-to-r from-indigo-600 via-violet-600 to-purple-600 text-white shadow-[0_20px_45px_-12px_rgba(99,102,241,0.55)] hover:-translate-y-0.5 hover:shadow-[0_25px_55px_-12px_rgba(99,102,241,0.75)]",
};

export function buttonClasses(variant: ButtonVariant = "primary", className = "") {
  return `${base} ${variants[variant]} ${className}`;
}

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
}

export default function Button({ variant = "primary", className = "", ...props }: ButtonProps) {
  return <button className={buttonClasses(variant, className)} {...props} />;
}
