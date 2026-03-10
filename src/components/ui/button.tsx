import * as React from "react";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "gradient";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary: "bg-[#435572]",
  secondary: "bg-[#94AFB6]",
  gradient:
    "bg-gradient-to-l from-[#435572] to-[#94AFB6] hover:from-[#94AFB6] hover:to-[#94AFB6]",
};

export function buttonVariants(options?: {
  variant?: ButtonVariant;
  className?: string;
}) {
  const variant = options?.variant ?? "primary";

  return cn(
    "relative inline-flex items-center justify-center overflow-hidden rounded-[24px]",
    "h-[50px] w-[244px] text-base",
    "text-white font-semibold [font-family:'Schibsted_Grotesk',system-ui,sans-serif]",
    "border-t border-t-[#182232] border-b-[5px] border-b-[#182232] border-l-2 border-l-[#182232] border-r-2 border-r-[#182232]",
    "shadow-md transition-all duration-300 hover:translate-y-[1px] hover:border-b-[2px] hover:shadow-lg",
    "after:content-[''] after:pointer-events-none after:absolute after:inset-0 after:opacity-10 after:z-[-1]",
    "after:[background-image:url('data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%27300%27 height=%27300%27%3E%3Cfilter id=%27noise%27%3E%3CfeTurbulence type=%27fractalNoise%27 baseFrequency=%270.85%27 numOctaves=%274%27 stitchTiles=%27stitch%27/%3E%3CfeColorMatrix type=%27saturate%27 values=%270%27/%3E%3C/filter%3E%3Crect width=%27300%27 height=%27300%27 filter=%27url(%23noise)%27 opacity=%271%27/%3E%3C/svg%3E')]",
    variantClasses[variant],
    options?.className
  );
}

export function Button({
  variant = "primary",
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button className={buttonVariants({ variant, className })} {...props}>
      <span className="relative">{children}</span>
    </button>
  );
}
