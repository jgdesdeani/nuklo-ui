import type { ComponentDocs } from "@/core/domain/component-docs";

export const radioCardsDocs: ComponentDocs = {
  whenToUse: [
    "Two to five options that need an explanation or a price.",
    "Shipping, plans or roles in a form.",
  ],
  whenNotToUse: [
    { text: "Options with only a name.", instead: "radio-group" },
    { text: "Comparing plans with their features.", instead: "plan-picker" },
    { text: "More than one answer.", instead: "checkbox" },
  ],
  usage: `"use client";

import { RadioCard, RadioCards } from "@/components/nuklo/radio-cards";

export function ShippingOptions() {
  return (
    <RadioCards aria-label="Shipping" name="shipping" defaultValue="economy">
      <RadioCard value="economy" title="Economy" description="6 to 9 days" detail="$4" />
      <RadioCard value="priority" title="Priority" description="2 days" detail="$14" />
    </RadioCards>
  );
}`,
  keyboard: [
    { keys: ["Tab"], action: "Moves to the selected card." },
    { keys: ["↑", "↓"], action: "Selects the previous or next card." },
    { keys: ["Space"], action: "Selects the card in focus." },
  ],
  accessibility: [
    "Each card is a radio button named by its title. The description and the price are read after it.",
    "The whole card is the target.",
    "Name the group with `aria-label` or `aria-labelledby`.",
  ],
  motion: ["The dot grows with a short spring, and the border changes color."],
  responsive: ["Cards stack in one column. Add grid columns with `className` where there is room."],
  performance: ["Changing the choice only redraws the cards."],
  forAgents: [
    "Always put `RadioCard` inside `RadioCards`. Alone, it throws an error.",
    "`name` on the group sends the value with the form.",
    "`detail` is for one short value, such as a price.",
  ],
  related: ["radio-group", "plan-picker", "radio-indicator"],
  props: {
    title: "Name of the option.",
    description: "One line that explains it.",
    badge: "Short label, such as “Popular”.",
  },
  inherited: {
    RadioCardsProps: [
      { name: "value", type: "string", description: "Selected card, when you control it." },
      { name: "defaultValue", type: "string", description: "Card selected at first." },
      { name: "onValueChange", type: "(value: string) => void", description: "Runs with the new choice." },
      { name: "name", type: "string", description: "Sends the value with the form around it." },
    ],
    RadioCardProps: [
      { name: "value", type: "string", description: "Value of the option. It is required." },
      { name: "disabled", type: "boolean", description: "Shows the option but does not let people choose it." },
    ],
  },
};
