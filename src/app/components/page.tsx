import type { Metadata } from "next";
import { ComponentBrowser } from "./component-browser";
import { componentGroups, freeComponents } from "./component-list";
import { ComponentNav } from "./component-nav";

export const metadata: Metadata = {
  title: "Components",
  description: "Every free Nuklo component, live and ready to copy into a SaaS product.",
};

const groups = componentGroups.map((group) => ({
  ...group,
  items: group.items.map(({ name, title, description }) => ({ name, title, description })),
}));

export default function ComponentsPage() {
  return (
    <div className="mx-auto grid w-full max-w-380 px-4 sm:px-6 lg:grid-cols-[16rem_minmax(0,1fr)]">
      <div className="border-border max-lg:hidden lg:border-r"><ComponentNav /></div>
      <main className="w-full min-w-0 pt-8 pb-28 sm:pt-12 lg:pl-10 xl:pl-16">
        <h1 className="text-3xl font-medium">Components</h1>
        <p className="mt-3 mb-8 max-w-xl text-lg text-pretty text-muted-foreground">
          {freeComponents.length} free parts for building a SaaS product. Each one runs here, so try it before you install it.
        </p>
        <ComponentBrowser groups={groups} />
      </main>
    </div>
  );
}
