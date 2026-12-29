import type { ComponentDocs } from "@/core/domain/component-docs";

export const inputDocs: ComponentDocs = {
  whenToUse: [
    "Short text: a name, an email, a number.",
    "With `type`, for passwords, addresses and searches.",
  ],
  whenNotToUse: [
    { text: "Text of more than one line.", instead: "textarea" },
    { text: "A code of a few digits.", instead: "otp-input" },
    { text: "A fixed list of values.", instead: "select" },
  ],
  usage: `import { Input } from "@/components/nuklo/input";

export function EmailField() {
  return (
    <div className="grid gap-2">
      <label htmlFor="email">Email</label>
      <Input id="email" name="email" type="email" autoComplete="email" />
    </div>
  );
}`,
  keyboard: [
    { keys: ["Tab"], action: "Moves to the field." },
  ],
  accessibility: [
    "Every field needs a label. The placeholder does not replace it.",
    "Set `aria-invalid` to show the error state, and connect the message with `aria-describedby`.",
  ],
  motion: ["Borders change color on focus and error. Nothing moves."],
  responsive: ["It fills its container. The text is 16 px on phones, so iOS does not zoom in."],
  performance: ["It renders on the server and sends no JavaScript."],
  forAgents: [
    "It takes every prop of a native `input`.",
    "Use the right `type` and `autoComplete`, so phones show the right keyboard and browsers can fill it in.",
    "For the label and the error, wrap it in a form field.",
  ],
  related: ["form-field", "textarea", "search-bar"],
};
