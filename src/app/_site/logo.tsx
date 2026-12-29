import { cn } from "@/lib/utils";

/** A cell with its core. The core takes the current accent. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={cn("size-7", className)}>
      <rect width="32" height="32" rx="10" className="fill-primary" />
      <circle cx="19" cy="19" r="6.5" className="fill-core" />
    </svg>
  );
}
