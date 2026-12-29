"use client";

import type { ComponentPropsWithoutRef, MouseEvent, Ref } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { pickTransition } from "@/lib/motion-presets";
import { buttonVariants, type ButtonVariants } from "./button-variants";

export interface ButtonProps
  extends ComponentPropsWithoutRef<"button">,
    ButtonVariants {
  ref?: Ref<HTMLButtonElement>;
  /** Shows a spinner and ignores clicks. The button keeps its width and focus. */
  loading?: boolean;
}

export function Button({
  className,
  variant,
  size,
  loading = false,
  type = "button",
  onClick,
  children,
  "aria-disabled": ariaDisabled,
  ...props
}: ButtonProps) {
  const transition = pickTransition("quick", useReducedMotion());

  function handleClick(event: MouseEvent<HTMLButtonElement>) {
    if (loading) {
      event.preventDefault();
      event.stopPropagation();
      return;
    }
    onClick?.(event);
  }

  return (
    <button
      {...props}
      type={type}
      onClick={handleClick}
      aria-busy={loading || undefined}
      aria-disabled={loading || ariaDisabled}
      className={buttonVariants({ variant, size, className })}
    >
      <motion.span
        className="inline-flex items-center gap-2"
        initial={false}
        animate={{ opacity: loading ? 0 : 1, y: loading ? -4 : 0 }}
        transition={transition}
      >
        {children}
      </motion.span>
      <AnimatePresence initial={false}>
        {loading && (
          <motion.span
            key="spinner"
            aria-hidden="true"
            className="absolute inset-0 grid place-items-center"
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 4 }}
            transition={transition}
          >
            <svg viewBox="0 0 16 16" fill="none" className="size-4 animate-spin motion-reduce:animate-none">
              <circle cx="8" cy="8" r="6.5" stroke="currentColor" strokeWidth="2" opacity="0.3" />
              <path d="M8 1.5A6.5 6.5 0 0 1 14.5 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  );
}
