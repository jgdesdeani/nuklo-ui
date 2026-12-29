import type { ReactNode } from "react";
import Link from "next/link";
import { BotIcon, CheckIcon, TerminalIcon } from "lucide-react";
import { Accordion } from "@/registry/free/atoms/accordion";
import { Button, buttonVariants } from "@/registry/free/atoms/button";
import { CopyCommand } from "./_site/copy-command";
import { CoreTuner } from "./_site/core-tuner";
import { CalendarDemo, CodeDemo, Demo, RevenueDemo, StorageDemo } from "./_site/demos";
import { Library } from "./_site/library";
import { freeComponents } from "./components/component-list";
import { installCommand } from "./_site/registry-url";

const featuredNames = ["usage-meter", "dropdown-menu", "stepper", "data-table", "metric-card", "file-dropzone", "radio-cards", "plan-picker"];
const featured = featuredNames.flatMap((name) => {
  const meta = freeComponents.find((item) => item.name === name);
  return meta ? [{ name, title: meta.title, description: meta.description }] : [];
});

const h2 = "text-3xl font-normal tracking-[-0.045em] text-balance sm:text-4xl";
const h2Large = "text-4xl font-normal tracking-[-0.065em] text-balance sm:text-6xl";
const panel = "rounded-xl border border-border bg-card text-card-foreground shadow-md";

const questions = [
  {
    id: "install",
    title: "How do I add a component?",
    content: "Copy the command on its page and run it in your project. The shadcn CLI adds the files and the packages they need.",
  },
  {
    id: "need",
    title: "What does my project need?",
    content: "React 19, TypeScript, Tailwind CSS 4 and a shadcn setup. Components use the same color names as shadcn, so they pick up your theme.",
  },
  {
    id: "change",
    title: "Can I change how they look?",
    content: "Yes. The files are yours to edit, and one accent and one corner value restyle all of them.",
  },
  {
    id: "motion",
    title: "Do animations respect reduced motion?",
    content: "Yes. When someone asks their device for less motion, components change state without moving.",
  },
  {
    id: "pro",
    title: "When can I buy Pro?",
    content: "Pro is still being built. The price shown here is the planned founder price, and nothing is charged today.",
  },
];

