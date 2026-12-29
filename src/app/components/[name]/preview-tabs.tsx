"use client";

import { useState, type ReactNode } from "react";
import { SegmentedControl } from "@/registry/free/atoms/segmented-control";
import { Demo } from "../../_site/demos";

export function PreviewTabs({ name, code }: { name: string; code: ReactNode }) {
  const [view, setView] = useState("preview");
  return (
    <div>
      <SegmentedControl
        aria-label="Preview or code"
        value={view}
        onValueChange={setView}
        options={[
          { value: "preview", label: "Preview" },
          { value: "code", label: "Code" },
        ]}
      />
      <div className="mt-4 overflow-hidden rounded-3xl border border-border bg-muted">
        {view === "preview" ? (
          <div className="grid min-h-130 place-items-center px-4 py-10 [&>*]:min-w-0">
            <Demo name={name} />
          </div>
        ) : (
          code
        )}
      </div>
    </div>
  );
}
