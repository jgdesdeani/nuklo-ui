"use client";

import { useSelectedLayoutSegment } from "next/navigation";
import { cn } from "@/lib/utils";
import { IntentLink, LinkPending } from "../_site/intent-link";

export interface NavGroup {
  category: string;
  name: string;
  items: readonly { name: string; title: string }[];
}

const linkClass =
  "block rounded-md px-3 py-1.5 text-sm leading-6 transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset motion-reduce:transition-none";

/** Side list of components. Small screens show it only below a component, not on the overview. */
export function ComponentNav({ groups }: { groups: readonly NavGroup[] }) {
  // The component in the address, or null on the overview.
  const current = useSelectedLayoutSegment();
  return (
    <div className={cn("border-border lg:border-r", current ? "max-lg:order-last max-lg:border-t max-lg:py-10" : "max-lg:hidden")}>
      <nav aria-label="Components" className="lg:sticky lg:top-16 lg:max-h-[calc(100dvh-4rem)] lg:overflow-y-auto lg:py-8 lg:pr-6">
        <IntentLink
          href="/components"
          aria-current={current ? undefined : "page"}
          className={cn(linkClass, "mb-6", current ? "text-muted-foreground hover:text-foreground" : "bg-secondary font-medium")}
        >
          All components
          <LinkPending />
        </IntentLink>
        <div className="grid gap-6 max-lg:grid-cols-2">
          {groups.map((group) => (
            <div key={group.category}>
              <p className="mb-1.5 px-3 text-sm font-medium">{group.name}</p>
              <ul className="grid gap-px">
                {group.items.map((item) => (
                  <li key={item.name}>
                    <IntentLink
                      href={`/components/${item.name}`}
                      aria-current={item.name === current ? "page" : undefined}
                      className={cn(linkClass, item.name === current ? "bg-secondary font-medium" : "text-muted-foreground hover:text-foreground")}
                    >
                      {item.title}
                      <LinkPending />
                    </IntentLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </nav>
    </div>
  );
}
