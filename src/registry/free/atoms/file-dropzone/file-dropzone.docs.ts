import type { ComponentDocs } from "@/core/domain/component-docs";

export const fileDropzoneDocs: ComponentDocs = {
  whenToUse: [
    "Importing data or adding files to a record.",
    "When people often drag files from their desktop.",
  ],
  whenNotToUse: [
    { text: "A small “Attach” action beside a message.", instead: "button" },
    { text: "You need to show upload progress. This only receives the files. Add a bar for each one.", instead: "progress" },
  ],
  usage: `"use client";

import { FileDropzone } from "@/components/nuklo/file-dropzone";

export function ImportContacts({ upload }: { upload: (files: File[]) => void }) {
  return <FileDropzone extensions={[".csv"]} maxSize={5_000_000} hint="CSV, up to 5 MB" onFiles={upload} />;
}`,
  keyboard: [
    { keys: ["Tab"], action: "Moves to the zone." },
    { keys: ["Space"], action: "Opens the file window of the system." },
  ],
  accessibility: [
    "There is a real file input inside, so dragging is never the only way.",
    "A file that is refused is announced with the reason.",
  ],
  motion: ["The border and background change while a file is over the zone."],
  responsive: ["It fills its container. On phones, pressing it opens the camera, photos or files."],
  performance: ["Files are not read in the browser. Only the name and the size are checked."],
  forAgents: [
    "Check the type, size and content again on the server. The checks here only help people.",
    "`onFiles` gets only the accepted files.",
    "`maxSize` is in bytes.",
    "It does not list or upload the files. Do that in `onFiles`.",
  ],
  related: ["progress", "form-field", "empty-state"],
  props: {
    title: "Main text of the zone.",
    onFiles: "Runs with the accepted files.",
  },
};
