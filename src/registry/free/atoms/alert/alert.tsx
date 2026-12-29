import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const alertVariants = cva("flex items-start gap-3 rounded-lg p-4 text-sm", {
  variants: {
    variant: {
      neutral: "bg-secondary text-secondary-foreground",
      info: "bg-accent text-accent-foreground",
      success: "bg-success text-success-foreground",
      warning: "bg-warning text-warning-foreground",
      destructive: "bg-destructive text-destructive-foreground",
    },
  },
  defaultVariants: { variant: "neutral" },
});

const paths = {
  neutral: "M8 7.5v3.25M8 5v.01",
  info: "M8 7.5v3.25M8 5v.01",
  success: "m5.25 8.25 2 2 3.5-4.25",
  warning: "M8 4.75V8.5M8 11v.01",
  destructive: "M8 4.75V8.5M8 11v.01",
};

export interface AlertProps extends Omit<ComponentPropsWithoutRef<"div">, "title">, VariantProps<typeof alertVariants> {
  title: ReactNode;
  /** Link or button that solves the problem. */
  action?: ReactNode;
}

/** Add `role="alert"` when it appears because of something the person just did. */
export function Alert({ title, action, variant, className, children, ...props }: AlertProps) {
  return (
    <div {...props} className={cn(alertVariants({ variant }), className)}>
      <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className="mt-0.5 size-4 shrink-0">
        <circle cx="8" cy="8" r="6.75" stroke="currentColor" strokeWidth="1.5" />
        <path d={paths[variant ?? "neutral"]} stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <div className="min-w-0 flex-1">
        <p className="font-medium">{title}</p>
        {children && <div className="mt-1 text-pretty">{children}</div>}
        {action && <div className="mt-3">{action}</div>}
      </div>
    </div>
  );
}
