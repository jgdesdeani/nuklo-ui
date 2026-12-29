import type { ComponentPropsWithoutRef } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const fillVariants = cva("h-full origin-left rounded-full transition-[width] duration-500 ease-out motion-reduce:transition-none", {
  variants: {
    tone: { core: "bg-core", warning: "bg-warning-foreground", destructive: "bg-destructive" },
  },
  defaultVariants: { tone: "core" },
});

export interface ProgressProps
  extends Omit<ComponentPropsWithoutRef<"div">, "children" | "role">,
    VariantProps<typeof fillVariants> {
  value: number;
  max?: number;
}

/** Name it with `aria-label` or `aria-labelledby`. */
export function Progress({ value, max = 100, tone, className, ...props }: ProgressProps) {
  const current = Math.min(max, Math.max(0, value));
  return (
    <div
      {...props}
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={current}
      className={cn("h-1.5 w-full overflow-hidden rounded-full bg-secondary", className)}
    >
      <div className={fillVariants({ tone })} style={{ width: `${max > 0 ? (current / max) * 100 : 0}%` }} />
    </div>
  );
}
