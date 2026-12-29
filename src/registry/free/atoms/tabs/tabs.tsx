"use client";

import { useId, useState, type ComponentPropsWithoutRef, type ReactNode } from "react";
import * as RadixTabs from "@radix-ui/react-tabs";
import { motion, useReducedMotion } from "motion/react";
import { pickTransition } from "@/lib/motion-presets";
import { cn } from "@/lib/utils";

export interface TabItem {
  value: string;
  label: ReactNode;
  content: ReactNode;
  disabled?: boolean;
}

export interface TabsProps extends Omit<ComponentPropsWithoutRef<typeof RadixTabs.Root>, "children" | "asChild"> {
  items: readonly TabItem[];
  /** Accessible name of the row of tabs. */
  label: string;
}

export function Tabs({ items, label, value, defaultValue, onValueChange, className, ...props }: TabsProps) {
  const id = useId();
  const transition = pickTransition("settle", useReducedMotion());
  const [internalValue, setInternalValue] = useState(defaultValue ?? items[0]?.value);
  const selected = value ?? internalValue;

  function handleValueChange(next: string) {
    setInternalValue(next);
    onValueChange?.(next);
  }

  return (
    <RadixTabs.Root {...props} value={selected} onValueChange={handleValueChange} className={cn("w-full text-sm", className)}>
      <RadixTabs.List aria-label={label} className="flex gap-5 overflow-x-auto border-b border-border">
        {items.map((item) => (
          <RadixTabs.Trigger
            key={item.value}
            value={item.value}
            disabled={item.disabled}
            className={cn(
              "relative shrink-0 rounded-sm py-2.5 font-medium text-muted-foreground transition-colors outline-none hover:text-foreground motion-reduce:transition-none",
              "focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset disabled:pointer-events-none disabled:opacity-50 data-[state=active]:text-foreground",
            )}
          >
            {item.label}
            {selected === item.value && (
              <motion.span layoutId={id} transition={transition} className="absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-core" />
            )}
          </RadixTabs.Trigger>
        ))}
      </RadixTabs.List>
      {items.map((item) => (
        <RadixTabs.Content key={item.value} value={item.value} className="rounded-sm pt-4 outline-none focus-visible:ring-2 focus-visible:ring-ring">
          {item.content}
        </RadixTabs.Content>
      ))}
    </RadixTabs.Root>
  );
}
