"use client";

import { useState, type ComponentPropsWithoutRef, type ReactNode } from "react";
import * as RadixDialog from "@radix-ui/react-dialog";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { pickTransition } from "@/lib/motion-presets";
import { cn } from "@/lib/utils";

export interface DrawerProps extends Omit<ComponentPropsWithoutRef<"div">, "title"> {
  title: string;
  description?: ReactNode;
  /** One focusable element that opens the drawer. Leave it out to control `open` yourself. */
  trigger?: ReactNode;
  /** Stays in view while the content scrolls. */
  footer?: ReactNode;
  side?: "left" | "right";
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  closeLabel?: string;
}

export const DrawerClose = RadixDialog.Close;

export function Drawer({
  title,
  description,
  trigger,
  footer,
  side = "right",
  open,
  onOpenChange,
  closeLabel = "Close",
  className,
  children,
  ...props
}: DrawerProps) {
  const transition = pickTransition("reveal", useReducedMotion());
  const [internalOpen, setInternalOpen] = useState(false);
  const isOpen = open ?? internalOpen;
  const hidden = { x: side === "right" ? "104%" : "-104%" };

  function handleOpenChange(next: boolean) {
    setInternalOpen(next);
    onOpenChange?.(next);
  }

  return (
    <RadixDialog.Root open={isOpen} onOpenChange={handleOpenChange}>
      {trigger && <RadixDialog.Trigger asChild>{trigger}</RadixDialog.Trigger>}
      <AnimatePresence>
        {isOpen && (
          <RadixDialog.Portal forceMount>
            <RadixDialog.Overlay forceMount asChild>
              <motion.div
                className="fixed inset-0 z-50 bg-background/70 backdrop-blur-xs"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={transition}
              />
            </RadixDialog.Overlay>
            <RadixDialog.Content forceMount asChild {...(description ? {} : { "aria-describedby": undefined })}>
              <motion.div
                className={cn(
                  "fixed inset-y-2 z-50 w-[calc(100%-1rem)] max-w-md outline-none",
                  side === "right" ? "right-2" : "left-2",
                )}
                initial={hidden}
                animate={{ x: 0 }}
                exit={hidden}
                transition={transition}
              >
                <div
                  {...props}
                  className={cn(
                    "flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card text-sm text-card-foreground shadow-lg",
                    className,
                  )}
                >
                  <div className="flex items-start justify-between gap-4 px-6 pt-5 pb-4">
                    <div>
                      <RadixDialog.Title className="text-base font-medium">{title}</RadixDialog.Title>
                      {description && (
                        <RadixDialog.Description className="mt-1 text-pretty text-muted-foreground">
                          {description}
                        </RadixDialog.Description>
                      )}
                    </div>
                    <RadixDialog.Close
                      aria-label={closeLabel}
                      className="-mr-2 grid size-8 shrink-0 place-items-center rounded-md text-muted-foreground outline-none hover:bg-secondary hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className="size-4">
                        <path d="m4 4 8 8m0-8-8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                      </svg>
                    </RadixDialog.Close>
                  </div>
                  <div className="min-h-0 flex-1 overflow-y-auto px-6 py-2">{children}</div>
                  {footer && <div className="flex justify-end gap-2 border-t border-border px-6 py-4">{footer}</div>}
                </div>
              </motion.div>
            </RadixDialog.Content>
          </RadixDialog.Portal>
        )}
      </AnimatePresence>
    </RadixDialog.Root>
  );
}
