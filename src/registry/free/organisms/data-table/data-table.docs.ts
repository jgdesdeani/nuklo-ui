import type { ComponentDocs } from "@/core/domain/component-docs";

export const dataTableDocs: ComponentDocs = {
  whenToUse: [
    "Lists people work with: customers, invoices, members.",
    "Actions on many rows at once, such as archive or export.",
  ],
  whenNotToUse: [
    { text: "One choice from a list.", instead: "combobox" },
    { text: "Thousands of rows in one page. Load pages from the server and add pagination below.", instead: "pagination" },
  ],
  usage: `"use client";

import { DataTable, type DataTableColumn } from "@/components/nuklo/data-table";

interface Customer {
  id: string;
  name: string;
  revenue: number;
}

const columns: DataTableColumn<Customer>[] = [
  { id: "name", header: "Customer", cell: (row) => row.name, sortBy: (row) => row.name },
  { id: "revenue", header: "Revenue", cell: (row) => \`$\${row.revenue}\`, sortBy: (row) => row.revenue, align: "end" },
];

export function Customers({ rows, archive }: { rows: Customer[]; archive: (ids: readonly string[]) => void }) {
  return (
    <DataTable
      label="Customers"
      columns={columns}
      rows={rows}
      getRowId={(row) => row.id}
      getRowLabel={(row) => row.name}
      bulkActions={(selected, clear) => (
        <button type="button" onClick={() => { archive(selected); clear(); }}>
          Archive
        </button>
      )}
    />
  );
}`,
  keyboard: [
    { keys: ["Tab"], action: "Moves through the table, its sortable headers and its checkboxes." },
    { keys: ["Enter", "Space"], action: "On a header, sorts up, then down, then back to the original order." },
    { keys: ["Space"], action: "On a checkbox, selects the row." },
    { keys: ["←", "→"], action: "With the table focused, scrolls it sideways." },
  ],
  accessibility: [
    "It is a real table, so screen readers announce the column of each cell.",
    "The sorted column has `aria-sort`, and the number of selected rows is announced.",
    "The “select all” box shows a mixed state when only some rows are selected.",
  ],
  motion: ["Rows change color when they are selected. They do not move while sorting."],
  responsive: [
    "The table scrolls sideways inside its card, so the page never does.",
    "Put the column that identifies the row first.",
  ],
  performance: [
    "Sorting happens in the browser, over the rows you pass.",
    "Define `columns` outside the component, so they are not rebuilt on every render.",
  ],
  forAgents: [
    "`getRowId` must return a stable id, never the index.",
    "Return a raw number or string from `sortBy`, not the formatted text. Use ISO strings for dates.",
    "Do not pass `columns` from a server component: they contain functions. Create them in a client file.",
    "The table does not fetch or paginate. Do that around it.",
  ],
  related: ["pagination", "checkbox", "empty-state"],
  props: {
    columns: "Columns in order.",
    rows: "Data to show.",
    getRowId: "Returns the unique id of a row.",
    selectAllLabel: "Accessible name of the box that selects every row.",
    selectedLabel: "Builds the text for the number of selected rows.",
    header: "Text at the top of the column.",
    cell: "Returns what to show for a row.",
    align: "Use `end` for numbers.",
  },
};
