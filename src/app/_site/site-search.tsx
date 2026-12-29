"use client";

import { useRouter } from "next/navigation";
import { SearchIcon } from "lucide-react";
import { Button } from "@/registry/free/atoms/button";
import { CommandPalette, type CommandItem } from "@/registry/free/molecules/command-palette";

/** Item ids are the paths they open. */
export function SiteSearch({ items }: { items: readonly CommandItem[] }) {
  const router = useRouter();
  return (
    <CommandPalette
      shortcut
      label="Search components"
      items={items}
      onSelect={(item) => router.push(item.id)}
      trigger={
        <Button variant="outline" aria-label="Search components" className="rounded-full font-normal text-muted-foreground max-lg:size-9 max-lg:px-0">
          <SearchIcon aria-hidden="true" className="size-4" />
          <span className="max-lg:hidden">Search</span>
          <kbd className="ml-6 font-sans text-xs max-lg:hidden">Ctrl K</kbd>
        </Button>
      }
    />
  );
}