export default function Home() {
  return (
    <main>
      <section className="core-glow mx-2 overflow-hidden rounded-3xl border border-border bg-muted sm:mx-5">
        <div className="mx-auto max-w-4xl px-4 pt-20 text-center sm:pt-28">
          <h1 className="text-5xl leading-none font-normal tracking-[-0.065em] text-balance sm:text-7xl lg:text-8xl">
            Interface details, already finished
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-xl leading-7.5 text-pretty text-muted-foreground sm:mt-8 sm:text-[1.375rem] sm:leading-8.5">
            {freeComponents.length} React components for SaaS products, with motion, dark mode and keyboard support built in.
            Install them with the shadcn CLI and keep the code.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/components" className={buttonVariants({ size: "lg" })}>Browse components</Link>
            <Link href="/design-system" className={buttonVariants({ size: "lg", variant: "outline" })}>
              See the design system
            </Link>
          </div>
        </div>
        <div className="mx-auto mt-16 grid max-w-6xl items-stretch justify-center gap-4 px-4 pb-10 sm:px-8 sm:pb-16 md:grid-cols-[auto_1fr] xl:grid-cols-[auto_1fr_20rem]">
          <CalendarDemo className="hidden md:block" />
          <RevenueDemo className="min-h-80 shadow-lg" />
          <div className="grid gap-4 md:col-span-2 md:grid-cols-2 xl:col-span-1 xl:grid-cols-1">
            <div className={`${panel} grid place-items-center p-5`}><StorageDemo /></div>
            <div className={`${panel} grid place-items-center px-2 py-5`}><CodeDemo /></div>
          </div>
        </div>
      </section>

      <div className="mx-auto grid max-w-7xl gap-28 px-4 py-28 sm:px-8 lg:gap-40 lg:py-36">
        <section id="library" aria-labelledby="library-title">
          <h2 id="library-title" className={`${h2} mb-6`}>Everything here works, so try it</h2>
          <Library items={featured} total={freeComponents.length} />
        </section>

        <section aria-labelledby="install-title">
          <h2 id="install-title" className={`${h2Large} max-w-2xl`}>Add it yourself, or ask your agent</h2>
          <div className="mt-12 grid gap-4 lg:grid-cols-2">
            <InstallCard icon={<TerminalIcon aria-hidden="true" className="size-5" />} title="From your terminal" text="One command copies the component into your project, with the packages it needs.">
              <CopyCommand command={installCommand("metric-card")} />
            </InstallCard>
            <InstallCard icon={<BotIcon aria-hidden="true" className="size-5" />} title="From your coding agent" text="Point it at llms.txt. It lists every component with what it does and how to install it.">
              <CopyCommand command={`Read ${installCommand("").split(" ").at(-1)?.replace("/r/.json", "/llms.txt")} and add a calendar to this page`} />
            </InstallCard>
          </div>
        </section>

        <section aria-labelledby="theme-title" className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 id="theme-title" className={h2}>Two values make it yours</h2>
            <p className="mt-4 mb-8 text-pretty text-muted-foreground">
              Pick an accent and a corner. Every component on this site follows, in light and in dark.
            </p>
            <CoreTuner />
          </div>
          <div className="core-glow grid gap-4 rounded-3xl border border-border bg-muted p-4 sm:p-8 md:grid-cols-2 lg:col-span-8 [&>*]:grid [&>*]:min-w-0 [&>*]:place-items-center">
            <div className="light rounded-2xl bg-background px-4 py-8 text-foreground"><ThemeSample /></div>
            <div className="dark rounded-2xl bg-background px-4 py-8 text-foreground"><ThemeSample /></div>
          </div>
        </section>

        <section id="pricing" aria-labelledby="pricing-title">
          <h2 id="pricing-title" className={`${h2Large} text-center`}>Start free, own the rest</h2>
          <p className="mx-auto mt-5 max-w-md text-center text-pretty text-muted-foreground">
            Free covers the parts every product needs. Pro will add complete sections, paid once.
          </p>
          <div className="mx-auto mt-12 grid max-w-5xl gap-2 rounded-3xl border border-border bg-muted p-2 lg:grid-cols-5">
            <div className="flex flex-col rounded-2xl bg-card p-7 text-card-foreground shadow-xs sm:p-9 lg:col-span-2">
              <h3 className="text-lg">Free</h3>
              <p className="mt-8 text-5xl tracking-tighter">$0</p>
              <Benefits items={[`${freeComponents.length} components`, "Light and dark mode", "Source code you keep", "llms.txt for agents"]} />
              <Link href="/components" className={buttonVariants({ size: "lg", variant: "outline", className: "mt-auto w-full" })}>
                Browse components
              </Link>
            </div>
            <div className="core-glow flex flex-col rounded-2xl bg-card p-7 text-card-foreground shadow-xs sm:p-9 lg:col-span-3">
              <h3 className="text-lg">Pro</h3>
              <p className="mt-8 flex items-baseline gap-3">
                <span className="text-7xl tracking-tighter">$79</span>
                <span className="text-sm text-muted-foreground">once, planned founder price</span>
              </p>
              <Benefits items={["Everything in Free", "AI insights and composer", "Scheduling, invoices and contacts", "Kanban boards and team invites"]} />
              <Button variant="core" size="lg" disabled className="mt-auto w-full">Not on sale yet</Button>
            </div>
          </div>
        </section>

        <section aria-labelledby="questions-title" className="grid gap-8 lg:grid-cols-12">
          <h2 id="questions-title" className={`${h2} lg:col-span-5`}>Before you install</h2>
          <Accordion items={questions} defaultOpen="install" className="lg:col-span-7" />
        </section>
      </div>
    </main>
  );
}

function InstallCard({ icon, title, text, children }: { icon: ReactNode; title: string; text: string; children: ReactNode }) {
  return (
    <div className="flex min-w-0 flex-col rounded-2xl border border-border bg-muted p-6 sm:p-8">
      <span className="text-accent-foreground">{icon}</span>
      <h3 className="mt-16 text-base font-medium">{title}</h3>
      <p className="mt-1.5 mb-6 max-w-sm text-sm text-pretty text-muted-foreground">{text}</p>
      <div className="mt-auto min-w-0">{children}</div>
    </div>
  );
}

function ThemeSample() {
  return (
    <div className="grid w-full min-w-0 justify-items-center gap-8">
      <Demo name="switch" />
      <Demo name="slider" />
      <Demo name="button" />
    </div>
  );
}

function Benefits({ items: benefits }: { items: string[] }) {
  return (
    <ul className="mt-8 mb-10 grid gap-3 border-t border-border pt-8 text-sm">
      {benefits.map((benefit) => (
        <li key={benefit} className="flex items-center gap-3">
          <CheckIcon aria-hidden="true" className="size-4 text-accent-foreground" />
          {benefit}
        </li>
      ))}
    </ul>
  );
}
