import type { Metadata } from "next";
import type { ReactNode } from "react";
import { colorTokens, radiusScale, spacingScale, typeScale, type ColorTokenName } from "@/core/domain/design-tokens";
import { cn } from "@/lib/utils";
import { Button } from "@/registry/free/atoms/button";
import { Checkbox } from "@/registry/free/atoms/checkbox";
import { Input } from "@/registry/free/atoms/input";
import { RadioIndicator } from "@/registry/free/atoms/radio-indicator";
import { Slider } from "@/registry/free/atoms/slider";
import { Switch } from "@/registry/free/atoms/switch";
import { CoreTuner } from "../_site/core-tuner";
import { MotionSamples } from "./motion-samples";

export const metadata: Metadata = {
  title: "Design system",
  description: "The colors, type, spacing, corners, motion and control states behind Nuklo UI.",
};

const surfaces: { name: ColorTokenName; text: ColorTokenName; use: string; className?: string }[] = [
  { name: "core", text: "core-foreground", use: "The accent, for what is selected", className: "sm:col-span-4 sm:row-span-2" },
  { name: "primary", text: "primary-foreground", use: "Main actions", className: "sm:col-span-2 sm:row-span-2" },
  { name: "accent", text: "accent-foreground", use: "Selected areas", className: "sm:col-span-3" },
  { name: "muted", text: "muted-foreground", use: "Quiet areas", className: "sm:col-span-3" },
  { name: "success", text: "success-foreground", use: "Good news", className: "sm:col-span-2" },
  { name: "warning", text: "warning-foreground", use: "Needs attention", className: "sm:col-span-2" },
  { name: "destructive", text: "destructive-foreground", use: "Errors and deleting", className: "sm:col-span-2" },
];

const typeSteps: { name: keyof typeof typeScale; className: string; text: string }[] = [
  { name: "7xl", className: "text-5xl tracking-[-0.065em] sm:text-7xl", text: "Good morning, Inés" },
  { name: "4xl", className: "text-4xl font-medium", text: "Usage and billing" },
  { name: "3xl", className: "text-3xl font-medium", text: "Your week at a glance" },
  { name: "2xl", className: "text-2xl font-medium", text: "Choose a plan" },
  { name: "lg", className: "text-lg", text: "Invite your team and start the first project together." },
  { name: "base", className: "text-base", text: "Files stay in the trash for 30 days before they are removed." },
  { name: "sm", className: "text-sm", text: "Buttons, fields, menus and tables." },
  { name: "xs", className: "text-xs text-muted-foreground", text: "Descriptions, badges and shortcuts." },
];

const corners = [
  { step: "sm", className: "rounded-sm", use: "Checkboxes, badges" },
  { step: "md", className: "rounded-md", use: "Buttons, fields" },
  { step: "lg", className: "rounded-lg", use: "Radio cards" },
  { step: "xl", className: "rounded-xl", use: "Cards" },
  { step: "2xl", className: "rounded-2xl", use: "Stages" },
] as const;

