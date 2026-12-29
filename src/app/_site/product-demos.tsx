"use client";

import { cn } from "@/lib/utils";
import { useState, type ComponentType } from "react";
import {
  CopyIcon, CreditCardIcon, FolderPlusIcon, InboxIcon, LogOutIcon, MoreHorizontalIcon,
  PencilIcon, SettingsIcon, TrashIcon, UserPlusIcon, UsersIcon,
} from "lucide-react";
import { Alert } from "@/registry/free/atoms/alert";
import { Avatar } from "@/registry/free/atoms/avatar";
import { Badge, type BadgeProps } from "@/registry/free/atoms/badge";
import { Breadcrumb } from "@/registry/free/atoms/breadcrumb";
import { Button } from "@/registry/free/atoms/button";
import { Checkbox } from "@/registry/free/atoms/checkbox";
import { Dialog, DialogClose } from "@/registry/free/atoms/dialog";
import { Drawer, DrawerClose } from "@/registry/free/atoms/drawer";
import { DropdownMenu, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator } from "@/registry/free/atoms/dropdown-menu";
import { EmptyState } from "@/registry/free/atoms/empty-state";
import { FileDropzone } from "@/registry/free/atoms/file-dropzone";
import { FormField } from "@/registry/free/atoms/form-field";
import { Input } from "@/registry/free/atoms/input";
import { Pagination } from "@/registry/free/atoms/pagination";
import { Popover } from "@/registry/free/atoms/popover";
import { Progress } from "@/registry/free/atoms/progress";
import { RadioGroup } from "@/registry/free/atoms/radio-group";
import { Select } from "@/registry/free/atoms/select";
import { Stepper } from "@/registry/free/atoms/stepper";
import { Tabs } from "@/registry/free/atoms/tabs";
import { Textarea } from "@/registry/free/atoms/textarea";
import { ToastProvider, useToast } from "@/registry/free/atoms/toast";
import { Combobox } from "@/registry/free/molecules/combobox";
import { CommandPalette, type CommandItem } from "@/registry/free/molecules/command-palette";
import { DatePicker } from "@/registry/free/molecules/date-picker";
import { UsageMeter } from "@/registry/free/molecules/usage-meter";
import { DataTable, type DataTableColumn } from "@/registry/free/organisms/data-table";
import { PlanPicker, type PlanOption } from "@/registry/free/organisms/plan-picker";

const card = "w-full max-w-80 rounded-xl border border-border bg-card p-5 text-sm text-card-foreground shadow-md";

interface Customer {
  name: string;
  owner: string;
  plan: string;
  status: "Active" | "Trial" | "Past due";
  revenue: number;
}

const customers: Customer[] = [
  { name: "Café Altura", owner: "Inés Marte", plan: "Team", status: "Active", revenue: 480 },
  { name: "Brisa Hotels", owner: "Tomás Rey", plan: "Business", status: "Active", revenue: 1920 },
  { name: "Lumen Labs", owner: "Aiko Sato", plan: "Team", status: "Trial", revenue: 0 },
  { name: "Orilla Studio", owner: "Inés Marte", plan: "Starter", status: "Past due", revenue: 58 },
  { name: "Puerto Norte", owner: "Noah Lind", plan: "Business", status: "Active", revenue: 1340 },
];

const statusTone: Record<Customer["status"], BadgeProps["variant"]> = { Active: "success", Trial: "accent", "Past due": "warning" };

const customerColumns: DataTableColumn<Customer>[] = [
  { id: "name", header: "Customer", cell: (row) => <span className="font-medium">{row.name}</span>, sortBy: (row) => row.name },
  {
    id: "owner",
    header: "Owner",
    cell: (row) => (
      <span className="inline-flex items-center gap-2.5">
        <Avatar aria-hidden="true" name={row.owner} size="sm" />
        {row.owner}
      </span>
    ),
    sortBy: (row) => row.owner,
  },
  { id: "plan", header: "Plan", cell: (row) => row.plan, sortBy: (row) => row.plan },
  { id: "status", header: "Status", cell: (row) => <Badge variant={statusTone[row.status]}>{row.status}</Badge>, sortBy: (row) => row.status },
  { id: "revenue", header: "Monthly revenue", cell: (row) => `$${row.revenue.toLocaleString("en-US")}`, sortBy: (row) => row.revenue, align: "end" },
];

