"use client";

import { useState, type ChangeEvent, type ComponentPropsWithoutRef, type Ref } from "react";
import { cn } from "@/lib/utils";

export interface OtpInputProps
  extends Omit<ComponentPropsWithoutRef<"input">, "value" | "defaultValue" | "maxLength" | "type"> {
  ref?: Ref<HTMLInputElement>;
  /** Accessible name, such as "Verification code". */
  "aria-label": string;
  length?: number;
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  onComplete?: (value: string) => void;
}

/** One real input under the boxes, so paste and code autofill work. */
export function OtpInput({
  length = 6,
  value,
  defaultValue = "",
  onValueChange,
  onComplete,
  onChange,
  onFocus,
  onBlur,
  className,
  ...props
}: OtpInputProps) {
  const [internalValue, setInternalValue] = useState(defaultValue);
  const [focused, setFocused] = useState(false);
  const code = (value ?? internalValue).slice(0, length);

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    const next = event.target.value.replace(/\D/g, "").slice(0, length);
    setInternalValue(next);
    onChange?.(event);
    onValueChange?.(next);
    if (next.length === length) onComplete?.(next);
  }

  return (
    <span className={cn("relative inline-flex gap-2 has-disabled:opacity-50", className)}>
      {Array.from({ length }, (_, index) => {
        const current = focused && index === Math.min(code.length, length - 1);
        return (
          <span
            key={index}
            aria-hidden="true"
            className={cn(
              "grid h-12 w-10 place-items-center rounded-md border bg-card text-lg font-medium text-card-foreground tabular-nums shadow-xs transition-colors motion-reduce:transition-none",
              current ? "border-core ring-2 ring-ring" : "border-input",
            )}
          >
            {code[index] ?? (current && <span className="h-5 w-px animate-pulse bg-foreground motion-reduce:animate-none" />)}
          </span>
        );
      })}
      <input
        autoComplete="one-time-code"
        inputMode="numeric"
        {...props}
        type="text"
        value={code}
        onChange={handleChange}
        onFocus={(event) => {
          setFocused(true);
          onFocus?.(event);
        }}
        onBlur={(event) => {
          setFocused(false);
          onBlur?.(event);
        }}
        className="absolute inset-0 size-full cursor-text text-[1rem] opacity-0"
      />
    </span>
  );
}
