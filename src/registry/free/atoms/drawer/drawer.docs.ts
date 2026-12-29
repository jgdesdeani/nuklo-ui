import type { ComponentDocs } from "@/core/domain/component-docs";

export const drawerDocs: ComponentDocs = {
  whenToUse: [
    "Details or a longer form without leaving the list behind it.",
    "Filters on a small screen.",
  ],
  whenNotToUse: [
    { text: "A short question.", instead: "dialog" },
    { text: "Content that deserves its own address. Make a page." },
  ],
  usage: `"use client";

import { Drawer, DrawerClose } from "@/components/nuklo/drawer";

export function EditMember({ children }: { children: React.ReactNode }) {
  return (
    <Drawer
      trigger={<button type="button">Edit</button>}
      title="Tomás Rey"
      description="Joined in March 2026"
      footer={<DrawerClose>Cancel</DrawerClose>}
    >
      {children}
    </Drawer>
  );
}`,
  keyboard: [
    { keys: ["Tab"], action: "Moves inside the panel and does not leave it." },
    { keys: ["Esc"], action: "Closes it and returns the focus to the button that opened it." },
  ],
  accessibility: [
    "Radix keeps the focus inside and hides the rest of the page from screen readers.",
    "The panel is named by `title`.",
  ],
  motion: [
    "It slides in from its side in 0.32 seconds, and leaves the same way. With reduced motion it appears at once.",
  ],
  responsive: [
    "At most 28rem wide. On phones it fills the screen except for 8 px on each side. The header and footer stay in view while the content scrolls.",
  ],
  performance: ["It moves with a transform only, and the content is only in the page while it is open."],
  forAgents: [
    "If a form has changes, ask before closing: control `open` and check in `onOpenChange`.",
    "Put the buttons in `footer`, so they stay in view.",
    "To send a form from the footer, give the form an `id` and the button a `form` attribute.",
  ],
  related: ["dialog", "popover", "form-field"],
  props: {
    title: "Name of the panel.",
    description: "One line under the title.",
    side: "Side of the screen it comes from.",
  },
};
