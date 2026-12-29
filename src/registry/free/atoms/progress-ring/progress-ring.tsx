"use client";

import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { pickTransition } from "@/lib/motion-presets";
import { cn } from "@/lib/utils";

export interface ProgressRingProps extends Omit<ComponentPropsWithoutRef<"div">, "role"> {
  /** Accessible name, such as "Storage used". */
  "aria-label": string;
  /** From 0 to 100. */
  value: number;
  /** Shown in the middle. */
  children?: ReactNode;
}

export function ProgressRing({ value, children, className, ...props }: ProgressRingProps) {
  const transition = pickTransition("reveal", useReducedMotion());
  const amount = Math.min(Math.max(value, 0), 100);

  return (
    <div
      {...props}
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(amount)}
      className={cn("relative grid size-28 place-items-center", className)}
    >
      <svg viewBox="0 0 100 100" fill="none" aria-hidden="true" className="absolute inset-0 -rotate-90">
        <circle cx="50" cy="50" r="44" strokeWidth="8" className="stroke-border" />
        <motion.circle
          cx="50"
          cy="50"
          r="44"
          strokeWidth="8"
          strokeLinecap="round"
          className="stroke-core"
          initial={false}
          animate={{ pathLength: amount / 100, opacity: amount === 0 ? 0 : 1 }}
          transition={transition}
        />
      </svg>
      {children}
    </div>
  );
}
