import type { ComponentDocs } from "@/core/domain/component-docs";

export const tooltipDocs: ComponentDocs = {
  whenToUse: ["The name of a button that only has an icon.", "A short hint or a keyboard shortcut."],
  whenNotToUse: [
    { text: "Anything people need to finish the task. Touch screens may never show it." },
    { text: "Links, buttons or long text.", instead: "popover" },
  ],
  usage: `"use client";

import { Tooltip } from "@/components/nuklo/tooltip";

export function ShareButton() {
  return (
    <Tooltip content="Only your team can open it">
      <button type="button">Share</button>
    </Tooltip>
  );
}`,
  keyboard: [
    { keys: ["Tab"], action: "Shows the hint when the button gets the focus." },
    { keys: ["Esc"], action: "Hides it." },
  ],
  accessibility: [
    "The hint is read after the name of the button.",
    "It does not name a button with only an icon. Add `aria-label` too.",
  ],
  motion: ["It appears after 0.3 seconds, so it does not flash while the pointer passes."],
  responsive: ["Touch screens have no hover, so keep the important text on the page."],
  performance: ["The hint is only in the page while it shows."],
  forAgents: [
    "The child must be one element that can take the focus, such as a `button`.",
    "A disabled button shows no tooltip. Say why it is disabled beside it.",
  ],
  related: ["popover", "button"],
  props: {
    content: "Text of the hint.",
    delay: "Milliseconds before it shows.",
  },
  inherited: {
    TooltipProps: [
      { name: "side", type: "\"top\" | \"right\" | \"bottom\" | \"left\"", description: "Side where it shows. Radix uses `top`." },
    ],
  },
};
