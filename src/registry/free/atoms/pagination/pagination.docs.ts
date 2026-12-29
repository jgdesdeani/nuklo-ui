import type { ComponentDocs } from "@/core/domain/component-docs";

export const paginationDocs: ComponentDocs = {
  whenToUse: [
    "Long lists where people need to come back to the same place.",
    "Below a table that loads from the server.",
  ],
  whenNotToUse: [
    { text: "The steps of a form.", instead: "stepper" },
    { text: "A feed people only skim. Use a “Show more” button.", instead: "button" },
  ],
  usage: `"use client";

import { useState } from "react";
import { Pagination } from "@/components/nuklo/pagination";

export function InvoicePages() {
  const [page, setPage] = useState(1);
  return <Pagination page={page} pageCount={12} onPageChange={setPage} />;
}`,
  keyboard: [
    { keys: ["Tab"], action: "Moves between the page buttons." },
    { keys: ["Enter", "Space"], action: "Goes to the page." },
  ],
  accessibility: [
    "It is a navigation landmark, and the current page is marked for screen readers.",
    "Each button says “Page 4”, not only “4”.",
  ],
  motion: [
    "Nothing moves. There are never more than seven places, so the arrows stay under the pointer.",
  ],
  responsive: [
    "At most nine places in one row. In a very narrow column, show only the arrows and the current page.",
  ],
  performance: ["It draws a few buttons, however many pages there are."],
  forAgents: [
    "Pages start at 1, not 0.",
    "You keep the state: update `page` in `onPageChange`.",
    "Put the page in the address, so it can be shared and reloaded.",
    "These are buttons. If search engines must follow the pages, use links.",
  ],
  related: ["data-table", "breadcrumb"],
  props: {
    pageCount: "Number of pages.",
    onPageChange: "Runs with the new page.",
    previousLabel: "Accessible name of the back arrow.",
    nextLabel: "Accessible name of the forward arrow.",
  },
};
