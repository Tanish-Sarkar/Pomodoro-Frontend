import * as React from "react";
import { cn } from "@/lib/utils";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "pixel" | "glass" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "pixel", size = "md", ...props }, ref) => {
    const variants = {
      pixel:
        "pixel-btn bg-[#f7c844] text-[#16141c] font-bold hover:bg-[#ffd966]",
      glass:
        "border border-white/20 bg-white/10 text-white backdrop-blur-md hover:bg-white/20 transition-all",
      ghost:
        "text-white/80 hover:text-white hover:bg-white/10 transition-colors",
      danger:
        "pixel-btn bg-[#ef4444] text-white font-bold hover:bg-[#f87171]",
    };

    const sizes = {
      sm: "px-3 py-1.5 text-xs rounded-lg",
      md: "px-5 py-2.5 text-sm rounded-xl",
      lg: "px-7 py-3.5 text-base rounded-xl",
    };

    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:pointer-events-none",
          variants[variant],
          sizes[size],
          className
        )}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";
