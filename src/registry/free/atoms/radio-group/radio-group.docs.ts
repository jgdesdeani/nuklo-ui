import type { ComponentDocs } from "@/core/domain/component-docs";

export const radioGroupDocs: ComponentDocs = {
  whenToUse: [
    "Two to six options that people should see together.",
    "When each option needs a line of help.",
  ],
  whenNotToUse: [
    { text: "Many options.", instead: "select" },
    { text: "Options with a price or an icon.", instead: "radio-cards" },
    { text: "Yes or no.", instead: "switch" },
  ],
  usage: `"use client";

import { RadioGroup } from "@/components/nuklo/radio-group";

export function ProjectAccess() {
  return (
    <RadioGroup
      aria-label="Who can open this project"
      name="access"
      defaultValue="invited"
      options={[
        { value: "invited", label: "Only people you invite" },
        { value: "company", label: "Anyone at your company", description: "With a verified email" },
      ]}
    />
  );
}`,
  keyboard: [
    { keys: ["Tab"], action: "Moves to the selected option." },
    { keys: ["↑", "↓"], action: "Selects the previous or next option." },
    { keys: ["Space"], action: "Selects the option in focus." },
  ],
  accessibility: [
    "Each option has its label and its help connected.",
    "Name the group with `aria-label` or `aria-labelledby`.",
  ],
  motion: ["The dot grows in 0.15 seconds."],
  responsive: ["Options stack in one column, and long help wraps."],
  performance: ["It adds one small Radix package."],
  forAgents: [
    "Select the safest option with `defaultValue`, so the form is never without an answer.",
    "`name` sends the value with the form.",
    "Values must be different inside the group.",
  ],
  related: ["radio-cards", "select", "checkbox"],
  props: {
    options: "Options in order.",
  },
  inherited: {
    RadioGroupProps: [
      { name: "value", type: "string", description: "Selected option, when you control it." },
      { name: "defaultValue", type: "string", description: "Option selected at first." },
      { name: "onValueChange", type: "(value: string) => void", description: "Runs with the new choice." },
      { name: "name", type: "string", description: "Sends the value with the form around it." },
    ],
  },
};
