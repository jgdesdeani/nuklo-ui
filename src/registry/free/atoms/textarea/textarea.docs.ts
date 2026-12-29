import type { ComponentDocs } from "@/core/domain/component-docs";

export const textareaDocs: ComponentDocs = {
  whenToUse: ["Messages, notes and descriptions of more than one line."],
  whenNotToUse: [
    { text: "One line of text.", instead: "input" },
    { text: "Text with bold, links or lists. That needs an editor." },
  ],
  usage: `import { Textarea } from "@/components/nuklo/textarea";

export function CustomerMessage() {
  return (
    <div className="grid gap-2">
      <label htmlFor="message">Message to the customer</label>
      <Textarea id="message" name="message" maxLength={500} />
    </div>
  );
}`,
  keyboard: [
    { keys: ["Tab"], action: "Moves to the field, and out of it. It does not write a tab." },
    { keys: ["Enter"], action: "Starts a new line." },
  ],
  accessibility: [
    "Every field needs a label.",
    "Set `aria-invalid` to show the error state, and connect the message with `aria-describedby`.",
  ],
  motion: ["Borders change color on focus and error. Nothing moves."],
  responsive: [
    "It grows with the text up to 20rem and then scrolls. The text is 16 px on phones, so iOS does not zoom in.",
  ],
  performance: [
    "The browser makes it grow with CSS, without JavaScript. Browsers without `field-sizing` keep the first height and the handle to resize it.",
  ],
  forAgents: [
    "It takes every prop of a native `textarea`.",
    "If there is a limit, show how many characters are left.",
  ],
  related: ["input", "form-field"],
};