function CustomersDemo() {
  const [rows, setRows] = useState(customers);
  return (
    <DataTable
      label="Customers"
      columns={customerColumns}
      rows={rows}
      getRowId={(row) => row.name}
      getRowLabel={(row) => `Select ${row.name}`}
      empty={<Button variant="outline" size="sm" onClick={() => setRows(customers)}>Bring the customers back</Button>}
      bulkActions={(selected, clear) => (
        <>
          <Button variant="ghost" size="sm" onClick={clear}>Clear</Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              setRows((current) => current.filter((row) => !selected.includes(row.name)));
              clear();
            }}
          >
            Archive
          </Button>
        </>
      )}
      className="max-w-4xl shadow-md"
    />
  );
}

const plans: PlanOption[] = [
  { id: "starter", name: "Starter", description: "For one person getting started.", monthly: 12, yearly: 10, features: ["1 seat", "3 projects", "Email support"] },
  { id: "team", name: "Team", description: "For teams that ship together.", monthly: 48, yearly: 40, features: ["10 seats", "Unlimited projects", "Roles and permissions"], recommended: true },
  { id: "business", name: "Business", description: "For companies with more to manage.", monthly: 120, yearly: 99, features: ["50 seats", "Audit log", "Single sign-on"] },
];

function PlansDemo() {
  const [current, setCurrent] = useState("starter");
  return <PlanPicker plans={plans} currentPlan={current} onSelect={setCurrent} className="max-w-4xl" />;
}

function UsageDemo() {
  return (
    <div className={cn(card, "grid max-w-88 gap-6")}>
      <UsageMeter label="Seats" used={6} limit={10} />
      <UsageMeter label="Files" used={86} limit={100} format={(value) => `${value} GB`} />
      <UsageMeter label="Exports" used={50} limit={50} note="Resets on January 1" />
    </div>
  );
}

const commands: CommandItem[] = [
  { id: "project", label: "New project", group: "Create", icon: <FolderPlusIcon />, hint: "P" },
  { id: "invite", label: "Invite a teammate", group: "Create", icon: <UserPlusIcon />, hint: "I", keywords: "member user add" },
  { id: "team", label: "Team", group: "Go to", icon: <UsersIcon />, keywords: "members people" },
  { id: "billing", label: "Billing", group: "Go to", icon: <CreditCardIcon />, keywords: "plan invoice payment" },
  { id: "settings", label: "Settings", group: "Go to", icon: <SettingsIcon /> },
];

function CommandDemo() {
  const [last, setLast] = useState<string | null>(null);
  return (
    <div className="grid w-full max-w-72 justify-items-center gap-3 text-sm">
      <CommandPalette
        items={commands}
        onSelect={(item) => setLast(item.label)}
        trigger={
          <Button variant="outline" className="w-full justify-start font-normal text-muted-foreground">
            Search or run a command
          </Button>
        }
      />
      <p role="status" className="h-5 text-muted-foreground">{last ? `You picked ${last}` : "Try “invoice”"}</p>
    </div>
  );
}

function DialogDemo() {
  const [name, setName] = useState("");
  return (
    <div className={card}>
      <p className="font-medium">Delete workspace</p>
      <p className="mt-1 mb-5 text-pretty text-muted-foreground">Removes Northwind and its 12 projects for everyone.</p>
      <Dialog
        title="Delete Northwind?"
        description="Its 12 projects and all their files are removed for everyone. You cannot undo this."
        onOpenChange={() => setName("")}
        trigger={<Button variant="outline" className="text-destructive">Delete workspace</Button>}
        footer={
          <>
            <DialogClose asChild><Button variant="ghost">Keep it</Button></DialogClose>
            <DialogClose asChild><Button variant="destructive" disabled={name !== "Northwind"}>Delete workspace</Button></DialogClose>
          </>
        }
      >
        <label className="grid gap-2">
          <span>Type <strong className="font-medium">Northwind</strong> to confirm</span>
          <Input value={name} autoComplete="off" onChange={(event) => setName(event.target.value)} />
        </label>
      </Dialog>
    </div>
  );
}

const roles = [
  { value: "admin", label: "Admin", description: "Manages people and billing" },
  { value: "editor", label: "Editor", description: "Creates and changes projects" },
  { value: "viewer", label: "Viewer", description: "Reads and comments" },
];

