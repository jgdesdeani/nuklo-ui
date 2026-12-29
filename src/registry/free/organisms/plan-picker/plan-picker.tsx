"use client";

import { useState, type ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils";
import { Badge } from "@/registry/free/atoms/badge";
import { Button } from "@/registry/free/atoms/button";
import { SegmentedControl } from "@/registry/free/atoms/segmented-control";

export type BillingCycle = "monthly" | "yearly";

export interface PlanOption {
  id: string;
  name: string;
  description: string;
  /** Price per month when paid monthly. */
  monthly: number;
  /** Price per month when paid yearly. */
  yearly: number;
  features: readonly string[];
  /** Marks the plan most people should take. */
  recommended?: boolean;
}

export interface PlanPickerLabels {
  cycle: string;
  monthly: string;
  yearly: string;
  perMonth: string;
  current: string;
  recommended: string;
  choose: (plan: string) => string;
}

const defaultLabels: PlanPickerLabels = {
  cycle: "Billing",
  monthly: "Monthly",
  yearly: "Yearly",
  perMonth: "per month",
  current: "Current plan",
  recommended: "Recommended",
  choose: (plan) => `Choose ${plan}`,
};

export interface PlanPickerProps extends Omit<ComponentPropsWithoutRef<"div">, "onSelect" | "children"> {
  plans: readonly PlanOption[];
  currentPlan?: string;
  /** Plan being saved. Its button shows the loading state. */
  pendingPlan?: string;
  onSelect: (planId: string, cycle: BillingCycle) => void;
  defaultCycle?: BillingCycle;
  /** Currency code, such as `USD` or `DOP`. */
  currency?: string;
  locale?: string;
  labels?: Partial<PlanPickerLabels>;
}

export function PlanPicker({
  plans,
  currentPlan,
  pendingPlan,
  onSelect,
  defaultCycle = "monthly",
  currency = "USD",
  locale = "en-US",
  labels,
  className,
  ...props
}: PlanPickerProps) {
  const [cycle, setCycle] = useState<BillingCycle>(defaultCycle);
  const text = { ...defaultLabels, ...labels };
  const price = new Intl.NumberFormat(locale, { style: "currency", currency, minimumFractionDigits: 0, maximumFractionDigits: 2 });

  return (
    <div {...props} className={cn("@container w-full", className)}>
      <SegmentedControl
        aria-label={text.cycle}
        value={cycle}
        onValueChange={(next) => setCycle(next === "yearly" ? "yearly" : "monthly")}
        options={[
          { value: "monthly", label: text.monthly },
          { value: "yearly", label: text.yearly },
        ]}
      />
      <ul className="mt-5 grid gap-3 @2xl:grid-flow-col @2xl:auto-cols-fr">
        {plans.map((plan) => {
          const current = plan.id === currentPlan;
          return (
            <li
              key={plan.id}
              className={cn(
                "flex flex-col rounded-xl border bg-card p-6 text-sm text-card-foreground",
                plan.recommended ? "border-core shadow-md" : "border-border shadow-xs",
              )}
            >
              <div className="flex min-h-6 items-center justify-between gap-2">
                <h3 className="text-base font-medium">{plan.name}</h3>
                {plan.recommended && <Badge variant="accent">{text.recommended}</Badge>}
              </div>
              <p className="mt-1 text-pretty text-muted-foreground @2xl:min-h-12">{plan.description}</p>
              <p aria-live="polite" className="mt-6 flex items-baseline gap-2">
                <span className="text-3xl tracking-tight tabular-nums">{price.format(plan[cycle])}</span>
                <span className="text-muted-foreground">{text.perMonth}</span>
              </p>
              <ul className="my-6 grid gap-2.5">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex gap-2.5">
                    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-accent-foreground">
                      <path d="m3.5 8.5 3 3 6-7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>
              <Button
                variant={plan.recommended ? "primary" : "outline"}
                disabled={current}
                loading={plan.id === pendingPlan}
                onClick={() => onSelect(plan.id, cycle)}
                className="mt-auto w-full"
              >
                {current ? text.current : text.choose(plan.name)}
              </Button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
