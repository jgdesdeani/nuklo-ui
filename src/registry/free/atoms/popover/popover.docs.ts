import type { ComponentDocs } from "@/core/domain/component-docs";

export const popoverDocs: ComponentDocs = {
  whenToUse: [
    "Filters, a small form or details attached to a button.",
    "When people should still see the page around it.",
  ],
  whenNotToUse: [
    { text: "A list of actions.", instead: "dropdown-menu" },
    { text: "One line of help.", instead: "tooltip" },
    { text: "A decision that stops everything else.", instead: "dialog" },
  ],
  usage: `"use client";

import { Popover, PopoverClose } from "@/components/nuklo/popover";

export function StatusFilter({ children }: { children: React.ReactNode }) {
  return (
    <Popover aria-label="Filter customers" trigger={<button type="button">Filter</button>}>
      {children}
      <PopoverClose>Done</PopoverClose>
    </Popover>
  );
}`,
  keyboard: [
    { keys: ["Enter", "Space"], action: "Opens it from its button, and moves the focus inside." },
    { keys: ["Tab"], action: "Moves through what is inside." },
    { keys: ["Esc"], action: "Closes it and returns the focus." },
  ],
  accessibility: [
    "The button says whether the panel is open.",
    "Name the panel with `aria-label` or `aria-labelledby`.",
  ],
  motion: ["It fades and grows from its button in 0.15 seconds, and closes at once."],
  responsive: ["It moves to the side with more room and keeps 8 px from the edge of the screen."],
  performance: ["The content is only in the page while it is open."],
  forAgents: [
    "Pass one focusable element in `trigger`.",
    "It closes when people press outside. Do not keep unsaved text only inside it.",
    "Set the width with `className`.",
  ],
  related: ["dropdown-menu", "tooltip", "dialog"],
  inherited: {
    PopoverProps: [
      { name: "side", type: "\"top\" | \"right\" | \"bottom\" | \"left\"", description: "Side of the button where it opens. Radix uses `bottom`." },
      { name: "align", type: "\"start\" | \"center\" | \"end\"", description: "Edge of the button it lines up with. It starts as `start`." },
    ],
  },
};
