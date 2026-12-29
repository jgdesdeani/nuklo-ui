import type { ComponentDocs } from "@/core/domain/component-docs";

export const segmentedControlDocs: ComponentDocs = {
  whenToUse: [
    "Two to five short options where the change is seen at once: month or year, list or board.",
    "A filter above a chart or a list.",
  ],
  whenNotToUse: [
    { text: "More than five options, or long names.", instead: "select" },
    { text: "Each option has its own content on the page.", instead: "tabs" },
    { text: "Turning one thing on or off.", instead: "switch" },
  ],
  usage: `"use client";

import { SegmentedControl } from "@/components/nuklo/segmented-control";

export function PeriodSwitch({ onChange }: { onChange: (period: string) => void }) {
  return (
    <SegmentedControl
      aria-label="Period"
      defaultValue="week"
      onValueChange={onChange}
      options={[
        { value: "week", label: "Week" },
        { value: "month", label: "Month" },
      ]}
    />
  );
}`,
  keyboard: [
    { keys: ["Tab"], action: "Moves to the selected option." },
    { keys: ["←", "→"], action: "Selects the option beside it." },
  ],
  accessibility: [
    "It is a group of radio buttons, so screen readers say how many options there are.",
    "Name the group with `aria-label` or `aria-labelledby`.",
  ],
  motion: ["The marker slides to the new option with a short spring."],
  responsive: ["Options stay on one line. For a long row on phones, add `max-w-full overflow-x-auto`."],
  performance: ["The marker moves with a transform, without a new layout on each frame."],
  forAgents: [
    "If you leave out `defaultValue`, the first option is selected.",
    "If you pass `value`, update it in `onValueChange`.",
    "Do not use it to move between pages.",
  ],
  related: ["tabs", "radio-group", "select"],
  props: {
    options: "Options in order.",
    "SegmentedOption.value": "Value of the option.",
  },
  inherited: {
    SegmentedControlProps: [
      { name: "value", type: "string", description: "Selected option, when you control it." },
      { name: "defaultValue", type: "string", description: "Option selected at first." },
      { name: "onValueChange", type: "(value: string) => void", description: "Runs with the new option." },
      { name: "name", type: "string", description: "Sends the value with the form around it." },
    ],
  },
};
