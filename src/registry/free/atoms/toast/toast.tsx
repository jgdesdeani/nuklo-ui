"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState, type ComponentPropsWithoutRef, type ReactNode, type Ref } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { pickTransition } from "@/lib/motion-presets";
import { cn } from "@/lib/utils";

export interface ToastOptions {
  title: string;
  description?: ReactNode;
  tone?: "neutral" | "success" | "error";
  action?: { label: string; onClick: () => void };
  /** Milliseconds on screen. `Infinity` keeps it until it is closed. */
  duration?: number;
}

interface ToastEntry extends ToastOptions {
  id: number;
}

const ToastContext = createContext<((options: ToastOptions) => void) | null>(null);

/** Returns a function that shows a toast. */
export function useToast() {
  const show = useContext(ToastContext);
  if (!show) throw new Error("useToast needs a ToastProvider above it");
  return show;
}

export interface ToastProviderProps extends ComponentPropsWithoutRef<"ol"> {
  /** How many show at once. Older ones leave first. */
  limit?: number;
  closeLabel?: string;
}

/** Place it once, near the root of the app. */
export function ToastProvider({ limit = 3, closeLabel = "Dismiss", className, children, ...props }: ToastProviderProps) {
  const nextId = useRef(0);
  const [toasts, setToasts] = useState<readonly ToastEntry[]>([]);

  const show = useCallback(
    (options: ToastOptions) => {
      nextId.current += 1;
      const entry = { ...options, id: nextId.current };
      setToasts((current) => [...current, entry].slice(-limit));
    },
    [limit],
  );
  const dismiss = useCallback((id: number) => setToasts((current) => current.filter((toast) => toast.id !== id)), []);

  return (
    <ToastContext value={show}>
      {children}
      <ol
        aria-label="Notifications"
        {...props}
        aria-live="polite"
        className={cn("pointer-events-none fixed right-4 bottom-4 z-50 grid w-[calc(100%-2rem)] max-w-sm gap-2", className)}
      >
        <AnimatePresence initial={false} mode="popLayout">
          {toasts.map((toast) => (
            <Toast key={toast.id} toast={toast} closeLabel={closeLabel} onDismiss={dismiss} />
          ))}
        </AnimatePresence>
      </ol>
    </ToastContext>
  );
}

interface ToastProps {
  toast: ToastEntry;
  closeLabel: string;
  onDismiss: (id: number) => void;
  ref?: Ref<HTMLLIElement>;
}

const marks = {
  success: { path: "m5 8.5 2 2 4-5", className: "bg-success text-success-foreground" },
  error: { path: "M8 4.5v4m0 2.75v.01", className: "bg-destructive text-destructive-foreground" },
};

function Toast({ toast, closeLabel, onDismiss, ref }: ToastProps) {
  const { id, title, description, tone = "neutral", action, duration = 5000 } = toast;
  const transition = pickTransition("settle", useReducedMotion());
  const [paused, setPaused] = useState(false);
  const mark = tone === "neutral" ? null : marks[tone];

  useEffect(() => {
    if (paused || !Number.isFinite(duration)) return;
    const timer = setTimeout(() => onDismiss(id), duration);
    return () => clearTimeout(timer);
  }, [paused, duration, id, onDismiss]);

  return (
    <motion.li
      ref={ref}
      layout
      initial={{ opacity: 0, y: 24, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={transition}
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      className="pointer-events-auto flex items-start gap-3 rounded-xl border border-border bg-card p-4 text-sm text-card-foreground shadow-lg"
    >
      {mark && (
        <span aria-hidden="true" className={cn("grid size-5 shrink-0 place-items-center rounded-full", mark.className)}>
          <svg viewBox="0 0 16 16" fill="none" className="size-4">
            <path d={mark.path} stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      )}
      <div className="min-w-0 flex-1">
        <p className="font-medium">{title}</p>
        {description && <div className="mt-0.5 text-muted-foreground">{description}</div>}
      </div>
      {action && (
        <button
          type="button"
          onClick={() => {
            action.onClick();
            onDismiss(id);
          }}
          className="rounded-sm font-medium text-accent-foreground outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring"
        >
          {action.label}
        </button>
      )}
      <button
        type="button"
        aria-label={closeLabel}
        onClick={() => onDismiss(id)}
        className="-m-1 grid size-7 shrink-0 place-items-center rounded-md text-muted-foreground outline-none hover:bg-secondary hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
      >
        <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className="size-3.5">
          <path d="m4 4 8 8m0-8-8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </button>
    </motion.li>
  );
}
