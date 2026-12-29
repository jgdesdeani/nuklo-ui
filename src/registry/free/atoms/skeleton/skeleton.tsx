import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils";

/** Decorative. Announce loading on the region that contains it with `aria-busy`. */
export function Skeleton({ className, ...props }: ComponentPropsWithoutRef<"div">) {
  return (
    <div
      aria-hidden="true"
      {...props}
      className={cn("h-4 animate-pulse rounded-md bg-secondary motion-reduce:animate-none", className)}
    />
  );
}
