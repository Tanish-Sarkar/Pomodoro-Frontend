import * as React from "react";
import { cn } from "@/lib/utils";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "pixel" | "glass" | "success";
}

export function Badge({
  className,
  variant = "glass",
  ...props
}: BadgeProps) {
  const styles = {
    pixel:
      "bg-[#f7c844] text-[#16141c] font-pixel text-[10px] border-2 border-[#16141c] px-2.5 py-1 rounded-md shadow-[0_3px_0_#16141c]",
    glass:
      "bg-white/10 text-white/90 border border-white/20 backdrop-blur-md text-xs font-medium px-3 py-1 rounded-full",
    success:
      "bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 text-xs font-medium px-3 py-1 rounded-full",
  };

  return (
    <span
      className={cn("inline-flex items-center gap-1.5", styles[variant], className)}
      {...props}
    />
  );
}
