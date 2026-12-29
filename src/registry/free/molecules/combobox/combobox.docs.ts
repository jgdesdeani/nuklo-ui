import type { ComponentDocs } from "@/core/domain/component-docs";

export const comboboxDocs: ComponentDocs = {
  whenToUse: [
    "One choice from a long list: people, projects, countries.",
    "When people know the name and would rather type than scroll.",
  ],
  whenNotToUse: [
    { text: "Fewer than eight options.", instead: "select" },
    { text: "Any text is valid.", instead: "input" },
    { text: "Several choices at once. It selects one." },
  ],
  usage: `"use client";

import { Combobox } from "@/components/nuklo/combobox";

export function AssigneeField() {
  return (
    <div className="grid gap-2">
      <label htmlFor="assignee">Assignee</label>
      <Combobox
        id="assignee"
        placeholder="Choose a person"
        searchLabel="Search people"
        options={[
          { value: "ines", label: "Inés Marte" },
          { value: "tomas", label: "Tomás Rey" },
        ]}
      />
    </div>
  );
}`,
  keyboard: [
    { keys: ["Enter", "Space"], action: "Opens the list from the button." },
    { keys: ["↑", "↓"], action: "Moves through the results and wraps around at the ends." },
    { keys: ["Enter"], action: "Chooses the highlighted result." },
    { keys: ["Esc"], action: "Closes the list and returns the focus." },
  ],
  accessibility: [
    "The search field is a combobox and the results a listbox, so the highlighted one is read while you type.",
    "A search with no results is announced.",
    "Label the button with a `label` that points to its `id`.",
  ],
  motion: ["The panel fades and grows in 0.15 seconds."],
  responsive: [
    "The panel is as wide as the button and at least 240 px. It opens to the side with more room.",
  ],
  performance: [
    "It filters in the browser and renders every result. Up to a few hundred options is fine.",
  ],
  forAgents: [
    "The value is not sent with a form. Add a hidden input with the value if you need it.",
    "Accents are ignored: “ines” finds “Inés”.",
    "Only `label` is searched, not `description`.",
  ],
  related: ["select", "command-palette", "form-field"],
  props: {
    options: "Everything that can be chosen.",
    searchLabel: "Accessible name and placeholder of the search field.",
    "ComboboxOption.value": "Value of the option.",
    "ComboboxOption.label": "Text shown and searched.",
  },
};
