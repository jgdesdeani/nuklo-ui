"use client";

import type { ComponentPropsWithoutRef, ReactNode } from "react";
import * as RadixPopover from "@radix-ui/react-popover";
import { cn } from "@/lib/utils";

export interface PopoverProps extends ComponentPropsWithoutRef<typeof RadixPopover.Content> {
  /** One focusable element that opens the popover. */
  trigger: ReactNode;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

export const PopoverClose = RadixPopover.Close;

/** Name the panel with `aria-label` or `aria-labelledby`. */
export function Popover({ trigger, open, onOpenChange, align = "start", sideOffset = 6, className, ...props }: PopoverProps) {
  return (
    <RadixPopover.Root open={open} onOpenChange={onOpenChange}>
      <RadixPopover.Trigger asChild>{trigger}</RadixPopover.Trigger>
      <RadixPopover.Portal>
        <RadixPopover.Content
          collisionPadding={8}
          {...props}
          align={align}
          sideOffset={sideOffset}
          className={cn(
            "z-50 w-72 origin-(--radix-popover-content-transform-origin) rounded-xl border border-border bg-card p-4 text-sm text-card-foreground shadow-lg outline-none",
            "transition-[opacity,scale] duration-150 starting:scale-96 starting:opacity-0 motion-reduce:transition-none",
            className,
          )}
        />
      </RadixPopover.Portal>
    </RadixPopover.Root>
  );
}
