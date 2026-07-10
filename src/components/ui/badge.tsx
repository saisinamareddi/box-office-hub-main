import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
  {
    variants: {
      variant: {
        default: "border-transparent bg-primary text-primary-foreground hover:bg-primary/80",
        secondary: "border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80",
        destructive: "border-transparent bg-destructive text-destructive-foreground hover:bg-destructive/80",
        outline: "text-foreground border-border",
        blockbuster: "border-transparent bg-gradient-to-r from-[hsl(43,90%,55%)] to-[hsl(25,95%,50%)] text-primary-foreground shadow-[0_4px_30px_-5px_hsl(43,90%,55%,0.3)]",
        hit: "border-transparent bg-gradient-to-r from-[hsl(142,70%,45%)] to-[hsl(152,70%,40%)] text-[hsl(220,20%,6%)]",
        average: "border-transparent bg-gradient-to-r from-[hsl(38,92%,50%)] to-[hsl(28,92%,50%)] text-[hsl(220,20%,6%)]",
        flop: "border-transparent bg-gradient-to-r from-[hsl(0,72%,51%)] to-[hsl(350,72%,45%)] text-[hsl(45,20%,95%)]",
        language: "border-[hsl(var(--primary)/0.3)] bg-[hsl(var(--primary)/0.1)] text-primary",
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
