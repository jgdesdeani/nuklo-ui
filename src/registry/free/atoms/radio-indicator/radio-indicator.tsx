"use client";

import type { ComponentPropsWithoutRef } from "react";
import { motion, useReducedMotion } from "motion/react";
import { pickTransition } from "@/lib/motion-presets";
import { cn } from "@/lib/utils";

export interface RadioIndicatorProps extends Omit<ComponentPropsWithoutRef<"span">, "children"> {
  checked: boolean;
}

/** Visual only. The parent control owns the radio role and keyboard behavior. */
export function RadioIndicator({ checked, className, ...props }: RadioIndicatorProps) {
  const transition = pickTransition("settle", useReducedMotion());

  return (
    <span
      aria-hidden="true"
      {...props}
      className={cn(
        "grid size-5 shrink-0 place-items-center rounded-full border transition-colors motion-reduce:transition-none",
        checked ? "border-core bg-core" : "border-input bg-card",
        className,
      )}
    >
      <motion.span
        className="size-2 rounded-full bg-core-foreground"
        initial={false}
        animate={{ scale: checked ? 1 : 0 }}
        transition={transition}
      />
    </span>
  );
}
