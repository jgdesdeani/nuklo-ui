"use client";

import { useState, type ChangeEvent, type ComponentPropsWithoutRef, type CSSProperties, type Ref } from "react";
import { cn } from "@/lib/utils";

export interface SliderProps
  extends Omit<ComponentPropsWithoutRef<"input">, "type" | "value" | "defaultValue" | "min" | "max" | "size"> {
  ref?: Ref<HTMLInputElement>;
  value?: number;
  defaultValue?: number;
  min?: number;
  max?: number;
  onValueChange?: (value: number) => void;
}

export function Slider({
  className,
  style,
  value,
  min = 0,
  max = 100,
  defaultValue = min,
  onValueChange,
  onChange,
  ...props
}: SliderProps) {
  const [internalValue, setInternalValue] = useState(defaultValue);
  const current = value ?? internalValue;
  const fill = max > min ? ((current - min) / (max - min)) * 100 : 0;

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    const next = event.target.valueAsNumber;
    setInternalValue(next);
    onChange?.(event);
    onValueChange?.(next);
  }

  return (
    <input
      {...props}
      type="range"
      min={min}
      max={max}
      value={current}
      onChange={handleChange}
      style={{ ...style, "--fill": `${fill}%` } as CSSProperties}
      className={cn(
        "h-6 w-full cursor-pointer appearance-none rounded-full bg-transparent",
        "outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        "disabled:cursor-not-allowed disabled:opacity-50",
        "[&::-webkit-slider-runnable-track]:h-1.5 [&::-webkit-slider-runnable-track]:rounded-full [&::-webkit-slider-runnable-track]:bg-[linear-gradient(to_right,var(--core)_var(--fill),var(--border)_var(--fill))]",
        "[&::-webkit-slider-thumb]:-mt-[7px] [&::-webkit-slider-thumb]:size-5 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border [&::-webkit-slider-thumb]:border-solid [&::-webkit-slider-thumb]:border-input [&::-webkit-slider-thumb]:bg-core-foreground [&::-webkit-slider-thumb]:shadow-sm",
        "[&::-moz-range-track]:h-1.5 [&::-moz-range-track]:rounded-full [&::-moz-range-track]:bg-[linear-gradient(to_right,var(--core)_var(--fill),var(--border)_var(--fill))]",
        "[&::-moz-range-thumb]:box-border [&::-moz-range-thumb]:size-5 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border [&::-moz-range-thumb]:border-solid [&::-moz-range-thumb]:border-input [&::-moz-range-thumb]:bg-core-foreground [&::-moz-range-thumb]:shadow-sm",
        className,
      )}
    />
  );
}
