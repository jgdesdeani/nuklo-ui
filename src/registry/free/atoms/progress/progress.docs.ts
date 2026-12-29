import type { ComponentDocs } from "@/core/domain/component-docs";

export const progressDocs: ComponentDocs = {
  whenToUse: [
    "A task with a known amount: an import, an upload.",
    "A share of something, in a compact row.",
  ],
  whenNotToUse: [
    { text: "You do not know how long it takes.", instead: "skeleton" },
    { text: "The limit of a plan, with its numbers.", instead: "usage-meter" },
    { text: "Steps with names.", instead: "stepper" },
  ],
  usage: `import { Progress } from "@/components/nuklo/progress";

export function ImportProgress({ done, total }: { done: number; total: number }) {
  return <Progress aria-label="Importing contacts" value={done} max={total} />;
}`,
  keyboard: [],
  accessibility: [
    "Name it with `aria-label` or `aria-labelledby`.",
    "It is read as a percentage. For other units, pass `aria-valuetext`.",
  ],
  motion: ["The bar moves to the new value in half a second."],
  responsive: ["It fills its container and is 6 px high."],
  performance: ["It animates the width of one small element. Update it a few times a second at most."],
  forAgents: [
    "`value` goes from 0 to `max`, which is 100 if you leave it out.",
    "There is no state for unknown progress.",
    "Say in text when it ends: a full bar is not enough.",
  ],
  related: ["progress-ring", "usage-meter", "stepper"],
  props: {
    value: "Amount done.",
    max: "Amount that counts as finished.",
  },
};
