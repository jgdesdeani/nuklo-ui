"use client";

import { useId, useRef, useState, type ComponentPropsWithoutRef, type KeyboardEvent } from "react";
import { cn } from "@/lib/utils";

const DAY = 86_400_000;

export interface CalendarProps extends Omit<ComponentPropsWithoutRef<"div">, "children" | "defaultValue"> {
  /** Selected day as `YYYY-MM-DD`. */
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** Month shown first, as `YYYY-MM`. */
  defaultMonth: string;
  locale?: string;
  /** 0 is Sunday, 1 is Monday. */
  weekStartsOn?: 0 | 1;
}

export function Calendar({
  value,
  defaultValue,
  onValueChange,
  defaultMonth,
  locale = "en-US",
  weekStartsOn = 1,
  className,
  ...props
}: CalendarProps) {
  const titleId = useId();
  const grid = useRef<HTMLTableElement>(null);
  const [internalValue, setInternalValue] = useState(defaultValue);
  const [month, setMonth] = useState(() => Date.parse(`${defaultMonth}-01`));
  const [focusDay, setFocusDay] = useState<number | null>(null);
  const selected = value ?? internalValue;

  const monthIndex = new Date(month).getUTCMonth();
  const start = month - ((new Date(month).getUTCDay() - weekStartsOn + 7) % 7) * DAY;
  const weeks = Array.from({ length: 6 }, (_, week) =>
    Array.from({ length: 7 }, (_, day) => start + (week * 7 + day) * DAY),
  );
  const selectedTime = selected ? Date.parse(selected) : NaN;
  const inMonth = (time: number) => new Date(time).getUTCMonth() === monthIndex;
  const tabStop = focusDay !== null && inMonth(focusDay)
    ? focusDay
    : !Number.isNaN(selectedTime) && addMonths(selectedTime, 0) === month
      ? selectedTime
      : month;

  const formatter = (options: Intl.DateTimeFormatOptions) =>
    new Intl.DateTimeFormat(locale, { timeZone: "UTC", ...options });
  const title = formatter({ month: "long", year: "numeric" });
  const weekday = formatter({ weekday: "short" });
  const longWeekday = formatter({ weekday: "long" });
  const fullDate = formatter({ dateStyle: "full" });

  function select(time: number) {
    const next = toIso(time);
    setInternalValue(next);
    setFocusDay(time);
    if (!inMonth(time)) setMonth(addMonths(time, 0));
    onValueChange?.(next);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>, time: number) {
    const targets: Record<string, number> = {
      ArrowLeft: time - DAY,
      ArrowRight: time + DAY,
      ArrowUp: time - 7 * DAY,
      ArrowDown: time + 7 * DAY,
    };
    const next = targets[event.key];
    if (next === undefined) return;
    event.preventDefault();
    setFocusDay(next);
    if (!inMonth(next)) setMonth(addMonths(next, 0));
    requestAnimationFrame(() =>
      grid.current?.querySelector<HTMLButtonElement>(`[data-day="${toIso(next)}"]`)?.focus(),
    );
  }

  return (
    <div
      {...props}
      className={cn("w-fit rounded-xl border border-border bg-card p-4 text-card-foreground shadow-md", className)}
    >
      <div className="mb-2 flex items-center justify-between gap-2 pl-2">
        <h3 id={titleId} aria-live="polite" className="text-sm font-medium">
          {title.format(month)}
        </h3>
        <div className="flex">
          <MonthButton label="Previous month" path="M10 4 6 8l4 4" onClick={() => setMonth(addMonths(month, -1))} />
          <MonthButton label="Next month" path="m6 4 4 4-4 4" onClick={() => setMonth(addMonths(month, 1))} />
        </div>
      </div>
      <table ref={grid} aria-labelledby={titleId} className="border-separate border-spacing-0 text-center text-sm">
        <thead>
          <tr>
            {weeks[0]?.map((time) => (
              <th key={time} scope="col" abbr={longWeekday.format(time)} className="h-8 text-xs font-normal text-muted-foreground">
                {weekday.format(time).slice(0, 2)}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {weeks.map((week) => (
            <tr key={week[0]}>
              {week.map((time) => (
                <td key={time} className="p-0">
                  <button
                    type="button"
                    data-day={toIso(time)}
                    aria-label={fullDate.format(time)}
                    aria-pressed={time === selectedTime}
                    tabIndex={time === tabStop ? 0 : -1}
                    onClick={() => select(time)}
                    onKeyDown={(event) => handleKeyDown(event, time)}
                    className={cn(
                      "size-9 rounded-full tabular-nums outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card",
                      time === selectedTime
                        ? "bg-core font-medium text-core-foreground"
                        : inMonth(time)
                          ? "hover:bg-secondary"
                          : "text-muted-foreground hover:bg-secondary",
                    )}
                  >
                    {new Date(time).getUTCDate()}
                  </button>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function MonthButton({ label, path, onClick }: { label: string; path: string; onClick: () => void }) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="grid size-8 place-items-center rounded-md text-muted-foreground outline-none hover:bg-secondary hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
    >
      <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className="size-4">
        <path d={path} stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </button>
  );
}

/** First day of the month that is `count` months away. */
function addMonths(time: number, count: number): number {
  const date = new Date(time);
  return Date.UTC(date.getUTCFullYear(), date.getUTCMonth() + count, 1);
}

function toIso(time: number): string {
  return new Date(time).toISOString().slice(0, 10);
}
