import type { ComponentDocs } from "@/core/domain/component-docs";

export const formFieldDocs: ComponentDocs = {
  whenToUse: [
    "Around every control of a form, for its label, help and error.",
    "To keep the same distances in all your forms.",
  ],
  whenNotToUse: [
    { text: "A checkbox or a switch. Their label goes beside them.", instead: "checkbox" },
    { text: "A group of radio buttons. Name the group with `aria-labelledby`.", instead: "radio-group" },
  ],
  usage: `"use client";

import { FormField } from "@/components/nuklo/form-field";
import { Input } from "@/components/nuklo/input";

export function WorkspaceField({ error }: { error?: string }) {
  return (
    <FormField label="Workspace address" hint="Lowercase letters and hyphens" error={error} required>
      <Input name="workspace" />
    </FormField>
  );
}`,
  keyboard: [
    { keys: ["Tab"], action: "Moves to the control inside. The field adds no stops of its own." },
  ],
  accessibility: [
    "It connects the label, the help and the error to the control.",
    "A new error is announced, and the control is marked as invalid.",
  ],
  motion: ["Nothing moves. The error takes the place of the help."],
  responsive: ["It fills its container, and long help wraps."],
  performance: ["It adds a few elements and no state."],
  forAgents: [
    "Pass exactly one control as the child. It must accept `id`, `aria-describedby` and `aria-invalid`.",
    "Install the control too: the CLI does not add `input` with this component.",
    "Say how to fix it in `error`, not only that it is wrong.",
    "`required` only sets the attribute. Mark the optional fields with `note`.",
  ],
  related: ["input", "select", "textarea"],
  props: {
    label: "Name of the field.",
    hint: "Help shown below the control.",
    required: "Marks the control as required.",
  },
};
