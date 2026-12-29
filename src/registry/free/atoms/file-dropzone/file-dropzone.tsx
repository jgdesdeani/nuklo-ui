"use client";

import { useId, useState, type ChangeEvent, type ComponentPropsWithoutRef, type DragEvent, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface FileDropzoneProps extends Omit<ComponentPropsWithoutRef<"input">, "type" | "title" | "onChange" | "value" | "accept"> {
  title?: ReactNode;
  /** Say which files work and how large they can be. */
  hint?: ReactNode;
  /** File endings such as `.csv`. Leave it out to accept anything. */
  extensions?: readonly string[];
  /** Largest size of each file, in bytes. */
  maxSize?: number;
  onFiles: (files: File[]) => void;
  /** Builds the message for a file that cannot be used. */
  rejectMessage?: (file: File, reason: "type" | "size") => string;
}

const defaultMessage = (file: File, reason: "type" | "size") =>
  reason === "type" ? `${file.name} is not a supported file.` : `${file.name} is too large.`;

/** Checks here help people. Check the files again on the server. */
export function FileDropzone({
  title = "Drop files here or browse",
  hint,
  extensions,
  maxSize,
  onFiles,
  rejectMessage = defaultMessage,
  multiple = true,
  disabled,
  className,
  ...props
}: FileDropzoneProps) {
  const messageId = useId();
  const [dragging, setDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function receive(list: FileList | null) {
    const files = Array.from(list ?? []).slice(0, multiple ? undefined : 1);
    if (files.length === 0) return;
    const reasonFor = (file: File) => {
      if (extensions && !extensions.some((ending) => file.name.toLowerCase().endsWith(ending.toLowerCase()))) return "type";
      return maxSize !== undefined && file.size > maxSize ? "size" : null;
    };
    const rejected = files.find((file) => reasonFor(file) !== null);
    const reason = rejected && reasonFor(rejected);
    setError(rejected && reason ? rejectMessage(rejected, reason) : null);
    const accepted = files.filter((file) => reasonFor(file) === null);
    if (accepted.length > 0) onFiles(accepted);
  }

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    receive(event.currentTarget.files);
    // Lets the same file be chosen again.
    event.currentTarget.value = "";
  }

  function handleDrop(event: DragEvent<HTMLLabelElement>) {
    event.preventDefault();
    setDragging(false);
    if (!disabled) receive(event.dataTransfer.files);
  }

  return (
    <div className={cn("w-full text-sm", className)}>
      <label
        onDragOver={(event) => {
          event.preventDefault();
          if (!disabled) setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
        className={cn(
          "grid cursor-pointer justify-items-center rounded-xl border border-dashed border-input bg-card px-6 py-8 text-center transition-colors motion-reduce:transition-none",
          "hover:bg-muted has-focus-visible:ring-2 has-focus-visible:ring-ring has-disabled:cursor-not-allowed has-disabled:opacity-50",
          dragging && "border-core bg-accent hover:bg-accent",
        )}
      >
        <input
          {...props}
          type="file"
          multiple={multiple}
          disabled={disabled}
          accept={extensions?.join(",")}
          aria-describedby={messageId}
          onChange={handleChange}
          className="sr-only"
        />
        <svg
          viewBox="0 0 20 20"
          fill="none"
          aria-hidden="true"
          className={cn("mb-3 size-5 text-muted-foreground transition-[translate] motion-reduce:transition-none", dragging && "-translate-y-1 text-core")}
        >
          <path d="M10 13V3.5m0 0L6.5 7M10 3.5 13.5 7M3.5 12.5v2a2 2 0 0 0 2 2h9a2 2 0 0 0 2-2v-2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <span className="font-medium">{title}</span>
        {hint && <span className="mt-1 text-muted-foreground">{hint}</span>}
      </label>
      <p id={messageId} aria-live="polite" className={cn("text-destructive", error && "mt-2")}>{error}</p>
    </div>
  );
}
