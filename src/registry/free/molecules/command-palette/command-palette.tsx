"use client";

import { useEffect, useId, useState, type KeyboardEvent, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Dialog } from "@/registry/free/atoms/dialog";
import { Input } from "@/registry/free/atoms/input";

export interface CommandItem {
  id: string;
  label: string;
  /** Items with the same group sit together under its name. */
  group?: string;
  icon?: ReactNode;
  /** Text at the end, such as a shortcut. */
  hint?: string;
  /** Extra words that find this item. */
  keywords?: string;
}

export interface CommandPaletteProps {
  items: readonly CommandItem[];
  onSelect: (item: CommandItem) => void;
  /** Accessible name and placeholder of the search field. */
  label?: string;
  emptyMessage?: ReactNode;
  trigger?: ReactNode;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Opens with Ctrl K, or ⌘ K on a Mac. */
  shortcut?: boolean;
  className?: string;
}

export function CommandPalette({
  items,
  onSelect,
  label = "Search or run a command",
  emptyMessage = "Nothing matches your search",
  trigger,
  open,
  onOpenChange,
  shortcut = false,
  className,
}: CommandPaletteProps) {
  const listId = useId();
  const [internalOpen, setInternalOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const isOpen = open ?? internalOpen;

  const words = simplify(query).split(/\s+/).filter(Boolean);
  const matches = items.filter((item) => {
    const text = simplify(`${item.label} ${item.group ?? ""} ${item.keywords ?? ""}`);
    return words.every((word) => text.includes(word));
  });
  // Names that start with the search lead, then names that contain it, then other matches.
  const start = words.join(" ");
  const rank = (item: CommandItem) => {
    const position = start ? simplify(item.label).indexOf(start) : 0;
    return position === 0 ? 0 : position > 0 ? 1 : 2;
  };
  matches.sort((one, two) => rank(one) - rank(two));
  const groups = [...new Set(matches.map((item) => item.group ?? ""))];
  const found = groups.flatMap((group) => matches.filter((item) => (item.group ?? "") === group));

  function handleOpenChange(next: boolean) {
    setQuery("");
    setActiveIndex(0);
    setInternalOpen(next);
    onOpenChange?.(next);
  }

  useEffect(() => {
    if (!shortcut) return;
    function handleShortcut(event: globalThis.KeyboardEvent) {
      if (event.key.toLowerCase() !== "k" || !(event.metaKey || event.ctrlKey)) return;
      event.preventDefault();
      setQuery("");
      setActiveIndex(0);
      setInternalOpen(!isOpen);
      onOpenChange?.(!isOpen);
    }
    window.addEventListener("keydown", handleShortcut);
    return () => window.removeEventListener("keydown", handleShortcut);
  }, [shortcut, isOpen, onOpenChange]);

  function choose(item: CommandItem) {
    handleOpenChange(false);
    onSelect(item);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Enter") {
      event.preventDefault();
      const item = found[activeIndex];
      if (item) choose(item);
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
    <Dialog bare title={label} trigger={trigger} open={isOpen} onOpenChange={handleOpenChange} className={cn("overflow-hidden", className)}>
      <div className="relative border-b border-border">
        <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-muted-foreground">
          <path d="m13 13-2.75-2.75M11.5 7a4.5 4.5 0 1 1-9 0 4.5 4.5 0 0 1 9 0Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
        <Input
          role="combobox"
          aria-label={label}
          aria-expanded="true"
          aria-controls={listId}
          aria-activedescendant={found.length > 0 ? `${listId}-${activeIndex}` : undefined}
          autoComplete="off"
          placeholder={label}
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setActiveIndex(0);
          }}
          onKeyDown={handleKeyDown}
          className="h-13 border-transparent bg-transparent pl-11 shadow-none focus-visible:border-transparent focus-visible:ring-0"
        />
      </div>
      <div id={listId} role="listbox" aria-label={label} className="h-80 overflow-y-auto p-2">
        {groups.map((group) => (
          <div key={group} role="group" aria-label={group || undefined} className="not-first:mt-2">
            {group && <p aria-hidden="true" className="px-3 py-1.5 text-xs text-muted-foreground">{group}</p>}
            {found.map((item, index) =>
              (item.group ?? "") !== group ? null : (
                <div
                  key={item.id}
                  id={`${listId}-${index}`}
                  role="option"
                  aria-selected={index === activeIndex}
                  onPointerMove={() => setActiveIndex(index)}
                  onClick={() => choose(item)}
                  className={cn("flex cursor-default items-center gap-3 rounded-md px-3 py-2.5 select-none", index === activeIndex && "bg-secondary")}
                >
                  {item.icon && <span aria-hidden="true" className="shrink-0 text-muted-foreground *:size-4">{item.icon}</span>}
                  <span className="min-w-0 flex-1 truncate">{item.label}</span>
                  {item.hint && <span className="text-xs text-muted-foreground">{item.hint}</span>}
                </div>
              ),
            )}
          </div>
        ))}
        <p role="status" className={cn("text-center text-muted-foreground", found.length === 0 && "py-12")}>
          {found.length === 0 && emptyMessage}
        </p>
      </div>
    </Dialog>
  );
}

function simplify(text: string): string {
  return text.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();
}
