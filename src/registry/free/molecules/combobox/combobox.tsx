"use client";

import { useId, useState, type ComponentPropsWithoutRef, type KeyboardEvent, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Input } from "@/registry/free/atoms/input";
import { Popover } from "@/registry/free/atoms/popover";

export interface ComboboxOption {
  value: string;
  label: string;
  description?: ReactNode;
  icon?: ReactNode;
}

export interface ComboboxProps extends Omit<ComponentPropsWithoutRef<"button">, "value" | "defaultValue" | "children" | "type"> {
  options: readonly ComboboxOption[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  placeholder?: string;
  searchLabel?: string;
  emptyMessage?: ReactNode;
}

/** A select with search, for long lists. Accents are ignored while searching. */
export function Combobox({
  options,
  value,
  defaultValue,
  onValueChange,
  placeholder = "Select",
  searchLabel = "Search",
  emptyMessage = "Nothing matches your search",
  className,
  ...props
}: ComboboxProps) {
  const listId = useId();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [internalValue, setInternalValue] = useState(defaultValue);
  const selected = options.find((option) => option.value === (value ?? internalValue));
  const found = options.filter((option) => simplify(option.label).includes(simplify(query.trim())));

  function handleOpenChange(next: boolean) {
    setOpen(next);
    setQuery("");
    setActiveIndex(next && selected ? options.indexOf(selected) : 0);
  }

  function choose(option: ComboboxOption) {
    setInternalValue(option.value);
    onValueChange?.(option.value);
    handleOpenChange(false);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    const option = found[activeIndex];
    if (event.key === "Enter") {
      event.preventDefault();
      if (option) choose(option);
      return;
    }
    const step = event.key === "ArrowDown" ? 1 : event.key === "ArrowUp" ? -1 : 0;
    if (step === 0 || found.length === 0) return;
    event.preventDefault();
    const next = (activeIndex + step + found.length) % found.length;
    setActiveIndex(next);
    document.getElementById(`${listId}-${next}`)?.scrollIntoView({ block: "nearest" });
  }

  return (
    <Popover
      open={open}
      onOpenChange={handleOpenChange}
      aria-label={searchLabel}
      className="w-(--radix-popover-trigger-width) min-w-60 p-0"
      trigger={
        <button
          {...props}
          type="button"
          className={cn(
            "flex h-9 w-full min-w-0 items-center justify-between gap-2 rounded-md border border-input bg-card px-3 text-sm text-card-foreground shadow-xs",
            "outline-none focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring",
            "aria-invalid:border-destructive aria-invalid:focus-visible:ring-destructive disabled:cursor-not-allowed disabled:opacity-50",
            className,
          )}
        >
          <span className={cn("flex min-w-0 items-center gap-2", !selected && "text-muted-foreground")}>
            {selected?.icon}
            <span className="truncate">{selected?.label ?? placeholder}</span>
          </span>
          <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className="size-4 shrink-0 text-muted-foreground">
            <path d="m5.5 6.5 2.5-2.5 2.5 2.5m-5 3L8 12l2.5-2.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      }
    >
      <div className="border-b border-border p-1.5">
        <Input
          role="combobox"
          aria-label={searchLabel}
          aria-expanded="true"
          aria-controls={listId}
          aria-activedescendant={found.length > 0 ? `${listId}-${activeIndex}` : undefined}
          autoComplete="off"
          placeholder={searchLabel}
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setActiveIndex(0);
          }}
          onKeyDown={handleKeyDown}
          className="h-9 border-transparent bg-transparent px-2 shadow-none focus-visible:border-transparent focus-visible:ring-0"
        />
      </div>
      <ul id={listId} role="listbox" aria-label={searchLabel} className="max-h-64 overflow-y-auto p-1.5">
        {found.map((option, index) => (
          <li
            key={option.value}
            id={`${listId}-${index}`}
            role="option"
            aria-selected={option === selected}
            onPointerMove={() => setActiveIndex(index)}
            onClick={() => choose(option)}
            className={cn("flex cursor-default items-center gap-2.5 rounded-md px-2.5 py-2 select-none", index === activeIndex && "bg-secondary")}
          >
            {option.icon}
            <span className="min-w-0 flex-1">
              <span className="block truncate">{option.label}</span>
              {option.description && <span className="block truncate text-muted-foreground">{option.description}</span>}
            </span>
            {option === selected && (
              <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className="size-4 shrink-0 text-accent-foreground">
                <path d="m3.5 8.5 3 3 6-7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            )}
          </li>
        ))}
      </ul>
      <p role="status" className={cn("text-center text-muted-foreground", found.length === 0 && "px-4 pt-3 pb-6")}>
        {found.length === 0 && emptyMessage}
      </p>
    </Popover>
  );
}

function simplify(text: string): string {
  return text.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();
}
