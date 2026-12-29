import Link from "next/link";
import { LogoMark } from "./logo";

const linkClass =
  "rounded-sm text-muted-foreground transition-colors outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-border">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-8 gap-y-4 px-4 py-10 text-base sm:px-8">
        <p className="mr-auto flex items-center gap-2.5 font-medium">
          <LogoMark className="size-6" />
          Nuklo UI
        </p>
        <Link href="/components" className={linkClass}>Components</Link>
        <Link href="/design-system" className={linkClass}>Design system</Link>
        <Link href="/#pricing" className={linkClass}>Pricing</Link>
        <a href="/llms.txt" className={linkClass}>llms.txt</a>
      </div>
    </footer>
  );
}
