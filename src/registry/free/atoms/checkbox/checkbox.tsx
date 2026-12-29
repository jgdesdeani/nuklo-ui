import type { ComponentPropsWithoutRef, Ref } from "react";
import { cn } from "@/lib/utils";

export interface CheckboxProps extends Omit<ComponentPropsWithoutRef<"input">, "type" | "size"> {
  ref?: Ref<HTMLInputElement>;
}

export function Checkbox({ className, ...props }: CheckboxProps) {
  return (
    <span className={cn("relative inline-flex size-5 shrink-0", className)}>
      <input
        {...props}
        type="checkbox"
        className={cn(
          "peer size-full cursor-pointer appearance-none rounded-sm border border-input bg-card transition-colors checked:border-core checked:bg-core indeterminate:border-core indeterminate:bg-core motion-reduce:transition-none",
          "outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
          "disabled:cursor-not-allowed disabled:opacity-50",
        )}
      />
      <svg
        aria-hidden="true"
        viewBox="0 0 20 20"
        fill="none"
        className="pointer-events-none absolute inset-0 scale-50 text-core-foreground opacity-0 transition-[scale,opacity] duration-150 peer-checked:scale-100 peer-checked:opacity-100 motion-reduce:transition-none"
      >
        <path d="m5.5 10.5 3 3 6-7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-0.5 w-2.5 -translate-1/2 rounded-full bg-core-foreground opacity-0 peer-indeterminate:opacity-100"
      />
    </span>
  );
}
