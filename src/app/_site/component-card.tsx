import { cn } from "@/lib/utils";
import { Demo } from "./demos";
import { IntentLink, LinkPending } from "./intent-link";

export interface ComponentCardItem {
  name: string;
  title: string;
  description: string;
}

/** These need the full width to show what they do. */
export const wideComponents: ReadonlySet<string> = new Set(["data-table", "plan-picker"]);

export function ComponentCard({ item }: { item: ComponentCardItem }) {
  return (
    <li className={cn("row-span-2 grid min-w-0 grid-rows-subgrid gap-0 overflow-hidden rounded-2xl border border-border bg-card", wideComponents.has(item.name) && "col-span-full")}>
      <div className="grid min-h-80 place-items-center bg-muted px-5 py-10 sm:px-8 [&>*]:min-w-0">
        <Demo name={item.name} />
      </div>
      <IntentLink
        href={`/components/${item.name}`}
        className="group block rounded-b-2xl px-4 py-3.5 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
      >
        <span className="block text-sm font-medium underline-offset-4 group-hover:underline">{item.title}<LinkPending /></span>
        <span className="mt-0.5 block text-xs text-pretty text-muted-foreground">{item.description}</span>
      </IntentLink>
    </li>
  );
}
