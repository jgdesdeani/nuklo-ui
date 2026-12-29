"use client";

import { useState, type ComponentPropsWithoutRef, type ReactNode } from "react";
import * as RadixDialog from "@radix-ui/react-dialog";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { pickTransition } from "@/lib/motion-presets";
import { cn } from "@/lib/utils";

export interface DialogProps extends Omit<ComponentPropsWithoutRef<"div">, "title"> {
  title: string;
  description?: ReactNode;
  /** One focusable element that opens the dialog. Leave it out to control `open` yourself. */
  trigger?: ReactNode;
  /** Buttons at the bottom. Wrap one in `DialogClose` to close on click. */
  footer?: ReactNode;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  closeLabel?: string;
  /** Hides the header and padding. The title stays available to screen readers. */
  bare?: boolean;
}

export const DialogClose = RadixDialog.Close;

export function Dialog({
  title,
  description,
  trigger,
  footer,
  open,
  onOpenChange,
  closeLabel = "Close",
  bare = false,
  className,
  children,
  ...props
}: DialogProps) {
  const transition = pickTransition("quick", useReducedMotion());
  const [internalOpen, setInternalOpen] = useState(false);
  const isOpen = open ?? internalOpen;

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
            <div className="pointer-events-none fixed inset-0 z-50 grid place-items-center p-4">
              <RadixDialog.Content forceMount asChild {...(description ? {} : { "aria-describedby": undefined })}>
                <motion.div
                  className="pointer-events-auto w-full max-w-md outline-none"
                  initial={{ opacity: 0, scale: 0.97, y: 8 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98, y: 4 }}
                  transition={transition}
                >
                  <div
                    {...props}
                    className={cn(
                      "relative max-h-[calc(100dvh-2rem)] overflow-y-auto rounded-xl border border-border bg-card text-sm text-card-foreground shadow-lg",
                      !bare && "p-6",
                      className,
                    )}
                  >
                    <RadixDialog.Title className={bare ? "sr-only" : "pr-8 text-base font-medium"}>
                      {title}
                    </RadixDialog.Title>
                    {description && (
                      <RadixDialog.Description className={bare ? "sr-only" : "mt-1.5 text-pretty text-muted-foreground"}>
                        {description}
                      </RadixDialog.Description>
                    )}
                    {children && <div className={cn(!bare && "mt-5")}>{children}</div>}
                    {footer && <div className="mt-6 flex flex-wrap justify-end gap-2">{footer}</div>}
                    {!bare && (
                      <RadixDialog.Close
                        aria-label={closeLabel}
                        className="absolute top-4 right-4 grid size-8 place-items-center rounded-md text-muted-foreground outline-none hover:bg-secondary hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className="size-4">
                          <path d="m4 4 8 8m0-8-8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                        </svg>
                      </RadixDialog.Close>
                    )}
                  </div>
                </motion.div>
              </RadixDialog.Content>
            </div>
          </RadixDialog.Portal>
        )}
      </AnimatePresence>
    </RadixDialog.Root>
  );
}
