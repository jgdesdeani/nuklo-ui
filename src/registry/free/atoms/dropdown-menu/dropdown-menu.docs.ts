import type { ComponentDocs } from "@/core/domain/component-docs";

export const dropdownMenuDocs: ComponentDocs = {
  whenToUse: [
    "Secondary actions on one item: rename, duplicate, delete.",
    "An account menu in the header.",
  ],
  whenNotToUse: [
    { text: "Choosing a value for a form.", instead: "select" },
    { text: "Fields, text or any content that is not an action.", instead: "popover" },
  ],
  usage: `"use client";

import { DropdownMenu, DropdownMenuItem, DropdownMenuSeparator } from "@/components/nuklo/dropdown-menu";

export function ProjectMenu({ rename, remove }: { rename: () => void; remove: () => void }) {
  return (
    <DropdownMenu trigger={<button type="button">Actions</button>}>
      <DropdownMenuItem onSelect={rename}>Rename</DropdownMenuItem>
      <DropdownMenuSeparator />
      <DropdownMenuItem destructive onSelect={remove}>Delete</DropdownMenuItem>
    </DropdownMenu>
  );
}`,
  keyboard: [
    { keys: ["Enter", "Space", "↓"], action: "Opens the menu from its button." },
    { keys: ["↑", "↓"], action: "Moves through the actions." },
    { keys: ["Home", "End"], action: "Goes to the first or last action." },
    { keys: ["A", "–", "Z"], action: "Jumps to the action that starts with what you type." },
    { keys: ["Enter"], action: "Runs the action." },
    { keys: ["Esc"], action: "Closes the menu and returns the focus." },
  ],
  accessibility: [
    "Radix gives it the menu roles, the focus handling and the arrow keys.",
    "A trigger with only an icon needs an `aria-label`.",
  ],
  motion: ["It fades and grows from its button in 0.15 seconds, and closes at once."],
  responsive: [
    "It moves to the side with more room and keeps 8 px from the edge of the screen. Long menus scroll.",
  ],
  performance: ["The menu is only in the page while it is open."],
  forAgents: [
    "Use `onSelect`, not `onClick`, so the keyboard works too.",
    "`shortcut` only shows text. Bind the keys yourself.",
    "Pass one focusable element in `trigger`.",
    "Ask for confirmation in a dialog before anything that cannot be undone.",
  ],
  related: ["popover", "select", "command-palette"],
  props: {
    destructive: "Shows the action in red.",
  },
  inherited: {
    DropdownMenuItemProps: [
      { name: "onSelect", type: "(event: Event) => void", description: "Runs the action. The menu closes after it." },
      { name: "disabled", type: "boolean", description: "Shows the action but does not let people use it." },
    ],
    DropdownMenuProps: [
      { name: "align", type: "\"start\" | \"center\" | \"end\"", description: "Side of the trigger the menu lines up with. It starts as `start`." },
    ],
  },
};