function DrawerDemo() {
  return (
    <div className={`${card} flex items-center gap-3`}>
      <Avatar name="Tomás Rey" tone="core" />
      <div className="mr-auto">
        <p className="font-medium">Tomás Rey</p>
        <p className="text-muted-foreground">Editor</p>
      </div>
      <Drawer
        title="Tomás Rey"
        description="Joined in March 2026"
        trigger={<Button variant="outline" size="sm">Edit</Button>}
        footer={
          <>
            <DrawerClose asChild><Button variant="ghost">Cancel</Button></DrawerClose>
            <DrawerClose asChild><Button>Save changes</Button></DrawerClose>
          </>
        }
      >
        <div className="grid gap-6">
          <FormField label="Name"><Input defaultValue="Tomás Rey" /></FormField>
          <FormField label="Role" hint="Changes what they can do right away.">
            <Select options={roles} defaultValue="editor" />
          </FormField>
          <FormField label="Notes" note="Optional"><Textarea /></FormField>
        </div>
      </Drawer>
    </div>
  );
}

function ProjectMenuDemo() {
  return (
    <div className={`${card} flex items-center justify-between gap-4`}>
      <div>
        <p className="font-medium">Website relaunch</p>
        <p className="mt-0.5 text-muted-foreground">Edited 2 hours ago</p>
      </div>
      <DropdownMenu
        align="end"
        trigger={<Button variant="outline" size="icon" aria-label="Project actions"><MoreHorizontalIcon aria-hidden="true" className="size-4" /></Button>}
      >
        <DropdownMenuLabel>Website relaunch</DropdownMenuLabel>
        <DropdownMenuItem icon={<PencilIcon />} shortcut="R">Rename</DropdownMenuItem>
        <DropdownMenuItem icon={<CopyIcon />} shortcut="D">Duplicate</DropdownMenuItem>
        <DropdownMenuItem icon={<LogOutIcon />} disabled>Leave project</DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem icon={<TrashIcon />} destructive>Delete</DropdownMenuItem>
      </DropdownMenu>
    </div>
  );
}

function PopoverDemo() {
  return (
    <Popover aria-label="Filter customers" trigger={<Button variant="outline">Filter customers</Button>}>
      <p className="mb-4 font-medium">Status</p>
      <div className="grid gap-3">
        {["Active", "Trial", "Past due"].map((status, index) => (
          <label key={status} className="flex items-center gap-3">
            <Checkbox defaultChecked={index < 2} />
            {status}
          </label>
        ))}
      </div>
    </Popover>
  );
}

function ToastButtons() {
  const toast = useToast();
  return (
    <div className="flex flex-wrap justify-center gap-3">
      <Button
        variant="outline"
        onClick={() => toast({ title: "Project archived", description: "It left your sidebar.", action: { label: "Undo", onClick: () => toast({ title: "Project restored", tone: "success" }) } })}
      >
        Archive project
      </Button>
      <Button variant="outline" onClick={() => toast({ title: "Invoice sent", description: "Café Altura gets it by email.", tone: "success" })}>
        Send invoice
      </Button>
    </div>
  );
}

function DropzoneDemo() {
  const [files, setFiles] = useState<string[]>([]);
  return (
    <div className="w-full max-w-80 text-sm">
      <FileDropzone hint="CSV, up to 5 MB" extensions={[".csv"]} maxSize={5_000_000} onFiles={(next) => setFiles(next.map((file) => file.name))} />
      <p role="status" className="mt-3 text-center text-muted-foreground">
        {files.length > 0 ? `Ready to import ${files.join(", ")}` : "Files stay on your device in this demo"}
      </p>
    </div>
  );
}

function FieldDemo() {
  const [address, setAddress] = useState("north wind");
  const valid = /^[a-z0-9-]+$/.test(address);
  return (
    <div className="grid w-full max-w-72 gap-6">
      <FormField label="Workspace address" hint="Your team signs in here." error={valid ? undefined : "Use lowercase letters, numbers and hyphens."} required>
        <Input value={address} onChange={(event) => setAddress(event.target.value)} />
      </FormField>
      <FormField label="Company" note="Optional"><Input placeholder="Northwind Inc." /></FormField>
    </div>
  );
}

const setupSteps = [
  { title: "Create your workspace", description: "Northwind" },
  { title: "Invite your team", description: "Add at least one person" },
  { title: "Connect your data", description: "Import a file or link an app" },
];

function SetupDemo() {
  const [step, setStep] = useState(1);
  return (
    <div className={card}>
      <Stepper steps={setupSteps} current={step} />
      <div className="mt-6 flex justify-between">
        <Button variant="ghost" size="sm" disabled={step === 0} onClick={() => setStep(step - 1)}>Back</Button>
        <Button size="sm" disabled={step === setupSteps.length} onClick={() => setStep(step + 1)}>
          {step >= setupSteps.length - 1 ? "Finish" : "Continue"}
        </Button>
      </div>
    </div>
  );
}

