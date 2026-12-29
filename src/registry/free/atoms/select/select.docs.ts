import type { ComponentDocs } from "@/core/domain/component-docs";

export const selectDocs: ComponentDocs = {
  whenToUse: [
    "One choice from about four to fifteen known options: a role, a status, a currency.",
    "Forms with little room.",
  ],
  whenNotToUse: [
    { text: "Long lists that need a search.", instead: "combobox" },
    { text: "Two or three options. Show them all.", instead: "radio-group" },
    { text: "A list of actions.", instead: "dropdown-menu" },
  ],
  usage: `"use client";

import { Select } from "@/components/nuklo/select";

export function RoleField() {
  return (
    <div className="grid gap-2">
      <label htmlFor="role">Role</label>
      <Select
        id="role"
        name="role"
        defaultValue="editor"
        options={[
          { value: "admin", label: "Admin", description: "Manages people and billing" },
          { value: "editor", label: "Editor", description: "Creates and changes projects" },
        ]}
      />
    </div>
  );
}`,
  keyboard: [
    { keys: ["Enter", "Space", "↓"], action: "Opens the list." },
    { keys: ["↑", "↓"], action: "Moves through the options." },
    { keys: ["A", "–", "Z"], action: "Jumps to the option that starts with what you type." },
    { keys: ["Enter"], action: "Chooses the option." },
    { keys: ["Esc"], action: "Closes the list without changing the value." },
  ],
  accessibility: [
    "Radix gives it the roles, the focus handling and the typing search.",
    "Label it with a `label` that points to its `id`, or with `aria-label`.",
  ],
  motion: ["The list fades and grows in 0.15 seconds, and closes at once."],
  responsive: [
    "The field fills its container. The list opens to the side with more room and scrolls when it is long.",
  ],
  performance: ["The options are only in the page while the list is open."],
  forAgents: [
    "An option cannot have an empty `value`. Use `placeholder` for “nothing chosen”.",
    "`name` sends the value with the form.",
    "`label` must be text, because it is also shown in the field.",
  ],
  related: ["combobox", "radio-group", "form-field"],
  props: {
    options: "Options in order.",
    "SelectOption.value": "Value of the option. It cannot be empty.",
  },
};
