"use client";

import { useState } from "react";
import { Button } from "@/registry/free/atoms/button";
import { EmptyState } from "@/registry/free/atoms/empty-state";
import { Input } from "@/registry/free/atoms/input";
import { SegmentedControl } from "@/registry/free/atoms/segmented-control";
import { ComponentCard, wideComponents, type ComponentCardItem } from "../_site/component-card";

interface Group {
  category: string;
  name: string;
  items: readonly ComponentCardItem[];
}

export function ComponentBrowser({ groups }: { groups: readonly Group[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const visible = groups
    .filter((group) => category === "all" || group.category === category)
    .map((group) => ({
      ...group,
      items: group.items.filter((item) => {
        const text = `${item.title} ${item.description} ${group.name}`.toLowerCase();
        return words.every((word) => text.includes(word));
      }),
    }))
    .filter((group) => group.items.length > 0);
  const count = visible.reduce((sum, group) => sum + group.items.length, 0);

  function reset() {
    setQuery("");
    setCategory("all");
  }

  return (
    <div>
      <div className="grid gap-4">
        <Input
          type="search"
          aria-label="Search components"
          placeholder="Search components"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          className="h-9 max-w-xs px-3"
        />
        <SegmentedControl
          aria-label="Category"
          value={category}
          onValueChange={setCategory}
          className="max-w-full justify-self-start overflow-x-auto"
          options={[{ value: "all", label: "All" }, ...groups.map((group) => ({ value: group.category, label: group.name }))]}
        />
      </div>
      <p role="status" className="sr-only">{count} components</p>
      <div className="mt-10 grid gap-14">
        {visible.map((group) => (
          <section key={group.category} aria-labelledby={`group-${group.category}`}>
            <h2 id={`group-${group.category}`} className="mb-4 flex items-baseline gap-2 text-base font-medium">
              {group.name}
              <span className="text-xs font-normal text-muted-foreground tabular-nums">{group.items.length}</span>
            </h2>
            <ul className="grid gap-4 md:grid-cols-2">
              {wideFirst(group.items).map((item) => <ComponentCard key={item.name} item={item} />)}
            </ul>
          </section>
        ))}
        {count === 0 && (
          <EmptyState
            title={`Nothing matches “${query}”`}
            description="Try a shorter word, or look through every component."
            action={<Button variant="outline" onClick={reset}>Show all components</Button>}
          />
        )}
      </div>
    </div>
  );
}

/** Full-width cards lead, so they leave no holes between the others. */
function wideFirst(items: readonly ComponentCardItem[]) {
  return [...items].sort((one, two) => Number(wideComponents.has(two.name)) - Number(wideComponents.has(one.name)));
}
