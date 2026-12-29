"use client";

import { useState, type ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils";
import { Calendar } from "@/registry/free/atoms/calendar";
import { Popover } from "@/registry/free/atoms/popover";

export interface DatePickerProps extends Omit<ComponentPropsWithoutRef<"button">, "value" | "defaultValue" | "children" | "type"> {
  /** Selected day as `YYYY-MM-DD`. */
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  placeholder?: string;
  locale?: string;
  /** 0 is Sunday, 1 is Monday. */
  weekStartsOn?: 0 | 1;
  calendarLabel?: string;
}

export function DatePicker({
  value,
  defaultValue,
  onValueChange,
  placeholder = "Pick a date",
  locale = "en-US",
  weekStartsOn = 1,
  calendarLabel = "Calendar",
  className,
  ...props
}: DatePickerProps) {
  const [open, setOpen] = useState(false);
  const [internalValue, setInternalValue] = useState(defaultValue);
  const [month, setMonth] = useState("");
  const selected = value ?? internalValue;

  function handleOpenChange(next: boolean) {
    if (next) setMonth((selected ?? new Date().toISOString()).slice(0, 7));
    setOpen(next);
  }

  function handleValueChange(next: string) {
    setInternalValue(next);
    onValueChange?.(next);
    setOpen(false);
  }

  return (
    <Popover
      open={open}
      onOpenChange={handleOpenChange}
      aria-label={calendarLabel}
      className="w-auto p-0"
      trigger={
        <button
          {...props}
          type="button"
          className={cn(
            "flex h-9 w-full min-w-0 items-center justify-between gap-2 rounded-md border border-input bg-card px-3 text-sm text-card-foreground shadow-xs",
            "outline-none focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring",
            "aria-invalid:border-destructive aria-invalid:focus-visible:ring-destructive disabled:cursor-not-allowed disabled:opacity-50",
            className,
          )}
        >
          <span className={cn("truncate", !selected && "text-muted-foreground")}>
            {selected
              ? new Intl.DateTimeFormat(locale, { dateStyle: "medium", timeZone: "UTC" }).format(Date.parse(selected))
              : placeholder}
          </span>
          <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className="size-4 shrink-0 text-muted-foreground">
            <path d="M2.75 6.5h10.5M5.5 2v2.5m5-2.5v2.5M4 3.25h8c.7 0 1.25.55 1.25 1.25V12c0 .7-.55 1.25-1.25 1.25H4c-.7 0-1.25-.55-1.25-1.25V4.5c0-.7.55-1.25 1.25-1.25Z" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      }
    >
      <Calendar
        defaultMonth={month}
        value={selected}
        onValueChange={handleValueChange}
        locale={locale}
        weekStartsOn={weekStartsOn}
        className="border-0 bg-transparent shadow-none"
      />
    </Popover>
  );
}
