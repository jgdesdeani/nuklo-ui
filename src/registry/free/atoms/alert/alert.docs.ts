import type { ComponentDocs } from "@/core/domain/component-docs";

export const alertDocs: ComponentDocs = {
  whenToUse: [
    "Something that stays true until it is solved: a declined card, a plan that ends soon.",
    "The result of a form, above it.",
  ],
  whenNotToUse: [
    { text: "A confirmation that can disappear.", instead: "toast" },
    { text: "The error of one field.", instead: "form-field" },
    { text: "One or two words of state.", instead: "badge" },
  ],
  usage: `import { Alert } from "@/components/nuklo/alert";

export function CardDeclined() {
  return (
    <Alert variant="warning" title="Your card was declined" action={<a href="/billing">Update card</a>}>
      Update it before January 12 to keep the Team plan.
    </Alert>
  );
}`,
  keyboard: [],
  accessibility: [
    "Each variant has an icon as well as a color.",
    "It is not announced by itself. Add `role=\"alert\"` when it appears because of something the person just did.",
  ],
  motion: ["Nothing moves."],
  responsive: ["It fills its container, and the action goes below the text."],
  performance: ["It renders on the server and sends no JavaScript."],
  forAgents: [
    "Say what happened in `title` and how to fix it in the text.",
    "Do not use `role=\"alert\"` on messages that are there when the page loads.",
    "Show one at a time at the top of a page.",
  ],
  related: ["toast", "badge", "empty-state"],
  props: {
    title: "What happened, in one line.",
  },
};
