import * as React from "react";
import { cn } from "@/lib/utils";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "dark" | "darkLarge" | "light" | "outlined" | "ghost" | "play";
  size?: "default" | "sm" | "lg" | "icon";
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "dark", size = "default", children, ...props }, ref) => {
    // Base styles: inline-flex, center, bold, focus states
    const baseStyles =
      "inline-flex items-center justify-center font-bold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black-near disabled:pointer-events-none disabled:opacity-50";

    // Typography & Voice: Uppercase + 1.4px tracking for systematic labels
    const isLabelVoice = variant !== "play" && variant !== "ghost" && size !== "icon";
    const typography = isLabelVoice ? "uppercase tracking-[1.4px] text-[14px]" : "text-[14px]";

    // Component variants mapping to DESIGN.md
    const variants = {
      primary:
        "bg-green-spotify text-black-near hover:scale-105 rounded-pill", // Primary brand accent
      dark:
        "bg-surface-mid text-text-white hover:bg-surface-light hover:text-black-near rounded-full-pill", // Dark pill
      darkLarge:
        "bg-surface-dark text-text-white hover:bg-surface-mid rounded-pill", // Dark large pill
      light:
        "bg-surface-light text-surface-dark hover:bg-white rounded-pill", // Light pill
      outlined:
        "bg-transparent text-text-white border border-border-light hover:border-text-white rounded-full-pill", // Outlined pill
      ghost:
        "bg-transparent text-text-silver hover:text-text-white rounded-pill", // Muted actions
      play:
        "bg-green-spotify text-black-near hover:scale-105 rounded-[50%] shadow-medium", // Circular play
    };

    // Component sizes mapping to DESIGN.md
    const sizes = {
      default: "px-4 py-2", // 8px 16px equivalent
      sm: "px-4 py-1 text-[12px]",
      lg: "px-[43px] py-3", // 0px 43px equivalent, using padding x primarily
      icon: "p-3", // 12px padding for circular play or icon
    };

    // Apply specific size overwrites if needed
    const finalSize = variant === "play" ? sizes.icon : variant === "darkLarge" ? sizes.lg : sizes[size];

    return (
      <button
        ref={ref}
        className={cn(baseStyles, typography, variants[variant], finalSize, className)}
        {...props}
      >
        {children}
      </button>
    );
  }
);
Button.displayName = "Button";
