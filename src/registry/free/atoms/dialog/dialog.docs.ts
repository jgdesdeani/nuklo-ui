import type { ComponentDocs } from "@/core/domain/component-docs";

export const dialogDocs: ComponentDocs = {
  whenToUse: [
    "A decision that must be made before going on, such as deleting a workspace.",
    "A form with one to four fields.",
  ],
  whenNotToUse: [
    { text: "A long form, or details beside a list.", instead: "drawer" },
    { text: "A message that needs no answer.", instead: "toast" },
    { text: "A few options attached to a button.", instead: "popover" },
  ],
  usage: `"use client";

import { Dialog, DialogClose } from "@/components/nuklo/dialog";

export function DeleteProject({ remove }: { remove: () => void }) {
  return (
    <Dialog
      trigger={<button type="button">Delete project</button>}
      title="Delete this project?"
      description="Its files are removed for everyone. You cannot undo this."
      footer={
        <>
          <DialogClose>Keep it</DialogClose>
          <DialogClose onClick={remove}>Delete project</DialogClose>
        </>
      }
    />
  );
}`,
  keyboard: [
    { keys: ["Tab"], action: "Moves inside the window and does not leave it." },
    { keys: ["Esc"], action: "Closes it and returns the focus to the button that opened it." },
  ],
  accessibility: [
    "Radix keeps the focus inside and hides the rest of the page from screen readers.",
    "`title` is always read, even with `bare`.",
  ],
  motion: ["The window fades and grows a little in 0.16 seconds, and leaves the same way."],
  responsive: ["At most 28rem wide, with 16 px around it on phones. Long content scrolls inside."],
  performance: ["The content is only in the page while it is open."],
  forAgents: [
    "Name the action in its button: “Delete project”, not “OK”.",
    "To wait for the server, control `open` and close it when the answer arrives. `DialogClose` closes at once.",
    "Do not open one dialog from another.",
  ],
  related: ["drawer", "popover", "toast"],
  props: {
    title: "Question or name of the window.",
    description: "One or two lines that explain it.",
  },
};
