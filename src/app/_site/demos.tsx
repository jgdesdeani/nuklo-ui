"use client";

import { useEffect, useState, type ComponentType } from "react";
import { DownloadIcon, PackageIcon, PlusIcon, TruckIcon, UploadIcon, ZapIcon } from "lucide-react";
import { Accordion } from "@/registry/free/atoms/accordion";
import { ActivityGrid } from "@/registry/free/atoms/activity-grid";
import { Avatar } from "@/registry/free/atoms/avatar";
import { Badge } from "@/registry/free/atoms/badge";
import { Button } from "@/registry/free/atoms/button";
import { Calendar } from "@/registry/free/atoms/calendar";
import { Checkbox } from "@/registry/free/atoms/checkbox";
import { Input } from "@/registry/free/atoms/input";
import { OtpInput } from "@/registry/free/atoms/otp-input";
import { ProgressRing } from "@/registry/free/atoms/progress-ring";
import { RadioIndicator } from "@/registry/free/atoms/radio-indicator";
import { SegmentedControl } from "@/registry/free/atoms/segmented-control";
import { Skeleton } from "@/registry/free/atoms/skeleton";
import { Slider } from "@/registry/free/atoms/slider";
import { Switch } from "@/registry/free/atoms/switch";
import { Tooltip } from "@/registry/free/atoms/tooltip";
import { RadioCard, RadioCards } from "@/registry/free/molecules/radio-cards";
import { SearchBar } from "@/registry/free/molecules/search-bar";
import { MetricCard } from "@/registry/free/organisms/metric-card";
import { productDemos } from "./product-demos";
import { commitDays, revenueRanges } from "./sample-data";

const usd: Intl.NumberFormatOptions = { style: "currency", currency: "USD", maximumFractionDigits: 0 };

function useDemoLoading() {
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    if (!loading) return;
    const timer = setTimeout(() => setLoading(false), 1600);
    return () => clearTimeout(timer);
  }, [loading]);
  return [loading, () => setLoading(true)] as const;
}

export function RevenueDemo({ className }: { className?: string }) {
  return <MetricCard title="Revenue" ranges={revenueRanges} format={usd} className={className} />;
}

export function CalendarDemo({ className }: { className?: string }) {
  return <Calendar defaultMonth="2027-01" defaultValue="2027-01-14" className={className} />;
}

export function CodeDemo() {
  const [code, setCode] = useState("418");
  return (
    <div className="grid justify-items-center gap-4 text-center text-sm">
      <div>
        <p className="font-medium">Enter your code</p>
        <p className="text-muted-foreground">Any six digits work in this demo</p>
      </div>
      <OtpInput aria-label="Verification code" value={code} onValueChange={setCode} className="gap-1.5" />
      <p aria-live="polite" className="h-5 text-muted-foreground">
        {code.length === 6 ? "Code accepted" : `${6 - code.length} digits left`}
      </p>
    </div>
  );
}

export function StorageDemo() {
  const [used, setUsed] = useState(64);
  return (
    <div className="flex items-center gap-6">
      <ProgressRing aria-label="Storage used" value={used}>
        <span className="text-xl font-medium tabular-nums">{used}%</span>
      </ProgressRing>
      <div className="grid justify-items-start gap-3 text-sm">
        <div>
          <p className="font-medium">Storage</p>
          <p className="text-muted-foreground tabular-nums">{used} of 100 GB</p>
        </div>
        <Button variant="outline" size="sm" onClick={() => setUsed((value) => (value >= 100 ? 16 : value + 12))}>
          <PlusIcon aria-hidden="true" className="size-3.5" />
          Add files
        </Button>
      </div>
    </div>
  );
}

function ButtonDemo() {
  const [loading, start] = useDemoLoading();
  return (
    <div className="grid justify-items-center gap-3">
      <div className="flex gap-3">
        <Button variant="core" loading={loading} onClick={start}>
          <UploadIcon aria-hidden="true" className="size-4" />
          Upload file
        </Button>
        <Button>Continue</Button>
      </div>
      <div className="flex gap-3">
        <Button variant="outline">
          <DownloadIcon aria-hidden="true" className="size-4" />
          Export
        </Button>
        <Button variant="secondary">Duplicate</Button>
        <Button variant="ghost">Cancel</Button>
      </div>
    </div>
  );
}

function SearchDemo() {
  const [loading, start] = useDemoLoading();
  return <SearchBar label="Search projects" placeholder="Search projects" loading={loading} onSearch={start} className="max-w-sm" />;
}

function InputDemo() {
  return (
    <div className="grid w-full max-w-72 gap-4 text-sm">
      <label className="grid gap-1.5 font-medium">
        Workspace
        <Input defaultValue="Northwind" />
      </label>
      <div className="grid gap-1.5">
        <label htmlFor="demo-email" className="font-medium">Email</label>
        <Input id="demo-email" defaultValue="ines@northwind" aria-invalid aria-describedby="demo-email-error" />
        <p id="demo-email-error" className="text-destructive">Add the ending, such as .com</p>
      </div>
    </div>
  );
}

function PriceDemo() {
  const [price, setPrice] = useState(140);
  return (
    <div className="w-full max-w-72 text-sm">
      <div className="mb-3 flex justify-between">
        <span className="font-medium">Highest price</span>
        <span className="text-accent-foreground tabular-nums">${price}</span>
      </div>
      <Slider aria-label="Highest price" min={20} max={240} step={5} value={price} onValueChange={setPrice} />
      <div className="mt-1 flex justify-between text-muted-foreground tabular-nums">
        <span>$20</span>
        <span>$240</span>
      </div>
    </div>
  );
}

