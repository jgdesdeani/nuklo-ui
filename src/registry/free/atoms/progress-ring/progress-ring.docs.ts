import type { ComponentDocs } from "@/core/domain/component-docs";

export const progressRingDocs: ComponentDocs = {
  whenToUse: [
    "One share that deserves attention, with its number in the middle.",
    "A card in a dashboard: storage, a goal, a score.",
  ],
  whenNotToUse: [
    { text: "Several values one under another. Bars are easier to compare.", instead: "progress" },
    { text: "The parts of a whole. It shows one value." },
  ],
  usage: `"use client";

import { ProgressRing } from "@/components/nuklo/progress-ring";

export function StorageRing({ used }: { used: number }) {
  return (
    <ProgressRing aria-label="Storage used" value={used}>
      {used}%
    </ProgressRing>
  );
}`,
  keyboard: [],
  accessibility: ["`aria-label` is required, and the value is read as a percentage."],
  motion: ["The ring fills to the new value in 0.32 seconds."],
  responsive: ["It is 7rem wide. Change it with `className`, such as `size-20`: the drawing follows."],
  performance: ["One SVG with two circles."],
  forAgents: [
    "`value` goes from 0 to 100. Convert other units first.",
    "Put short text inside, such as “64%”.",
  ],
  related: ["progress", "usage-meter", "metric-card"],
};
