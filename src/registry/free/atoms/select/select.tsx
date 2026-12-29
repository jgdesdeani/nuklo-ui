"use client";

import type { ComponentPropsWithoutRef, ReactNode } from "react";
import * as RadixSelect from "@radix-ui/react-select";
import { cn } from "@/lib/utils";

export interface SelectOption {
  value: string;
  label: string;
  description?: ReactNode;
  disabled?: boolean;
}

export interface SelectProps
  extends Omit<ComponentPropsWithoutRef<typeof RadixSelect.Trigger>, "value" | "defaultValue" | "children" | "asChild" | "name"> {
  options: readonly SelectOption[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  placeholder?: string;
  /** Sends the value with the form around it. */
  name?: string;
  required?: boolean;
}

/** Label it with `aria-label` or a `label` that points to its `id`. */
export function Select({
  options,
  value,
  defaultValue,
  onValueChange,
  placeholder = "Select",
  name,
  required,
  disabled,
  className,
  ...props
}: SelectProps) {
  return (
    <RadixSelect.Root
      value={value}
      defaultValue={defaultValue}
      onValueChange={onValueChange}
      name={name}
      required={required}
      disabled={disabled}
    >
      <RadixSelect.Trigger
        {...props}
        className={cn(
          "flex h-9 w-full min-w-0 items-center justify-between gap-2 rounded-md border border-input bg-card px-3 text-sm text-card-foreground shadow-xs",
          "outline-none focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring data-placeholder:text-muted-foreground",
          "aria-invalid:border-destructive aria-invalid:focus-visible:ring-destructive disabled:cursor-not-allowed disabled:opacity-50",
          className,
        )}
      >
        <span className="truncate">
          <RadixSelect.Value placeholder={placeholder} />
        </span>
        <RadixSelect.Icon className="shrink-0 text-muted-foreground">
          <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className="size-4">
            <path d="m5 6.5 3 3 3-3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </RadixSelect.Icon>
      </RadixSelect.Trigger>
      <RadixSelect.Portal>
        <RadixSelect.Content
          position="popper"
          sideOffset={6}
          collisionPadding={8}
          className={cn(
            "z-50 max-h-(--radix-select-content-available-height) min-w-(--radix-select-trigger-width) origin-(--radix-select-content-transform-origin) overflow-hidden rounded-xl border border-border bg-card text-sm text-card-foreground shadow-lg",
            "transition-[opacity,scale] duration-150 starting:scale-96 starting:opacity-0 motion-reduce:transition-none",
          )}
        >
          <RadixSelect.Viewport className="p-1.5">
            {options.map((option) => (
              <RadixSelect.Item
                key={option.value}
                value={option.value}
                disabled={option.disabled}
                className="relative cursor-default rounded-md py-2 pr-9 pl-2.5 outline-none select-none data-disabled:opacity-50 data-highlighted:bg-secondary"
              >
                <RadixSelect.ItemText>{option.label}</RadixSelect.ItemText>
                {option.description && <span className="block text-muted-foreground">{option.description}</span>}
                <RadixSelect.ItemIndicator className="absolute top-2.5 right-2.5 text-accent-foreground">
                  <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className="size-4">
                    <path d="m3.5 8.5 3 3 6-7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </RadixSelect.ItemIndicator>
              </RadixSelect.Item>
            ))}
          </RadixSelect.Viewport>
        </RadixSelect.Content>
      </RadixSelect.Portal>
    </RadixSelect.Root>
  );
}