export default function DesignSystemPage() {
  return (
    <main className="mx-auto w-full max-w-7xl px-4 pt-14 pb-24 sm:px-8 lg:pt-20">
      <div className="grid items-end gap-10 pb-20 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <h1 className="text-5xl leading-none font-normal tracking-[-0.065em] text-balance sm:text-7xl">
            The rules behind every detail
          </h1>
          <p className="mt-6 max-w-xl text-lg text-pretty text-muted-foreground">
            Quiet surfaces, one accent and one corner. Change the two values here and the page updates.
          </p>
        </div>
        <CoreTuner className="lg:col-span-4" />
      </div>

      <Chapter title="Color" intro="Neutral grays, one accent and three signals. Text on each one meets WCAG AA in both modes, with all five accents.">
        <div className="grid gap-2 sm:grid-cols-6">
          {surfaces.map((surface) => (
            <div
              key={surface.name}
              style={{ backgroundColor: `var(--${surface.name})`, color: `var(--${surface.text})` }}
              className={cn("flex min-h-32 flex-col justify-between gap-6 rounded-xl border border-border p-5", surface.className)}
            >
              <div>
                <h3 className="font-medium">{surface.name}</h3>
                <p className="text-sm">{surface.use}</p>
              </div>
              <TokenValue name={surface.name} />
            </div>
          ))}
        </div>
      </Chapter>

      <Chapter title="Type" intro="Geist throughout. Small, tight text keeps the interface dense, and only opening headings go large. Sizes are in pixels.">
        <div className="grid gap-8">
          {typeSteps.map((step) => (
            <div key={step.name} className="grid items-baseline gap-x-6 gap-y-1 sm:grid-cols-[3rem_1fr]">
              <span className="text-sm text-muted-foreground tabular-nums">{typeScale[step.name].size}</span>
              <p className={cn("text-pretty", step.className)}>{step.text}</p>
            </div>
          ))}
        </div>
      </Chapter>

      <Chapter title="Spacing" intro="Related things sit close and separate things sit far apart. The space around a group is always larger than the space inside it. Sizes are in pixels.">
        <dl className="grid gap-5">
          {spacingScale.map((step) => (
            <div key={step.size} className="grid items-center gap-x-6 gap-y-2 sm:grid-cols-[3rem_10rem_1fr]">
              <dt className="text-sm text-muted-foreground tabular-nums">{step.size}</dt>
              <dd aria-hidden="true"><span className="block h-6 rounded-sm bg-core" style={{ width: step.size }} /></dd>
              <dd className="text-sm">{step.use}</dd>
            </div>
          ))}
        </dl>
      </Chapter>

      <Chapter title="Corners" intro="Larger things get larger corners. Each step multiplies the base, so one number changes them all.">
        <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-5">
          {corners.map((corner) => (
            <div key={corner.step}>
              <div className={cn("aspect-square border border-core bg-accent", corner.className)} />
              <h3 className="mt-3 font-medium">{corner.step}</h3>
              <p className="text-sm text-muted-foreground">
                {corner.use}, {radiusScale[corner.step]}×
              </p>
            </div>
          ))}
        </div>
      </Chapter>

      <Chapter title="Motion" intro="Three speeds. Movement only answers something a person did, and it stops when they ask for reduced motion.">
        <MotionSamples />
      </Chapter>

      <Chapter title="Control states" intro="Off, on and unavailable read the same way in every control.">
        <div className="overflow-x-auto rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-ring" tabIndex={0} role="group" aria-label="Control states">
          <table className="w-full min-w-lg text-left">
            <thead className="text-sm text-muted-foreground">
              <tr>
                <th scope="col" className="pb-3 font-normal">Control</th>
                <th scope="col" className="pb-3 font-normal">Off</th>
                <th scope="col" className="pb-3 font-normal">On</th>
                <th scope="col" className="pb-3 font-normal">Unavailable</th>
              </tr>
            </thead>
            <tbody>
              <StateRow name="Switch" states={[<Switch key="a" aria-label="Switch off" />, <Switch key="b" aria-label="Switch on" defaultChecked />, <Switch key="c" aria-label="Switch unavailable" disabled />]} />
              <StateRow name="Checkbox" states={[<Checkbox key="a" aria-label="Checkbox off" />, <Checkbox key="b" aria-label="Checkbox on" defaultChecked />, <Checkbox key="c" aria-label="Checkbox unavailable" disabled />]} />
              <StateRow name="Radio" states={[<RadioIndicator key="a" checked={false} />, <RadioIndicator key="b" checked />, <RadioIndicator key="c" checked={false} className="opacity-50" />]} />
              <StateRow name="Slider" states={[<Slider key="a" aria-label="Slider at zero" className="max-w-32" />, <Slider key="b" aria-label="Slider at seventy" defaultValue={70} className="max-w-32" />, <Slider key="c" aria-label="Slider unavailable" disabled defaultValue={40} className="max-w-32" />]} />
              <StateRow name="Field" states={[<Input key="a" aria-label="Empty field" placeholder="Name" className="max-w-36" />, <Input key="b" aria-label="Filled field" defaultValue="Inés" className="max-w-36" />, <Input key="c" aria-label="Unavailable field" disabled defaultValue="Inés" className="max-w-36" />]} />
              <StateRow name="Button" states={[<Button key="a" variant="outline">Follow</Button>, <Button key="b">Following</Button>, <Button key="c" disabled>Follow</Button>]} />
            </tbody>
          </table>
        </div>
      </Chapter>
    </main>
  );
}

function Chapter({ title, intro, children }: { title: string; intro: string; children: ReactNode }) {
  return (
    <section className="grid gap-x-8 gap-y-8 border-t border-border py-16 lg:grid-cols-12 lg:py-20">
      <div className="lg:col-span-4">
        <h2 className="text-2xl font-medium">{title}</h2>
        <p className="mt-3 max-w-sm text-base text-pretty text-muted-foreground">{intro}</p>
      </div>
      <div className="min-w-0 lg:col-span-8">{children}</div>
    </section>
  );
}

function TokenValue({ name }: { name: ColorTokenName }) {
  const { light, dark } = colorTokens[name];
  if (light === dark) return <code className="font-mono text-xs">{light}</code>;
  return (
    <dl className="grid gap-1 font-mono text-xs">
      <div><dt className="inline">light </dt><dd className="inline break-words">{light}</dd></div>
      <div><dt className="inline">dark </dt><dd className="inline break-words">{dark}</dd></div>
    </dl>
  );
}

function StateRow({ name, states }: { name: string; states: ReactNode[] }) {
  return (
    <tr className="border-t border-border">
      <th scope="row" className="py-4 pr-4 font-medium">{name}</th>
      {states.map((state, index) => (
        <td key={index} className="py-4 pr-4">{state}</td>
      ))}
    </tr>
  );
}
