import type { ReactNode } from "react";
import type { ComponentMeta } from "@/core/domain/component-meta";
import { Badge } from "@/registry/free/atoms/badge";

export function Preview({ meta, children }: { meta: ComponentMeta; children: ReactNode }) {
  return (
    <section className="grid gap-6 border-t border-border py-10 md:grid-cols-3 md:gap-10">
      <div>
        <h2 className="flex items-center gap-2 text-lg font-semibold tracking-tight">
          {meta.title}
          {meta.tier === "pro" && <Badge variant="accent">Pro</Badge>}
        </h2>
        <p className="mt-1 text-sm text-pretty text-muted-foreground">{meta.description}</p>
      </div>
      <div className="min-w-0 md:col-span-2">{children}</div>
    </section>
  );
}
