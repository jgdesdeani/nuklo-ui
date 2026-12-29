import type { ComponentDocs } from "@/core/domain/component-docs";

export const switchDocs: ComponentDocs = {
  whenToUse: ["A setting that applies at once: notifications, a feature, a public link."],
  whenNotToUse: [
    { text: "A form that is saved with a button.", instead: "checkbox" },
    { text: "Two options that are not on and off.", instead: "segmented-control" },
  ],
  usage: `"use client";

import { Switch } from "@/components/nuklo/switch";

export function WeeklySummary({ save }: { save: (on: boolean) => void }) {
  return (
    <label className="flex items-center justify-between gap-6">
      Weekly summary
      <Switch defaultChecked onChange={(event) => save(event.target.checked)} />
    </label>
  );
}`,
  keyboard: [
    { keys: ["Tab"], action: "Moves to the switch." },
    { keys: ["Space"], action: "Turns it on or off." },
  ],
  accessibility: [
    "It is a native checkbox with the switch role, read as on or off.",
    "The label must say what is on when it is on. Do not change its text with the state.",
  ],
  motion: ["The handle slides in 0.2 seconds."],
  responsive: ["The size is fixed at 40 by 24 px. Its label makes the target larger."],
  performance: ["It renders on the server and works in forms without JavaScript."],
  forAgents: [
    "Use `checked` with `onChange`, or `defaultChecked`. There is no `onCheckedChange`.",
    "If saving fails, put it back and say so.",
  ],
  related: ["checkbox", "segmented-control", "toast"],
  inherited: {
    SwitchProps: [
      { name: "checked", type: "boolean", description: "State, when you control it." },
      { name: "defaultChecked", type: "boolean", description: "State at first." },
      { name: "onChange", type: "(event: ChangeEvent<HTMLInputElement>) => void", description: "Runs when it changes. Read `event.target.checked`." },
    ],
  },
};
