import type { ComponentDocs } from "@/core/domain/component-docs";

export const accordionDocs: ComponentDocs = {
  whenToUse: [
    "Frequent questions, or details that most people skip.",
    "Long settings in a narrow column.",
  ],
  whenNotToUse: [
    { text: "Views of the same thing that people switch between.", instead: "tabs" },
    { text: "Content everyone needs. Show it without a click." },
  ],
  usage: `"use client";

import { Accordion } from "@/components/nuklo/accordion";

export function BillingQuestions() {
  return (
    <Accordion
      defaultOpen="change"
      items={[
        { id: "change", title: "Can I change my plan?", content: "Yes. The new price starts with your next invoice." },
        { id: "cancel", title: "Can I cancel?", content: "Yes, at any time." },
      ]}
    />
  );
}`,
  keyboard: [
    { keys: ["Tab"], action: "Moves between the titles." },
    { keys: ["Enter", "Space"], action: "Opens or closes the item." },
  ],
  accessibility: [
    "Each title is a button inside a heading and says if it is open.",
    "The closed text is not in the page, so the browser's own search does not find it.",
  ],
  motion: ["The text opens in 0.32 seconds and the plus turns into a cross."],
  responsive: ["It fills its container, and long titles wrap."],
  performance: [
    "Closed content is not rendered.",
    "Opening animates the height, so keep heavy content such as charts out of it.",
  ],
  forAgents: [
    "One item is open at a time. There is no option for several.",
    "Titles are `h3`. Put the accordion under an `h2`.",
    "Give each item a stable `id`.",
  ],
  related: ["tabs", "stepper"],
  props: {
    items: "Titles and their content.",
    title: "Text of the button.",
    content: "What opens below.",
  },
};
