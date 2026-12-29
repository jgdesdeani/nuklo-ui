import { useId, type ComponentPropsWithoutRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Badge } from "@/registry/free/atoms/badge";
import { Progress } from "@/registry/free/atoms/progress";

export interface UsageMeterProps extends Omit<ComponentPropsWithoutRef<"div">, "children"> {
  label: ReactNode;
  used: number;
  limit: number;
  /** Writes both numbers, for example with a unit. */
  format?: (value: number) => string;
  /** Share of the limit, from 0 to 1, where the warning starts. */
  warnAt?: number;
  warningLabel?: string;
  fullLabel?: string;
  /** Text between the two numbers. */
  ofLabel?: string;
  /** When the allowance resets, or how to get more. */
  note?: ReactNode;
}

const defaultFormat = (value: number) => value.toLocaleString("en-US");

export function UsageMeter({
  label,
  used,
  limit,
  format = defaultFormat,
  warnAt = 0.8,
  warningLabel = "Almost full",
  fullLabel = "Limit reached",
  ofLabel = "of",
  note,
  className,
  ...props
}: UsageMeterProps) {
  const labelId = useId();
  const state = used >= limit ? "full" : used >= limit * warnAt ? "warning" : "ok";
  const amount = `${format(used)} ${ofLabel} ${format(limit)}`;

  return (
    <div {...props} className={cn("w-full text-sm", className)}>
      <div className="flex min-h-6 flex-wrap items-center gap-x-2 gap-y-1">
        <span id={labelId} className="font-medium">{label}</span>
        {state !== "ok" && (
          <Badge variant={state === "full" ? "destructive" : "warning"}>{state === "full" ? fullLabel : warningLabel}</Badge>
        )}
        <span className="ml-auto whitespace-nowrap text-muted-foreground tabular-nums">{amount}</span>
      </div>
      <Progress
        aria-labelledby={labelId}
        aria-valuetext={amount}
        value={used}
        max={limit}
        tone={state === "full" ? "destructive" : state === "warning" ? "warning" : "core"}
        className="mt-2"
      />
      {note && <div className="mt-2 text-muted-foreground">{note}</div>}
    </div>
  );
}
