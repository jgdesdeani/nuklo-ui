import type { ComponentDocs } from "@/core/domain/component-docs";

export const buttonDocs: ComponentDocs = {
  whenToUse: [
    "An action on the page: save, send, invite.",
    "One primary button for the main action, and quieter variants for the rest.",
  ],
  whenNotToUse: [
    { text: "Going to another page. Use a link with the exported `buttonVariants`." },
    { text: "Several choices where one stays selected.", instead: "segmented-control" },
    { text: "More than three actions in a small space.", instead: "dropdown-menu" },
  ],
  usage: `"use client";

import { useState } from "react";
import { Button } from "@/components/nuklo/button";

export function SaveButton({ save }: { save: () => Promise<void> }) {
  const [saving, setSaving] = useState(false);

  return (
    <Button
      loading={saving}
      onClick={async () => {
        setSaving(true);
        await save().finally(() => setSaving(false));
      }}
    >
      Save changes
    </Button>
  );
}`,
  keyboard: [
    { keys: ["Tab"], action: "Moves to the button. It also stays reachable while loading." },
    { keys: ["Enter", "Space"], action: "Runs the action." },
  ],
  accessibility: [
    "While loading, it is announced as busy and unavailable, and it keeps the focus.",
    "An icon on its own needs an `aria-label`.",
  ],
  motion: [
    "The label slides out as the spinner slides in, in 0.16 seconds.",
    "It shrinks slightly while pressed.",
  ],
  responsive: ["The text stays on one line. Add `w-full` for a full-width button on small screens."],
  performance: ["The loading change uses only opacity and transform, so it does not move the layout."],
  forAgents: [
    "The default `type` is `button`. Set `type=\"submit\"` to send a form.",
    "Use `loading` instead of `disabled` while waiting, so the focus is not lost.",
    "Use one `primary` button in each view.",
  ],
  related: ["dropdown-menu", "segmented-control", "dialog"],
};
