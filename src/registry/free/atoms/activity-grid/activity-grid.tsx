"use client";

import { useState, type ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils";

export interface ActivityDay {
  label: string;
  count: number;
}

export interface ActivityGridProps extends Omit<ComponentPropsWithoutRef<"figure">, "children" | "title"> {
  title: string;
  /** Whole weeks in order, oldest first. */
  days: readonly ActivityDay[];
  /** What is being counted, such as "commits". */
  unit: string;
}

const levels = ["bg-secondary", "bg-core/25", "bg-core/50", "bg-core/75", "bg-core"];

export function ActivityGrid({ title, days, unit, className, ...props }: ActivityGridProps) {
  const [active, setActive] = useState<number | null>(null);
  const max = Math.max(...days.map((day) => day.count), 1);
  const total = days.reduce((sum, day) => sum + day.count, 0);
  const day = active === null ? undefined : days[active];
  const summary = `${total} ${unit}`;

  return (
    <figure {...props} className={cn("w-fit", className)}>
      <figcaption className="mb-3 flex items-baseline justify-between gap-4 text-sm">
        <span className="font-medium">{title}</span>
        <span className="text-muted-foreground tabular-nums">
          {day ? `${day.label}: ${day.count}` : summary}
        </span>
      </figcaption>
      <div
        role="img"
        aria-label={`${title}. ${summary} in ${days.length} days, at most ${max} in one day.`}
        className="grid grid-flow-col grid-rows-7 gap-1"
        onPointerLeave={() => setActive(null)}
      >
        {days.map((item, index) => (
          <span
            key={item.label}
            onPointerEnter={() => setActive(index)}
            className={cn(
              "size-3.5 rounded-sm",
              levels[Math.ceil((item.count / max) * (levels.length - 1))],
              active === index && "ring-2 ring-foreground",
            )}
          />
        ))}
      </div>
    </figure>
  );
}
