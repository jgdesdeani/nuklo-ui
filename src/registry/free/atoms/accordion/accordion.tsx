"use client";

import { useId, useState, type ComponentPropsWithoutRef, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { pickTransition } from "@/lib/motion-presets";
import { cn } from "@/lib/utils";

export interface AccordionItem {
  id: string;
  title: ReactNode;
  content: ReactNode;
}

export interface AccordionProps extends Omit<ComponentPropsWithoutRef<"div">, "children"> {
  items: readonly AccordionItem[];
  /** The item open at first. */
  defaultOpen?: string;
}

/** One item is open at a time. */
export function Accordion({ items, defaultOpen, className, ...props }: AccordionProps) {
  const baseId = useId();
  const transition = pickTransition("reveal", useReducedMotion());
  const [open, setOpen] = useState<string | null>(defaultOpen ?? null);

  return (
    <div {...props} className={cn("w-full", className)}>
      {items.map((item) => {
        const expanded = open === item.id;
        const panelId = `${baseId}-${item.id}`;
        return (
          <div key={item.id} className="border-b border-border">
            <h3>
              <button
                type="button"
                aria-expanded={expanded}
                aria-controls={panelId}
                onClick={() => setOpen(expanded ? null : item.id)}
                className="flex w-full items-center justify-between gap-6 rounded-sm py-4 text-left text-sm font-medium outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {item.title}
                <svg
                  viewBox="0 0 16 16"
                  aria-hidden="true"
                  className={cn(
                    "size-4 shrink-0 text-muted-foreground transition-transform duration-300 motion-reduce:transition-none",
                    expanded && "rotate-45",
                  )}
                >
                  <path d="M8 3v10M3 8h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </button>
            </h3>
            <div id={panelId}>
              <AnimatePresence initial={false}>
                {expanded && (
                  <motion.div
                    className="overflow-hidden"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={transition}
                  >
                    <div className="pr-10 pb-5 text-sm leading-relaxed text-pretty text-muted-foreground">
                      {item.content}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        );
      })}
    </div>
  );
}
