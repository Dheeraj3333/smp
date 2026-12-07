import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 active:scale-[0.98] select-none",
  {
    variants: {
      variant: {
        default:
          "bg-[#0A0A0A] text-[#F3F1E8] hover:bg-[#1f1f1f] hover:text-[#C8FF3D] border border-transparent shadow-sm",
        accent:
          "bg-[#C8FF3D] text-[#0A0A0A] font-semibold hover:bg-[#b8f526] shadow-sm",
        outline:
          "border border-[#0A0A0A]/20 bg-transparent text-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-[#F3F1E8] hover:border-[#0A0A0A]",
        secondary:
          "bg-[#EAE7DC] text-[#0A0A0A] hover:bg-[#ded9cb] border border-[#0A0A0A]/10",
        ghost:
          "text-[#0A0A0A] hover:bg-[#0A0A0A]/5 hover:text-[#0A0A0A]",
        link:
          "text-[#0A0A0A] underline-offset-4 hover:underline p-0 h-auto",
        dark:
          "bg-[#F3F1E8] text-[#0A0A0A] hover:bg-[#C8FF3D] font-medium",
      },
      size: {
        default: "h-11 px-6 py-2 rounded-full",
        sm: "h-9 px-4 text-xs rounded-full",
        lg: "h-14 px-8 text-base rounded-full font-semibold",
        icon: "size-10 rounded-full",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        data-cursor="button"
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
