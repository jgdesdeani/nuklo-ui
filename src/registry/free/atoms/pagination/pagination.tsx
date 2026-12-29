"use client";

import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils";

export interface PaginationProps extends Omit<ComponentPropsWithoutRef<"nav">, "children"> {
  /** Current page, starting at 1. */
  page: number;
  pageCount: number;
  onPageChange: (page: number) => void;
  previousLabel?: string;
  nextLabel?: string;
  /** Accessible name of each page button. */
  pageLabel?: (page: number) => string;
}

const buttonClass =
  "grid h-9 min-w-9 place-items-center rounded-md px-2 text-sm tabular-nums outline-none hover:bg-secondary focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-40";

export function Pagination({
  page,
  pageCount,
  onPageChange,
  previousLabel = "Previous page",
  nextLabel = "Next page",
  pageLabel = (number) => `Page ${number}`,
  className,
  ...props
}: PaginationProps) {
  return (
    <nav aria-label="Pagination" {...props} className={cn("flex items-center gap-1", className)}>
      <button type="button" aria-label={previousLabel} disabled={page <= 1} onClick={() => onPageChange(page - 1)} className={buttonClass}>
        <Arrow path="M10 4 6 8l4 4" />
      </button>
      {pagesToShow(page, pageCount).map((item, index) =>
        item === null ? (
          <span key={`gap-${index}`} aria-hidden="true" className="w-7 text-center text-muted-foreground">…</span>
        ) : (
          <button
            key={item}
            type="button"
            aria-label={pageLabel(item)}
            aria-current={item === page ? "page" : undefined}
            onClick={() => onPageChange(item)}
            className={cn(buttonClass, item === page ? "border border-border bg-raised font-medium shadow-xs" : "text-muted-foreground")}
          >
            {item}
          </button>
        ),
      )}
      <button type="button" aria-label={nextLabel} disabled={page >= pageCount} onClick={() => onPageChange(page + 1)} className={buttonClass}>
        <Arrow path="m6 4 4 4-4 4" />
      </button>
    </nav>
  );
}

function Arrow({ path }: { path: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className="size-4">
      <path d={path} stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Always seven slots or fewer, so the buttons do not move. `null` is a gap. */
function pagesToShow(page: number, count: number): (number | null)[] {
  if (count <= 7) return Array.from({ length: count }, (_, index) => index + 1);
  if (page <= 4) return [1, 2, 3, 4, 5, null, count];
  if (page >= count - 3) return [1, null, count - 4, count - 3, count - 2, count - 1, count];
  return [1, null, page - 1, page, page + 1, null, count];
}
