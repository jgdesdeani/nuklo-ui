import type { ComponentDocs } from "@/core/domain/component-docs";

export const commandPaletteDocs: ComponentDocs = {
  whenToUse: [
    "Products with many pages and actions, where experts prefer the keyboard.",
    "A site-wide search that opens with Ctrl K.",
  ],
  whenNotToUse: [
    { text: "Choosing a value for a form.", instead: "combobox" },
    { text: "Four or five actions on one item.", instead: "dropdown-menu" },
  ],
  usage: `"use client";

import { CommandPalette, type CommandItem } from "@/components/nuklo/command-palette";

const items: CommandItem[] = [
  { id: "/projects/new", label: "New project", group: "Create" },
  { id: "/billing", label: "Billing", group: "Go to", keywords: "plan invoice payment" },
];

export function AppCommands({ goTo }: { goTo: (path: string) => void }) {
  return <CommandPalette shortcut items={items} onSelect={(item) => goTo(item.id)} />;
}`,
  keyboard: [
    { keys: ["Ctrl", "K"], action: "Opens and closes the palette when `shortcut` is on. On a Mac, ⌘ K." },
    { keys: ["↑", "↓"], action: "Moves through the results and wraps around at the ends." },
    { keys: ["Enter"], action: "Runs the highlighted result." },
    { keys: ["Esc"], action: "Closes it and returns the focus." },
  ],
  accessibility: [
    "The field is a combobox and the results a listbox, so the highlighted result is read while you type.",
    "A search with no results is announced.",
  ],
  motion: [
    "The window fades and grows in 0.16 seconds. Results change at once, because people are typing.",
  ],
  responsive: [
    "The list scrolls inside the window, so it also works with an on-screen keyboard. Give touch users a visible `trigger`.",
  ],
  performance: [
    "It filters on every key in the browser. That is fine for hundreds of items. For more, search on the server and pass the results.",
  ],
  forAgents: [
    "Render it once, in the layout, with `shortcut`. Two of them would both answer Ctrl K.",
    "Put synonyms in `keywords`, not in `label`.",
    "Navigate inside `onSelect`. The palette closes by itself.",
  ],
  related: ["search-bar", "combobox", "dialog"],
  props: {
    items: "Everything that can be found.",
    onSelect: "Runs with the chosen item, after the palette closes.",
    trigger: "One focusable element that opens the palette.",
    hint: "Text at the end, such as a shortcut.",
    className: "Classes for the window.",
    "CommandItem.label": "Text shown and searched.",
  },
};
