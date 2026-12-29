import Link from "next/link";
import { cn } from "@/lib/utils";
import { componentGroups } from "./component-list";

const linkClass =
  "block rounded-md px-3 py-1.5 text-sm leading-6 transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none";

/** Side list of components. `current` is a component name, or empty on the overview. */
export function ComponentNav({ current, className }: { current?: string; className?: string }) {
  return (
    <nav aria-label="Components" className={cn("lg:sticky lg:top-16 lg:max-h-[calc(100dvh-4rem)] lg:overflow-y-auto lg:py-8 lg:pr-6", className)}>
      <Link
        href="/components"
        aria-current={current ? undefined : "page"}
        className={cn(linkClass, "mb-6", current ? "text-muted-foreground hover:text-foreground" : "bg-secondary font-medium")}
      >
        All components
      </Link>
      <div className="grid gap-6 max-lg:grid-cols-2">
        {componentGroups.map((group) => (
          <div key={group.category}>
            <p className="mb-1.5 px-3 text-sm font-medium">{group.name}</p>
            <ul className="grid gap-px">
              {group.items.map((item) => (
                <li key={item.name}>
                  <Link
                    href={`/components/${item.name}`}
                    aria-current={item.name === current ? "page" : undefined}
                    className={cn(linkClass, item.name === current ? "bg-secondary font-medium" : "text-muted-foreground hover:text-foreground")}
                  >
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </nav>
  );
}
