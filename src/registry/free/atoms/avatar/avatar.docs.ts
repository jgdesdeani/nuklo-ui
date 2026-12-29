import type { ComponentDocs } from "@/core/domain/component-docs";

export const avatarDocs: ComponentDocs = {
  whenToUse: [
    "People in lists, comments, tables and menus.",
    "An owner or assignee, next to the name.",
  ],
  whenNotToUse: [
    { text: "A status or a category.", instead: "badge" },
    { text: "A company logo that must be seen whole. The circle crops it." },
  ],
  usage: `import { Avatar } from "@/components/nuklo/avatar";

export function Owner() {
  return (
    <div className="flex items-center gap-3">
      <Avatar name="Inés Marte" tone="core" />
      <span>Inés Marte</span>
    </div>
  );
}`,
  keyboard: [],
  accessibility: [
    "It is read as an image with the person's full name.",
    "When the name is written beside it, pass `aria-hidden` so it is not read twice.",
  ],
  motion: ["Nothing moves."],
  responsive: ["The size is fixed: 28, 36 or 48 px with the default root font size."],
  performance: [
    "It renders on the server and sends no JavaScript.",
    "The initials stay under the image, so a slow or missing photo leaves no hole.",
  ],
  forAgents: [
    "Pass the full name in `name`. The initials come from the first and last words.",
    "Pass an image element with `alt=\"\"` in `image`, such as `next/image`. There is no `src` prop.",
  ],
  related: ["badge", "data-table", "combobox"],
  props: {
    name: "Full name. Gives the initials and the accessible name.",
  },
};
