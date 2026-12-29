"use client";

import { createContext, useContext, useId, useState, type ComponentPropsWithoutRef, type ReactNode } from "react";
import * as RadioGroup from "@radix-ui/react-radio-group";
import { cn } from "@/lib/utils";
import { Badge } from "@/registry/free/atoms/badge";
import { RadioIndicator } from "@/registry/free/atoms/radio-indicator";

const SelectedValueContext = createContext<string | null | undefined>(undefined);

export type RadioCardsProps = ComponentPropsWithoutRef<typeof RadioGroup.Root>;

/** Label the group with `aria-label` or `aria-labelledby`. */
export function RadioCards({ className, value, defaultValue, onValueChange, ...props }: RadioCardsProps) {
  const [internalValue, setInternalValue] = useState(defaultValue ?? null);
  const selected = value === undefined ? internalValue : value;

  function handleValueChange(next: string) {
    setInternalValue(next);
    onValueChange?.(next);
  }

  return (
    <SelectedValueContext value={selected}>
      <RadioGroup.Root
        {...props}
        value={selected}
        onValueChange={handleValueChange}
        className={cn("grid gap-3", className)}
      />
    </SelectedValueContext>
  );
}

export interface RadioCardProps
  extends Omit<ComponentPropsWithoutRef<typeof RadioGroup.Item>, "title" | "children" | "asChild"> {
  title: ReactNode;
  description?: ReactNode;
  /** Short trailing text, such as a price. */
  detail?: ReactNode;
  badge?: ReactNode;
}

export function RadioCard({ title, description, detail, badge, value, className, ...props }: RadioCardProps) {
  const id = useId();
  const selected = useContext(SelectedValueContext);
  if (selected === undefined) throw new Error("RadioCard must be used inside RadioCards");
  const checked = selected === value;

  return (
    <RadioGroup.Item
      aria-labelledby={`${id}-title`}
      aria-describedby={`${id}-info`}
      {...props}
      value={value}
      className={cn(
        "flex w-full items-start gap-3 rounded-lg border bg-card p-3.5 shadow-xs text-left text-card-foreground",
        "transition-colors motion-reduce:transition-none",
        "outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        "disabled:cursor-not-allowed disabled:opacity-50",
        checked ? "border-core bg-accent" : "border-border enabled:hover:bg-muted",
        className,
      )}
    >
      <RadioIndicator checked={checked} />
      <span className="grid min-w-0 flex-1 gap-1">
        <span id={`${id}-title`} className="text-sm leading-5 font-medium">
          {title}
        </span>
        <span id={`${id}-info`} className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground">
          {description && <span>{description}</span>}
          {badge && <Badge variant={checked ? "neutral" : "accent"}>{badge}</Badge>}
          {detail && <span className="sr-only">{detail}</span>}
        </span>
      </span>
      {detail && (
        <span aria-hidden="true" className="text-sm leading-5 font-medium tabular-nums">
          {detail}
        </span>
      )}
    </RadioGroup.Item>
  );
}
