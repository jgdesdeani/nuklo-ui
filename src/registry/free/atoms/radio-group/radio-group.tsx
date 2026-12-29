"use client";

import { useId, type ComponentPropsWithoutRef, type ReactNode } from "react";
import * as Radio from "@radix-ui/react-radio-group";
import { cn } from "@/lib/utils";

export interface RadioOption {
  value: string;
  label: ReactNode;
  description?: ReactNode;
  disabled?: boolean;
}

export interface RadioGroupProps extends Omit<ComponentPropsWithoutRef<typeof Radio.Root>, "children" | "asChild"> {
  options: readonly RadioOption[];
}

/** Label the group with `aria-label` or `aria-labelledby`. */
export function RadioGroup({ options, className, ...props }: RadioGroupProps) {
  const id = useId();
  return (
    <Radio.Root {...props} className={cn("grid gap-3.5 text-sm", className)}>
      {options.map((option) => {
        const itemId = `${id}-${option.value}`;
        return (
          <div key={option.value} className="flex items-start gap-3">
            <Radio.Item
              id={itemId}
              value={option.value}
              disabled={option.disabled}
              aria-describedby={option.description ? `${itemId}-hint` : undefined}
              className="grid size-5 shrink-0 place-items-center rounded-full border border-input bg-card outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:opacity-50 data-[state=checked]:border-core data-[state=checked]:bg-core"
            >
              <Radio.Indicator className="size-2 rounded-full bg-core-foreground transition-[scale] duration-150 starting:scale-0 motion-reduce:transition-none" />
            </Radio.Item>
            <div className={cn(option.disabled && "opacity-50")}>
              <label htmlFor={itemId} className="block font-medium">{option.label}</label>
              {option.description && <p id={`${itemId}-hint`} className="mt-0.5 text-muted-foreground">{option.description}</p>}
            </div>
          </div>
        );
      })}
    </Radio.Root>
  );
}
