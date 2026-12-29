import { componentGroups } from "./component-list";
import { ComponentNav, type NavGroup } from "./component-nav";

const groups: readonly NavGroup[] = componentGroups.map(({ category, name, items }) => ({
  category,
  name,
  items: items.map((item) => ({ name: item.name, title: item.title })),
}));

// Every page is built ahead of time, and links load the whole page before the click.
export const instant = false;

/** The list stays in place while the page beside it changes. */
export default function ComponentsLayout({ children }: LayoutProps<"/components">) {
  return (
    <div className="mx-auto grid w-full max-w-380 px-4 sm:px-6 lg:grid-cols-[16rem_minmax(0,1fr)]">
      <ComponentNav groups={groups} />
      {children}
    </div>
  );
}
