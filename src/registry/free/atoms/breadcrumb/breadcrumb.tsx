import type { ComponentPropsWithoutRef, ElementType } from "react";
import { cn } from "@/lib/utils";

export interface BreadcrumbItem {
  label: string;
  href: string;
}

export interface BreadcrumbProps extends Omit<ComponentPropsWithoutRef<"nav">, "children"> {
  /** From the top level to the current page. */
  items: readonly BreadcrumbItem[];
  /** Your router's link component. */
  linkAs?: ElementType<{ href: string; className?: string }>;
}

export function Breadcrumb({ items, linkAs: LinkComponent = "a", className, ...props }: BreadcrumbProps) {
  return (
    <nav aria-label="Breadcrumb" {...props} className={cn("min-w-0 text-sm", className)}>
      <ol className="flex flex-wrap items-center gap-y-1">
        {items.map((item, index) => {
          const current = index === items.length - 1;
          return (
            <li key={item.href} className="flex min-w-0 items-center">
              {current ? (
                <span aria-current="page" className="truncate px-1.5 font-medium">{item.label}</span>
              ) : (
                <>
                  <LinkComponent
                    href={item.href}
                    className="truncate rounded-sm px-1.5 py-0.5 text-muted-foreground transition-colors outline-none hover:bg-secondary hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none"
                  >
                    {item.label}
                  </LinkComponent>
                  <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className="size-4 shrink-0 text-muted-foreground">
                    <path d="m6.5 5 3 3-3 3" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
