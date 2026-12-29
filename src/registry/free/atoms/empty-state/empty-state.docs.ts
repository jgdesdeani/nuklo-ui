import type { ComponentDocs } from "@/core/domain/component-docs";

export const emptyStateDocs: ComponentDocs = {
  whenToUse: [
    "A list that has nothing yet, on the first visit.",
    "A search or a filter with no results.",
  ],
  whenNotToUse: [
    { text: "The data is still loading.", instead: "skeleton" },
    { text: "The data could not load.", instead: "alert" },
  ],
  usage: `import { EmptyState } from "@/components/nuklo/empty-state";

export function NoInvoices() {
  return (
    <EmptyState
      title="No invoices yet"
      description="Send your first one and follow its payment here."
      action={<a href="/invoices/new">Create invoice</a>}
    />
  );
}`,
  keyboard: [],
  accessibility: [
    "The icon is decoration and is not read.",
    "After a search, announce the result with `role=\"status\"` on the region around it.",
  ],
  motion: ["Nothing moves."],
  responsive: ["Everything is centered, and the text wraps in a narrow column."],
  performance: ["It renders on the server and sends no JavaScript."],
  forAgents: [
    "Say what will be here and give one next step.",
    "Write a different text for “nothing yet” and “nothing matches”.",
    "The title is not a heading. Pass an `h2` inside `title` if the page needs one.",
  ],
  related: ["skeleton", "data-table", "alert"],
  props: {
    title: "What is missing.",
    description: "What will be here, or what to try.",
    icon: "Icon above the title.",
  },
};
