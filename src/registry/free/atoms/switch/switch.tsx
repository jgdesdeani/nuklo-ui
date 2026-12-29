import type { ComponentPropsWithoutRef, Ref } from "react";
import { cn } from "@/lib/utils";

export interface SwitchProps extends Omit<ComponentPropsWithoutRef<"input">, "type" | "role" | "size"> {
  ref?: Ref<HTMLInputElement>;
}

/** A native checkbox underneath, so it works in forms without JavaScript. */
export function Switch({ className, ...props }: SwitchProps) {
  return (
    <span className={cn("relative inline-flex h-6 w-10 shrink-0", className)}>
      <input
        {...props}
        type="checkbox"
        role="switch"
        className={cn(
          "peer size-full cursor-pointer appearance-none rounded-full bg-input transition-colors checked:bg-core motion-reduce:transition-none",
          "outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
          "disabled:cursor-not-allowed disabled:opacity-50",
        )}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-1 left-1 size-4 rounded-full bg-core-foreground shadow-xs transition-[translate] duration-200 peer-checked:translate-x-4 motion-reduce:transition-none"
      />
    </span>
  );
}
