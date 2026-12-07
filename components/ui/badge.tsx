import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 px-3 py-1 text-[11px] font-mono uppercase tracking-wider rounded-full font-medium transition-colors select-none",
  {
    variants: {
      variant: {
        default:
          "bg-[#0A0A0A] text-[#F3F1E8] border border-transparent",
        secondary:
          "bg-[#EAE7DC] text-[#0A0A0A] border border-[#0A0A0A]/10",
        outline:
          "border border-[#0A0A0A]/20 text-[#0A0A0A] bg-transparent",
        accent:
          "bg-[#C8FF3D] text-[#0A0A0A] border border-transparent font-bold",
        muted:
          "bg-[#0A0A0A]/5 text-[#77756D] border border-transparent",
        dark:
          "bg-[#1C1C1C] text-[#F3F1E8] border border-white/10",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
