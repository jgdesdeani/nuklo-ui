import Link from "next/link";
import { categoryNames, freeComponents } from "../components/component-list";
import { LogoMark } from "./logo";
import { SiteSearch } from "./site-search";
import { ThemeToggle } from "./theme-toggle";

const linkClass =
  "rounded-md px-2 py-1.5 text-xs sm:text-sm text-muted-foreground transition-colors outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring sm:px-3.5";

const searchItems = [
  { id: "/components", label: "All components", group: "Pages" },
  { id: "/design-system", label: "Design system", group: "Pages", keywords: "colors type spacing motion" },
  { id: "/#pricing", label: "Pricing", group: "Pages" },
  ...freeComponents.map((meta) => ({
    id: `/components/${meta.name}`,
    label: meta.title,
    group: categoryNames[meta.category],
    keywords: meta.description,
  })),
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 bg-background/85 backdrop-blur-lg">
      <div className="mx-auto flex h-16 max-w-380 items-center gap-2 px-4 sm:px-6 md:grid md:grid-cols-3">
        <Link
          href="/"
          aria-label="Nuklo UI home"
          className="mr-auto flex items-center gap-2.5 rounded-md outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <LogoMark />
          <span className="hidden text-xl leading-none font-medium tracking-[-0.03em] sm:inline">Nuklo</span>
        </Link>
        <nav aria-label="Main" className="flex items-center rounded-lg bg-muted p-1 md:mx-auto">
          <Link href="/components" className={linkClass}>Components</Link>
          <Link href="/design-system" className={`${linkClass} whitespace-nowrap`}>Design system</Link>
          <Link href="/#pricing" className={`${linkClass} hidden sm:block`}>Pricing</Link>
        </nav>
        <div className="flex items-center gap-2 md:ml-auto">
          <SiteSearch items={searchItems} />
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
