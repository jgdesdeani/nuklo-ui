"use client";

import { useId, useState, type ComponentPropsWithoutRef, type KeyboardEvent, type PointerEvent } from "react";
import { cn } from "@/lib/utils";
import { Badge } from "@/registry/free/atoms/badge";
import { SegmentedControl } from "@/registry/free/atoms/segmented-control";

export interface MetricPoint {
  label: string;
  value: number;
}

export interface MetricRange {
  id: string;
  label: string;
  /** Non-negative values in time order, at least two. */
  points: readonly MetricPoint[];
}

export interface MetricCardProps extends Omit<ComponentPropsWithoutRef<"section">, "title" | "children"> {
  title: string;
  ranges: readonly [MetricRange, ...MetricRange[]];
  locale?: string;
  /** Number format, such as `{ style: "currency", currency: "USD" }`. */
  format?: Intl.NumberFormatOptions;
  /** Set to true when a lower number is better, such as churn or cost. */
  lowerIsBetter?: boolean;
}

/** The change is worked out from the first and last points, so it always matches the chart. */
export function MetricCard({
  title,
  ranges,
  locale = "en-US",
  format,
  lowerIsBetter = false,
  className,
  ...props
}: MetricCardProps) {
  const titleId = useId();
  const [rangeId, setRangeId] = useState(ranges[0].id);
  const [active, setActive] = useState<number | null>(null);

  const { points } = ranges.find((range) => range.id === rangeId) ?? ranges[0];
  const last = points.length - 1;
  const index = Math.min(active ?? last, last);
  const point = points[index];
  const first = points[0];
  if (!point || !first || last < 1) return null;

  const number = new Intl.NumberFormat(locale, format);
  const percent = new Intl.NumberFormat(locale, {
    style: "percent",
    maximumFractionDigits: 1,
    signDisplay: "exceptZero",
  });
  const change = first.value === 0 ? 0 : point.value / first.value - 1;
  const tone = change === 0 ? "neutral" : change > 0 !== lowerIsBetter ? "success" : "warning";

  const max = Math.max(...points.map((item) => item.value), 1) * 1.08;
  const x = (position: number) => (position / last) * 100;
  const y = (value: number) => 100 - (value / max) * 100;
  const line = smoothPath(points.map((item, position) => [x(position), y(item.value)]));
  const gradientId = `${titleId}-area`;

  function handlePointer(event: PointerEvent<HTMLDivElement>) {
    const box = event.currentTarget.getBoundingClientRect();
    const ratio = (event.clientX - box.left) / box.width;
    setActive(Math.round(Math.min(Math.max(ratio, 0), 1) * last));
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const targets: Record<string, number> = {
      ArrowLeft: Math.max(index - 1, 0),
      ArrowDown: Math.max(index - 1, 0),
      ArrowRight: Math.min(index + 1, last),
      ArrowUp: Math.min(index + 1, last),
      Home: 0,
      End: last,
    };
    const next = targets[event.key];
    if (next === undefined) return;
    event.preventDefault();
    setActive(next);
  }

  return (
    <section
      aria-labelledby={titleId}
      {...props}
      className={cn("flex flex-col rounded-xl border border-border bg-card text-card-foreground shadow-md", className)}
    >
      <header className="flex flex-wrap items-center justify-between gap-3 px-5 pt-5">
        <h3 id={titleId} className="text-sm font-medium">
          {title}
        </h3>
        {ranges.length > 1 && (
          <SegmentedControl
            aria-label={`${title} period`}
            value={rangeId}
            onValueChange={(next) => {
              setRangeId(next);
              setActive(null);
            }}
            options={ranges.map((range) => ({ value: range.id, label: range.label }))}
          />
        )}
      </header>
      <div className="px-5 pt-3">
        <p className="text-2xl font-medium tracking-tight tabular-nums">{number.format(point.value)}</p>
        <p className="mt-2 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
          <Badge variant={tone}>{percent.format(change)}</Badge>
          {index === 0 ? point.label : `${first.label} to ${point.label}`}
        </p>
      </div>
      <div
        role="slider"
        tabIndex={0}
        aria-label={`${title} by date`}
        aria-valuemin={0}
        aria-valuemax={last}
        aria-valuenow={index}
        aria-valuetext={`${point.label}: ${number.format(point.value)}`}
        onPointerMove={handlePointer}
        onPointerDown={handlePointer}
        onPointerLeave={() => setActive(null)}
        onKeyDown={handleKeyDown}
        onBlur={() => setActive(null)}
        className="relative mx-5 mt-5 mb-5 min-h-36 flex-1 touch-pan-y rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-card"
      >
        <svg aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full">
          <defs>
            <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="var(--core)" stopOpacity="0.28" />
              <stop offset="1" stopColor="var(--core)" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d={`${line} L100,100 L0,100 Z`} fill={`url(#${gradientId})`} />
          <path
            d={line}
            fill="none"
            strokeWidth="2"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
            className="stroke-core"
          />
        </svg>
        <span aria-hidden="true" className="absolute inset-0">
          <span
            className={cn("absolute inset-y-0 w-px bg-core/40", active === null && "opacity-0")}
            style={{ left: `${x(index)}%` }}
          />
          <span
            className="absolute size-3 -translate-1/2 rounded-full border-2 border-card bg-core shadow-sm"
            style={{ left: `${x(index)}%`, top: `${y(point.value)}%` }}
          />
        </span>
      </div>
    </section>
  );
}

/** A curve through every point that never rises above or dips below its neighbors. */
function smoothPath(points: readonly (readonly [number, number])[]): string {
  const slopes = points.slice(1).map(([x, y], index) => {
    const [previousX, previousY] = points[index] ?? [x, y];
    return x === previousX ? 0 : (y - previousY) / (x - previousX);
  });
  const tangents = points.map((_, index) => {
    const before = slopes[index - 1];
    const after = slopes[index];
    if (before === undefined) return after ?? 0;
    if (after === undefined) return before;
    return before * after <= 0 ? 0 : (2 * before * after) / (before + after);
  });
  return points.reduce((path, [x, y], index) => {
    const previous = points[index - 1];
    if (!previous) return `M${x},${y}`;
    const third = (x - previous[0]) / 3;
    const startY = previous[1] + (tangents[index - 1] ?? 0) * third;
    const endY = y - (tangents[index] ?? 0) * third;
    return `${path} C${previous[0] + third},${startY} ${x - third},${endY} ${x},${y}`;
  }, "");
}
