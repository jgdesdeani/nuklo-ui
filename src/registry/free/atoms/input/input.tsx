import type { ComponentPropsWithoutRef, Ref } from "react";
import { cn } from "@/lib/utils";

export interface InputProps extends ComponentPropsWithoutRef<"input"> {
  ref?: Ref<HTMLInputElement>;
}

/** Set `aria-invalid` to show the error state. */
export function Input({ className, type = "text", ...props }: InputProps) {
  return (
    <input
      {...props}
      type={type}
      className={cn(
        "h-9 w-full min-w-0 rounded-md border border-input bg-card px-3 text-[1rem] shadow-xs text-card-foreground sm:text-sm",
        "transition-colors placeholder:text-muted-foreground motion-reduce:transition-none",
        "outline-none focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring",
        "aria-invalid:border-destructive aria-invalid:focus-visible:ring-destructive",
        "disabled:cursor-not-allowed disabled:opacity-50",
        className,
      )}
    />
  );
}