const preferences = [
  { label: "Weekly summary", hint: "Every Monday morning", on: true },
  { label: "Mentions", hint: "When someone writes your name", on: true },
  { label: "Product news", hint: "About once a month", on: false },
];

function PreferencesDemo() {
  return (
    <div className="w-full max-w-72 divide-y divide-border rounded-xl border border-border bg-card px-4 text-sm shadow-md">
      {preferences.map((item) => (
        <label key={item.label} className="flex cursor-pointer items-center justify-between gap-4 py-3">
          <span>
            <span className="block font-medium">{item.label}</span>
            <span className="text-muted-foreground">{item.hint}</span>
          </span>
          <Switch defaultChecked={item.on} />
        </label>
      ))}
    </div>
  );
}

const people = [
  { name: "Inés Marte", role: "Owner", tone: "core" },
  { name: "Tomás Rey", role: "Editor", tone: "ink" },
  { name: "Aiko Sato", role: "Viewer", tone: "neutral" },
] as const;

function PeopleDemo() {
  return (
    <ul className="w-full max-w-72 rounded-xl border border-border bg-card p-2 text-sm shadow-md">
      {people.map((person) => (
        <li key={person.name} className="flex items-center gap-3 p-2">
          <Avatar name={person.name} tone={person.tone} />
          <span className="font-medium">{person.name}</span>
          <span className="ml-auto text-muted-foreground">{person.role}</span>
        </li>
      ))}
    </ul>
  );
}

const orders = [
  { id: "Order 2041", state: "Paid", variant: "success" },
  { id: "Order 2040", state: "Due soon", variant: "warning" },
  { id: "Order 2039", state: "Overdue", variant: "destructive" },
  { id: "Order 2038", state: "Draft", variant: "neutral" },
] as const;

function OrdersDemo() {
  return (
    <ul className="w-full max-w-72 divide-y divide-border rounded-xl border border-border bg-card px-4 text-sm shadow-md">
      {orders.map((order) => (
        <li key={order.id} className="flex items-center justify-between py-3">
          <span className="tabular-nums">{order.id}</span>
          <Badge variant={order.variant}>{order.state}</Badge>
        </li>
      ))}
    </ul>
  );
}

function DeliveryDemo() {
  return (
    <RadioCards aria-label="Delivery" defaultValue="priority" className="w-full max-w-80 gap-2">
      <RadioCard value="economy" title={<IconLabel icon={PackageIcon} text="Economy" />} description="6 to 9 days" detail="$4" />
      <RadioCard value="priority" title={<IconLabel icon={TruckIcon} text="Priority" />} description="2 days" detail="$14" />
      <RadioCard value="courier" title={<IconLabel icon={ZapIcon} text="Same day" />} description="Not offered at this address" detail="$32" disabled />
    </RadioCards>
  );
}

function IconLabel({ icon: Icon, text }: { icon: ComponentType<{ className?: string }>; text: string }) {
  return (
    <span className="inline-flex items-center gap-2">
      <Icon className="size-4 text-muted-foreground" />
      {text}
    </span>
  );
}

export const demos: Record<string, ComponentType> = {
  ...productDemos,
  accordion: () => (
    <Accordion
      className="max-w-80"
      defaultOpen="change"
      items={[
        { id: "change", title: "Can I change my plan?", content: "Yes. The new price starts with your next invoice." },
        { id: "seats", title: "How do seats work?", content: "Each person who can edit uses one seat. Viewers are free." },
        { id: "export", title: "Can I export my data?", content: "Export everything as CSV from the settings page." },
      ]}
    />
  ),
  "activity-grid": () => <ActivityGrid title="Commits" unit="commits" days={commitDays} />,
  avatar: PeopleDemo,
  badge: OrdersDemo,
  button: ButtonDemo,
  calendar: () => <CalendarDemo className="max-sm:p-2" />,
  checkbox: () => (
    <div className="grid gap-3.5 text-sm">
      {["Write the release notes", "Update the changelog", "Tell the team"].map((label, index) => (
        <label key={label} className="flex cursor-pointer items-center gap-3 has-checked:text-muted-foreground has-checked:line-through">
          <Checkbox defaultChecked={index === 0} />
          {label}
        </label>
      ))}
    </div>
  ),
  input: InputDemo,
  "metric-card": () => <RevenueDemo className="min-h-72 w-full max-w-md" />,
  "otp-input": CodeDemo,
  "progress-ring": StorageDemo,
  "radio-cards": DeliveryDemo,
  "radio-indicator": () => (
    <div className="flex gap-6">
      <RadioIndicator checked className="scale-150" />
      <RadioIndicator checked={false} className="scale-150" />
    </div>
  ),
  "search-bar": SearchDemo,
  "segmented-control": () => (
    <SegmentedControl
      aria-label="Calendar view"
      defaultValue="week"
      options={[
        { value: "day", label: "Day" },
        { value: "week", label: "Week" },
        { value: "month", label: "Month" },
      ]}
    />
  ),
  skeleton: () => (
    <div className="grid w-full max-w-72 gap-4 rounded-xl border border-border bg-card p-4 shadow-md">
      <Skeleton className="h-28" />
      <div className="flex items-center gap-3">
        <Skeleton className="size-10 shrink-0 rounded-full" />
        <div className="grid flex-1 gap-2">
          <Skeleton className="h-3" />
          <Skeleton className="h-3 w-2/3" />
        </div>
      </div>
    </div>
  ),
  slider: PriceDemo,
  switch: PreferencesDemo,
  tooltip: () => (
    <Tooltip content="Only people you invite can open it">
      <Button variant="outline">Share privately</Button>
    </Tooltip>
  ),
};

/** Runs the live example of a component by name. */
export function Demo({ name }: { name: string }) {
  const Example = demos[name];
  return Example ? <Example /> : null;
}
