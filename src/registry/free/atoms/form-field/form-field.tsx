"use client";

import { cloneElement, useId, type ComponentPropsWithoutRef, type ReactElement, type ReactNode } from "react";
import { cn } from "@/lib/utils";

interface FieldControlProps {
  id?: string;
  required?: boolean;
  "aria-describedby"?: string;
  "aria-invalid"?: boolean | "true" | "false" | "grammar" | "spelling";
}

export interface FormFieldProps extends Omit<ComponentPropsWithoutRef<"div">, "children"> {
  label: ReactNode;
  hint?: ReactNode;
  /** Replaces the hint and marks the control as invalid. */
  error?: ReactNode;
  required?: boolean;
  /** Text beside the label, such as "Optional". */
  note?: ReactNode;
  /** One control that takes `id` and `aria-*`, such as an input or a select. */
  children: ReactElement<FieldControlProps>;
}

export function FormField({ label, hint, error, required, note, className, children, ...props }: FormFieldProps) {
  const generatedId = useId();
  const id = children.props.id ?? generatedId;
  const message = error ?? hint;

  return (
    <div {...props} className={cn("text-sm", className)}>
      <div className="mb-2 flex justify-between gap-4">
        <label htmlFor={id} className="font-medium">{label}</label>
        {note && <span className="text-muted-foreground">{note}</span>}
      </div>
      {cloneElement(children, {
        id,
        ...(required ? { required: true } : {}),
        "aria-describedby": message ? `${id}-message` : undefined,
        "aria-invalid": error ? true : undefined,
      })}
      <p id={`${id}-message`} aria-live="polite" className={cn(message && "mt-2", error ? "text-destructive" : "text-muted-foreground")}>
        {message}
      </p>
    </div>
  );
}
