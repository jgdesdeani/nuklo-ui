"use client";

import type { ComponentPropsWithoutRef, ReactNode } from "react";
import * as RadixTooltip from "@radix-ui/react-tooltip";
import { cn } from "@/lib/utils";

export interface TooltipProps extends Omit<ComponentPropsWithoutRef<typeof RadixTooltip.Content>, "content"> {
  content: ReactNode;
  /** One focusable element, such as a button. */
  children: ReactNode;
  delay?: number;
}

export function Tooltip({ content, children, delay = 300, sideOffset = 6, className, ...props }: TooltipProps) {
  return (
    <RadixTooltip.Provider delayDuration={delay}>
      <RadixTooltip.Root>
        <RadixTooltip.Trigger asChild>{children}</RadixTooltip.Trigger>
        <RadixTooltip.Portal>
          <RadixTooltip.Content
            {...props}
            sideOffset={sideOffset}
            className={cn(
              "z-50 max-w-64 rounded-md bg-primary px-3 py-1.5 text-sm text-primary-foreground shadow-md",
              className,
            )}
          >
            {content}
          </RadixTooltip.Content>
        </RadixTooltip.Portal>
      </RadixTooltip.Root>
    </RadixTooltip.Provider>
  );
}
