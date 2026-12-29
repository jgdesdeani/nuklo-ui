import Link from "next/link";
import { buttonVariants } from "@/registry/free/atoms/button";
import { ComponentCard, type ComponentCardItem } from "./component-card";

export function Library({ items, total }: { items: readonly ComponentCardItem[]; total: number }) {
  return (
    <div>
      <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => <ComponentCard key={item.name} item={item} />)}
      </ul>
      <div className="mt-12 flex justify-center">
        <Link href="/components" className={buttonVariants({ variant: "outline", size: "lg" })}>
          Browse all {total} components
        </Link>
      </div>
    </div>
  );
}
