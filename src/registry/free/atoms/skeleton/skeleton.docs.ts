import type { ComponentDocs } from "@/core/domain/component-docs";

export const skeletonDocs: ComponentDocs = {
  whenToUse: [
    "Content that takes more than a moment and whose shape you know.",
    "To keep the page from jumping when the data arrives.",
  ],
  whenNotToUse: [
    { text: "An action that is running.", instead: "button" },
    { text: "A task with a known amount.", instead: "progress" },
    { text: "Loads of less than about 0.3 seconds. Show nothing." },
  ],
  usage: `import { Skeleton } from "@/components/nuklo/skeleton";

export function CustomerLoading() {
  return (
    <div aria-busy="true" aria-label="Loading customer" role="region" className="flex items-center gap-3">
      <Skeleton className="size-9 rounded-full" />
      <Skeleton className="w-40" />
    </div>
  );
}`,
  keyboard: [],
  accessibility: ["It is hidden from screen readers. Mark the region around it with `aria-busy`."],
  motion: ["It pulses softly. With reduced motion it stays still."],
  responsive: ["It is as wide as its container until you set a width."],
  performance: ["It renders on the server with CSS only, so it works as a `Suspense` fallback."],
  forAgents: [
    "Give it the size of the real content with `className`.",
    "Three or four lines are enough. Do not copy every detail.",
  ],
  related: ["progress", "empty-state"],
};
