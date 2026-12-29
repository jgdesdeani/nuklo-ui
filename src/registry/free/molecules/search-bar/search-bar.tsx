"use client";

import type { ComponentPropsWithoutRef, FormEvent } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/registry/free/atoms/button";
import { Input } from "@/registry/free/atoms/input";

export interface SearchBarProps extends Omit<ComponentPropsWithoutRef<"form">, "onSubmit" | "children"> {
  /** Accessible name of the field. */
  label: string;
  placeholder?: string;
  defaultQuery?: string;
  buttonLabel?: string;
  loading?: boolean;
  onSearch?: (query: string) => void;
}

export function SearchBar({
  label,
  placeholder,
  defaultQuery,
  buttonLabel = "Search",
  loading,
  onSearch,
  className,
  ...props
}: SearchBarProps) {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (loading) return;
    const query = new FormData(event.currentTarget).get("query");
    onSearch?.(typeof query === "string" ? query.trim() : "");
  }

  return (
    <form role="search" {...props} onSubmit={handleSubmit} className={cn("relative w-full", className)}>
      <Input
        type="search"
        name="query"
        aria-label={label}
        placeholder={placeholder}
        defaultValue={defaultQuery}
        className="h-12 rounded-lg pr-28 pl-4"
      />
      <Button type="submit" size="sm" loading={loading} className="absolute top-2 right-2">
        {buttonLabel}
      </Button>
    </form>
  );
}