function PagesDemo() {
  const [page, setPage] = useState(5);
  return <Pagination page={page} pageCount={12} onPageChange={setPage} className="max-sm:gap-0" />;
}

function ImportDemo() {
  const [done, setDone] = useState(48);
  return (
    <div className={card}>
      <div className="mb-3 flex justify-between gap-4">
        <span id="import-demo" className="font-medium">Importing contacts</span>
        <span className="text-muted-foreground tabular-nums">{done}%</span>
      </div>
      <Progress aria-labelledby="import-demo" value={done} />
      <Button variant="outline" size="sm" className="mt-5" onClick={() => setDone((value) => (value >= 100 ? 0 : Math.min(100, value + 26)))}>
        {done >= 100 ? "Start again" : "Move it along"}
      </Button>
    </div>
  );
}

const members = ["Aiko Sato", "Inés Marte", "Noah Lind", "Priya Nair", "Tomás Rey", "Zoë Brandt"].map((name) => ({
  value: name,
  label: name,
  icon: <Avatar aria-hidden="true" name={name} size="sm" />,
}));

export const productDemos: Record<string, ComponentType> = {
  alert: () => (
    <div className="grid w-full max-w-96 gap-3">
      <Alert variant="warning" title="Your card was declined" action={<Button size="sm" variant="outline">Update card</Button>}>
        Update it before January 12 to keep the Team plan.
      </Alert>
      <Alert variant="success" title="Domain connected" />
    </div>
  ),
  breadcrumb: () => (
    <Breadcrumb
      items={[
        { label: "Northwind", href: "#northwind" },
        { label: "Customers", href: "#customers" },
        { label: "Café Altura", href: "#cafe-altura" },
      ]}
      className="w-auto"
    />
  ),
  combobox: () => (
    <div className="grid w-full max-w-72 gap-2 text-sm">
      <label htmlFor="demo-assignee" className="font-medium">Assignee</label>
      <Combobox id="demo-assignee" options={members} defaultValue="Inés Marte" searchLabel="Search people" className="h-11" />
    </div>
  ),
  "command-palette": CommandDemo,
  "data-table": CustomersDemo,
  "date-picker": () => (
    <div className="grid w-full max-w-72 gap-2 text-sm">
      <label htmlFor="demo-due" className="font-medium">Due date</label>
      <DatePicker id="demo-due" defaultValue="2027-01-14" />
    </div>
  ),
  dialog: DialogDemo,
  drawer: DrawerDemo,
  "dropdown-menu": ProjectMenuDemo,
  "empty-state": () => (
    <EmptyState icon={<InboxIcon />} title="No invoices yet" description="Send your first one and follow its payment here." action={<Button>Create invoice</Button>} />
  ),
  "file-dropzone": DropzoneDemo,
  "form-field": FieldDemo,
  pagination: PagesDemo,
  "plan-picker": PlansDemo,
  popover: PopoverDemo,
  progress: ImportDemo,
  "radio-group": () => (
    <RadioGroup
      aria-label="Who can join"
      defaultValue="invite"
      className="w-full max-w-72"
      options={[
        { value: "invite", label: "Only people you invite", description: "You approve each person" },
        { value: "domain", label: "Anyone at your company", description: "With a verified email" },
        { value: "link", label: "Anyone with the link", description: "Not available on Starter", disabled: true },
      ]}
    />
  ),
  select: () => (
    <div className="grid w-full max-w-72 gap-2 text-sm">
      <label htmlFor="demo-role" className="font-medium">Role</label>
      <Select id="demo-role" options={roles} defaultValue="editor" />
    </div>
  ),
  stepper: SetupDemo,
  tabs: () => (
    <Tabs
      label="Account settings"
      className="max-w-80"
      items={[
        { value: "profile", label: "Profile", content: <p className="text-pretty text-muted-foreground">Your name, photo and time zone, shown to your team.</p> },
        { value: "security", label: "Security", content: <p className="text-pretty text-muted-foreground">Password, two-step sign in and the devices you use.</p> },
        { value: "alerts", label: "Notifications", content: <p className="text-pretty text-muted-foreground">Choose what reaches your inbox and how often.</p> },
      ]}
    />
  ),
  textarea: () => (
    <div className="grid w-full max-w-72 gap-2 text-sm">
      <label htmlFor="demo-note" className="font-medium">Message to the customer</label>
      <Textarea id="demo-note" defaultValue="Thanks for your order. Your invoice is attached, and payment is due in 15 days." />
    </div>
  ),
  toast: () => <ToastProvider><ToastButtons /></ToastProvider>,
  "usage-meter": UsageDemo,
};
