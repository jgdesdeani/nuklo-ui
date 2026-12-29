import type { ComponentDocs } from "@/core/domain/component-docs";

export const planPickerDocs: ComponentDocs = {
  whenToUse: [
    "The billing page of a product, where people compare plans and change theirs.",
    "A pricing page with two to four plans and a yearly discount.",
  ],
  whenNotToUse: [
    { text: "The choice has no price or features, such as a shipping speed.", instead: "radio-cards" },
    { text: "People need to compare dozens of features. Use a table below the plans." },
  ],
  usage: `"use client";

import { useState } from "react";
import { PlanPicker, type PlanOption } from "@/components/nuklo/plan-picker";

const plans: PlanOption[] = [
  { id: "starter", name: "Starter", description: "For one person.", monthly: 12, yearly: 10, features: ["1 seat"] },
  { id: "team", name: "Team", description: "For growing teams.", monthly: 48, yearly: 40, features: ["10 seats"], recommended: true },
];

export function BillingPlans({ changePlan }: { changePlan: (plan: string, cycle: string) => Promise<void> }) {
  const [pending, setPending] = useState<string>();

  return (
    <PlanPicker
      plans={plans}
      currentPlan="starter"
      pendingPlan={pending}
      onSelect={async (plan, cycle) => {
        setPending(plan);
        await changePlan(plan, cycle).finally(() => setPending(undefined));
      }}
    />
  );
}`,
  keyboard: [
    { keys: ["Tab"], action: "Moves from the billing switch to the button of each plan." },
    { keys: ["←", "→"], action: "Changes between monthly and yearly." },
    { keys: ["Enter", "Space"], action: "Chooses the plan." },
  ],
  accessibility: [
    "Plans are a list, and each name is a heading.",
    "Prices are announced when the billing period changes.",
    "The recommended plan says so in text, not only with its border.",
  ],
  motion: [
    "The marker of the billing switch slides.",
    "The chosen button changes to a spinner and keeps its width.",
  ],
  responsive: [
    "Plans stack in one column and sit side by side when the container is 42rem wide. It follows the container, not the screen.",
  ],
  performance: ["Prices are formatted with the browser's `Intl`, so there is no currency library."],
  forAgents: [
    "`yearly` is the price per month when paid yearly, not the total for the year.",
    "Mark one plan as `recommended` at most.",
    "Take the amount to charge from your server. Never trust the price in the page.",
    "Translate every text through `labels`.",
  ],
  related: ["usage-meter", "radio-cards", "segmented-control"],
  props: {
    plans: "Plans in the order you want to show them.",
    currentPlan: "Id of the plan the person has. Its button is disabled.",
    onSelect: "Runs with the plan id and the billing period.",
    defaultCycle: "Billing period shown first.",
    labels: "Replaces any of the built-in texts.",
    name: "Name of the plan.",
    description: "Who the plan is for, in one line.",
    features: "What is included. Keep each one short.",
    cycle: "Accessible name of the billing switch.",
    "PlanPickerLabels.monthly": "Text of the monthly option.",
    "PlanPickerLabels.yearly": "Text of the yearly option.",
    perMonth: "Text beside the price.",
    current: "Button text of the current plan.",
    "PlanPickerLabels.recommended": "Badge text.",
    choose: "Builds the button text from the plan name.",
  },
};
