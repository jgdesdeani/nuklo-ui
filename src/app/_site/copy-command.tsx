"use client";

import { useEffect, useState } from "react";
import { CheckIcon, CopyIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export function CopyCommand({ command, className }: { command: string; className?: string }) {
  return (
    <div className={cn("flex min-w-0 items-center gap-1 rounded-lg bg-secondary py-1 pr-1 pl-4", className)}>
      <code
        tabIndex={0}
        className="min-w-0 flex-1 overflow-x-auto rounded-sm font-mono text-xs whitespace-nowrap outline-none [scrollbar-width:none] focus-visible:ring-2 focus-visible:ring-ring"
      >
        {command}
      </code>
      <CopyButton text={command} label="Copy command" />
    </div>
  );
}

export function CopyButton({ text, label, className }: { text: string; label: string; className?: string }) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");

  useEffect(() => {
    if (status === "idle") return;
    const timer = setTimeout(() => setStatus("idle"), 2000);
    return () => clearTimeout(timer);
  }, [status]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  }

  return (
    <span className={cn("flex shrink-0 items-center", className)}>
      <span aria-live="polite" className={status === "failed" ? "px-2 text-xs" : "sr-only"}>
        {status === "copied" && "Copied"}
        {status === "failed" && "Select it to copy"}
      </span>
      <button
        type="button"
        aria-label={label}
        onClick={copy}
        className="grid size-8 place-items-center rounded-md text-muted-foreground outline-none hover:bg-raised hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
      >
        {status === "copied" ? <CheckIcon aria-hidden="true" className="size-4" /> : <CopyIcon aria-hidden="true" className="size-4" />}
      </button>
    </span>
  );
}
