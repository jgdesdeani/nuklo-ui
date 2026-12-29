"use client";

import { useId, useState, type ComponentPropsWithoutRef, type ReactNode } from "react";
import * as RadioGroup from "@radix-ui/react-radio-group";
import { motion, useReducedMotion } from "motion/react";
import { pickTransition } from "@/lib/motion-presets";
import { cn } from "@/lib/utils";

export interface SegmentedOption {
  value: string;
  label: ReactNode;
}

export interface SegmentedControlProps
  extends Omit<ComponentPropsWithoutRef<typeof RadioGroup.Root>, "children" | "asChild"> {
  options: readonly SegmentedOption[];
}

/** Label the group with `aria-label` or `aria-labelledby`. */
export function SegmentedControl({
  options,
  value,
  defaultValue,
  onValueChange,
  className,
  ...props
}: SegmentedControlProps) {
  const id = useId();
  const transition = pickTransition("settle", useReducedMotion());
  const [internalValue, setInternalValue] = useState(defaultValue ?? options[0]?.value ?? null);
  const selected = value === undefined ? internalValue : value;

  function handleValueChange(next: string) {
    setInternalValue(next);
    onValueChange?.(next);
  }

  return (
    <RadioGroup.Root
      orientation="horizontal"
      {...props}
      value={selected}
      onValueChange={handleValueChange}
      className={cn("inline-flex rounded-lg bg-secondary p-0.5", className)}
    >
      {options.map((option) => (
        <RadioGroup.Item
          key={option.value}
          value={option.value}
          className={cn(
            "relative h-8 shrink-0 rounded-md px-3 text-sm font-medium whitespace-nowrap outline-none focus-visible:ring-2 focus-visible:ring-ring",
            selected === option.value ? "text-foreground" : "text-muted-foreground hover:text-foreground",
          )}
        >
          {selected === option.value && (
            <motion.span layoutId={id} transition={transition} className="absolute inset-0 rounded-md bg-raised shadow-sm" />
          )}
          <span className="relative inline-flex items-center gap-1.5">{option.label}</span>
        </RadioGroup.Item>
      ))}
    </RadioGroup.Root>
  );
}
