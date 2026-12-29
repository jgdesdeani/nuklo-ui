import type { ComponentDocs } from "@/core/domain/component-docs";

export const toastDocs: ComponentDocs = {
  whenToUse: [
    "Confirming something that already happened: saved, sent, archived.",
    "Offering to undo it for a few seconds.",
  ],
  whenNotToUse: [
    { text: "An error people must fix.", instead: "alert" },
    { text: "A question.", instead: "dialog" },
    { text: "Something people must be able to read later." },
  ],
  usage: `"use client";

import { ToastProvider, useToast } from "@/components/nuklo/toast";

function ArchiveButton({ restore }: { restore: () => void }) {
  const toast = useToast();
  return (
    <button type="button" onClick={() => toast({ title: "Project archived", action: { label: "Undo", onClick: restore } })}>
      Archive
    </button>
  );
}

export function App({ restore }: { restore: () => void }) {
  return (
    <ToastProvider>
      <ArchiveButton restore={restore} />
    </ToastProvider>
  );
}`,
  keyboard: [
    { keys: ["Tab"], action: "Reaches the action and the close button, after the rest of the page." },
    { keys: ["Enter", "Space"], action: "Runs the action or closes the message." },
  ],
  accessibility: [
    "New messages are announced without moving the focus.",
    "The time stops while the pointer or the focus is on a message.",
  ],
  motion: ["Messages rise with a short spring, and the others make room for them."],
  responsive: ["They sit in the bottom right corner, and fill the width on phones."],
  performance: ["Three messages at most by default. The oldest leaves first."],
  forAgents: [
    "Put one `ToastProvider` in the root layout. `useToast` throws an error without it.",
    "Say what happened in `title`: “Invoice sent”, not “Success”.",
    "Do not put the only way to do something in `action`: the message leaves after 5 seconds.",
    "Use `duration: Infinity` for messages that must stay.",
  ],
  related: ["alert", "dialog"],
  props: {
    title: "What happened.",
    description: "One more line.",
    tone: "Adds a mark for success or error. It starts as `neutral`.",
    action: "One button. The message closes after it.",
  },
};
