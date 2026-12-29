import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface EmptyStateProps extends Omit<ComponentPropsWithoutRef<"div">, "title" | "children"> {
  title: ReactNode;
  description?: ReactNode;
  icon?: ReactNode;
  /** The next step, usually one button. */
  action?: ReactNode;
}

export function EmptyState({ title, description, icon, action, className, ...props }: EmptyStateProps) {
  return (
    <div {...props} className={cn("grid justify-items-center px-6 py-10 text-center text-sm", className)}>
      {icon && (
        <span
          aria-hidden="true"
          className="mb-5 grid size-12 place-items-center rounded-xl border border-border bg-raised text-muted-foreground shadow-sm *:size-5"
        >
          {icon}
        </span>
      )}
      <p className="text-base font-medium">{title}</p>
      {description && <p className="mt-1 max-w-xs text-pretty text-muted-foreground">{description}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}
