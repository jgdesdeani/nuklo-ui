import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface Step {
  title: string;
  description?: ReactNode;
}

export interface StepperProps extends Omit<ComponentPropsWithoutRef<"ol">, "children"> {
  steps: readonly Step[];
  /** Index of the current step. Use `steps.length` when all are done. */
  current: number;
  doneLabel?: string;
}

export function Stepper({ steps, current, doneLabel = "Done", className, ...props }: StepperProps) {
  return (
    <ol {...props} className={cn("text-sm", className)}>
      {steps.map((step, index) => {
        const done = index < current;
        const active = index === current;
        return (
          <li key={step.title} aria-current={active ? "step" : undefined} className="relative flex gap-3 pb-6 last:pb-0">
            {index < steps.length - 1 && (
              <span aria-hidden="true" className="absolute top-8 bottom-1 left-3.5 w-px -translate-x-1/2 bg-border">
                <span
                  className={cn(
                    "block h-full origin-top bg-core transition-[scale] duration-300 motion-reduce:transition-none",
                    done ? "scale-y-100" : "scale-y-0",
                  )}
                />
              </span>
            )}
            <span
              aria-hidden="true"
              className={cn(
                "grid size-7 shrink-0 place-items-center rounded-full border text-xs font-medium tabular-nums transition-colors duration-300 motion-reduce:transition-none",
                done && "border-core bg-core text-core-foreground",
                active && "border-core bg-accent text-accent-foreground",
                !done && !active && "border-border bg-card text-muted-foreground",
              )}
            >
              {done ? (
                <svg viewBox="0 0 16 16" fill="none" className="size-4">
                  <path d="m4 8.5 2.75 2.75L12 5.5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              ) : (
                index + 1
              )}
            </span>
            <div className="pt-1">
              <p className={cn("font-medium", !done && !active && "text-muted-foreground")}>
                {step.title}
                {done && <span className="sr-only">, {doneLabel}</span>}
              </p>
              {step.description && <div className="mt-0.5 text-muted-foreground">{step.description}</div>}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
