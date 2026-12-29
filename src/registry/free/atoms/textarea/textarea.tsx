import type { ComponentPropsWithoutRef, Ref } from "react";
import { cn } from "@/lib/utils";

export interface TextareaProps extends ComponentPropsWithoutRef<"textarea"> {
  ref?: Ref<HTMLTextAreaElement>;
}

/** Grows with its text where the browser supports it. Set `aria-invalid` to show the error state. */
export function Textarea({ className, ...props }: TextareaProps) {
  return (
    <textarea
      {...props}
      className={cn(
        "field-sizing-content max-h-80 min-h-24 w-full min-w-0 resize-y rounded-md border border-input bg-card px-3 py-2 text-[1rem] text-card-foreground shadow-xs sm:text-sm",
        "transition-colors placeholder:text-muted-foreground motion-reduce:transition-none",
        "outline-none focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring",
        "aria-invalid:border-destructive aria-invalid:focus-visible:ring-destructive",
        "disabled:cursor-not-allowed disabled:opacity-50",
        className,
      )}
    />
  );
}
