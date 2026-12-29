import type { ComponentDocs } from "@/core/domain/component-docs";

export const checkboxDocs: ComponentDocs = {
  whenToUse: [
    "Accepting something, or choosing several items from a list.",
    "A form that is saved with a button.",
  ],
  whenNotToUse: [
    { text: "A setting that applies at once.", instead: "switch" },
    { text: "Only one choice is allowed.", instead: "radio-group" },
  ],
  usage: `import { Checkbox } from "@/components/nuklo/checkbox";

export function AcceptTerms() {
  return (
    <label className="flex items-center gap-3">
      <Checkbox name="terms" required />
      I accept the terms
    </label>
  );
}`,
  keyboard: [
    { keys: ["Tab"], action: "Moves to the box." },
    { keys: ["Space"], action: "Checks or clears it." },
  ],
  accessibility: [
    "It is a native checkbox, so every screen reader knows it.",
    "Wrap it in a `label` or point one to its `id`. The text becomes part of the target.",
  ],
  motion: ["The mark appears with a short transition."],
  responsive: ["The box is 20 px. Its label makes the target larger on touch screens."],
  performance: ["It renders on the server and works in forms without JavaScript."],
  forAgents: [
    "It is a native input: use `checked` with `onChange`, or `defaultChecked`. There is no `onCheckedChange`.",
    "For the mixed state, set `indeterminate` on the element through `ref`.",
  ],
  related: ["switch", "radio-group", "data-table"],
  inherited: {
    CheckboxProps: [
      { name: "checked", type: "boolean", description: "State, when you control it." },
      { name: "defaultChecked", type: "boolean", description: "State at first." },
      { name: "onChange", type: "(event: ChangeEvent<HTMLInputElement>) => void", description: "Runs when it changes. Read `event.target.checked`." },
    ],
  },
};
