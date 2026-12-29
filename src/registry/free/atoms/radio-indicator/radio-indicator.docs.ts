import type { ComponentDocs } from "@/core/domain/component-docs";

export const radioIndicatorDocs: ComponentDocs = {
  whenToUse: [
    "Building your own selectable card or row, with the same dot as the rest.",
    "Inside a control that already has the radio role.",
  ],
  whenNotToUse: [
    { text: "A normal list of options.", instead: "radio-group" },
    { text: "Cards with a title and a price.", instead: "radio-cards" },
  ],
  usage: `"use client";

import { RadioIndicator } from "@/components/nuklo/radio-indicator";

export function ThemeOption({ checked, choose }: { checked: boolean; choose: () => void }) {
  return (
    <button type="button" role="radio" aria-checked={checked} onClick={choose} className="flex items-center gap-3">
      <RadioIndicator checked={checked} />
      Dark
    </button>
  );
}`,
  keyboard: [],
  accessibility: [
    "It is only a drawing, hidden from screen readers.",
    "The control around it must have the radio role, its state and the arrow keys.",
  ],
  motion: ["The dot grows and shrinks with a short spring."],
  responsive: ["The size is fixed and it never shrinks beside long text."],
  performance: ["The dot moves with a transform only."],
  forAgents: [
    "Never use it alone as a control. It takes no clicks and no focus.",
    "Pass the state of the parent in `checked`.",
  ],
  related: ["radio-cards", "radio-group"],
  props: {
    checked: "Shows the dot.",
  },
};
