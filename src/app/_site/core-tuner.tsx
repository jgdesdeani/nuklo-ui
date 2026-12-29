"use client";

import { useId } from "react";
import * as RadioGroup from "@radix-ui/react-radio-group";
import { corePresets } from "@/core/domain/design-tokens";
import { cn } from "@/lib/utils";
import { Slider } from "@/registry/free/atoms/slider";
import { useCore } from "./core-provider";

export function CoreTuner({ className }: { className?: string }) {
  const id = useId();
  const { color, radius, setColor, setRadius } = useCore();

  return (
    <div className={cn("rounded-xl border border-border bg-card p-5 text-sm text-card-foreground shadow-md", className)}>
      <div className="flex items-baseline justify-between">
        <span id={`${id}-color`} className="font-medium">Accent</span>
        <span className="text-muted-foreground">
          {corePresets.find((preset) => preset.value === color)?.name}
        </span>
      </div>
      <RadioGroup.Root
        aria-labelledby={`${id}-color`}
        orientation="horizontal"
        value={color}
        onValueChange={setColor}
        className="mt-3 flex gap-3"
      >
        {corePresets.map((preset) => (
          <RadioGroup.Item
            key={preset.value}
            value={preset.value}
            aria-label={preset.name}
            style={{ backgroundColor: preset.value }}
            className="grid size-8 place-items-center rounded-full outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-card"
          >
            <RadioGroup.Indicator className="size-3 rounded-full bg-core-foreground" />
          </RadioGroup.Item>
        ))}
      </RadioGroup.Root>
      <div className="mt-6 flex items-baseline justify-between">
        <label htmlFor={`${id}-radius`} className="font-medium">Corners</label>
        <span className="text-muted-foreground tabular-nums">{radius}px</span>
      </div>
      <Slider id={`${id}-radius`} min={0} max={20} value={radius} onValueChange={setRadius} className="mt-1.5" />
      <pre className="mt-5 overflow-x-auto rounded-lg bg-muted p-3 font-mono text-xs leading-5 text-muted-foreground">
        {`--core: ${color};\n--radius: ${radius / 16}rem;`}
      </pre>
    </div>
  );
}
