"use client";

import { useState, type ComponentPropsWithoutRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Checkbox } from "@/registry/free/atoms/checkbox";

export interface DataTableColumn<Row> {
  id: string;
  header: string;
  cell: (row: Row) => ReactNode;
  /** Makes the column sortable by this value. */
  sortBy?: (row: Row) => string | number;
  align?: "start" | "end";
}

export interface DataTableProps<Row> extends Omit<ComponentPropsWithoutRef<"div">, "children"> {
  /** Accessible name of the table. */
  label: string;
  columns: readonly DataTableColumn<Row>[];
  rows: readonly Row[];
  getRowId: (row: Row) => string;
  /** Accessible name of a row, used by its checkbox. */
  getRowLabel?: (row: Row) => string;
  /** Adds checkboxes. Gets the selected ids and returns the buttons to show for them. */
  bulkActions?: (selected: readonly string[], clear: () => void) => ReactNode;
  selectAllLabel?: string;
  selectedLabel?: (count: number) => string;
  /** Shown when there are no rows. */
  empty?: ReactNode;
}

interface Sort {
  column: string;
  descending: boolean;
}

export function DataTable<Row>({
  label,
  columns,
  rows,
  getRowId,
  getRowLabel = getRowId,
  bulkActions,
  selectAllLabel = "Select all",
  selectedLabel = (count) => `${count} selected`,
  empty = "Nothing here yet",
  className,
  ...props
}: DataTableProps<Row>) {
  const [sort, setSort] = useState<Sort | null>(null);
  const [selection, setSelection] = useState<ReadonlySet<string>>(new Set());
  const ids = rows.map(getRowId);
  const selected = ids.filter((id) => selection.has(id));
  const allSelected = ids.length > 0 && selected.length === ids.length;
  const sorted = sortRows(rows, columns.find((column) => column.id === sort?.column)?.sortBy, sort?.descending ?? false);

  function toggleSort(column: string) {
    setSort((current) => {
      if (current?.column !== column) return { column, descending: false };
      return current.descending ? null : { column, descending: true };
    });
  }

  function toggleRow(id: string) {
    setSelection((current) => {
      const next = new Set(current);
      if (!next.delete(id)) next.add(id);
      return next;
    });
  }

  return (
    <div
      {...props}
      className={cn("w-full overflow-hidden rounded-xl border border-border bg-card text-sm text-card-foreground shadow-xs", className)}
    >
      {bulkActions && (
        <div className="flex h-13 items-center gap-2 border-b border-border px-4">
          <span role="status" className={cn("mr-auto", selected.length > 0 ? "font-medium" : "text-muted-foreground")}>
            {selected.length > 0 ? selectedLabel(selected.length) : label}
          </span>
          {selected.length > 0 && bulkActions(selected, () => setSelection(new Set()))}
        </div>
      )}
      <div role="region" aria-label={label} tabIndex={0} className="overflow-x-auto outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset">
        <table aria-label={label} className="w-full border-collapse text-left whitespace-nowrap">
          <thead>
            <tr className="border-b border-border bg-muted text-muted-foreground">
              {bulkActions && (
                <th scope="col" className="w-px py-2 pr-1 pl-4">
                  <Checkbox
                    aria-label={selectAllLabel}
                    ref={(input) => {
                      if (input) input.indeterminate = selected.length > 0 && !allSelected;
                    }}
                    checked={allSelected}
                    onChange={() => setSelection(new Set(allSelected ? [] : ids))}
                    className="align-middle"
                  />
                </th>
              )}
              {columns.map((column) => {
                const direction = sort?.column === column.id ? (sort.descending ? "descending" : "ascending") : undefined;
                return (
                  <th
                    key={column.id}
                    scope="col"
                    aria-sort={direction}
                    className={cn("px-4 py-2.5 font-normal", column.align === "end" && "text-right")}
                  >
                    {column.sortBy ? (
                      <button
                        type="button"
                        onClick={() => toggleSort(column.id)}
                        className={cn(
                          "group inline-flex items-center gap-1 rounded-sm outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring",
                          column.align === "end" && "flex-row-reverse",
                          direction && "text-foreground",
                        )}
                      >
                        {column.header}
                        <svg
                          viewBox="0 0 16 16"
                          fill="none"
                          aria-hidden="true"
                          className={cn(
                            "size-3.5 transition-[rotate,opacity] motion-reduce:transition-none",
                            direction ? "opacity-100" : "opacity-0 group-hover:opacity-60 group-focus-visible:opacity-60",
                            direction === "descending" && "rotate-180",
                          )}
                        >
                          <path d="M8 12.5V3.5m0 0L4.5 7M8 3.5 11.5 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </button>
                    ) : (
                      column.header
                    )}
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody>
            {sorted.map((row) => {
              const id = getRowId(row);
              return (
                <tr
                  key={id}
                  className={cn("border-b border-border transition-colors last:border-0 motion-reduce:transition-none", selection.has(id) ? "bg-accent" : "hover:bg-muted")}
                >
                  {bulkActions && (
                    <td className="w-px py-2 pr-1 pl-4">
                      <Checkbox aria-label={getRowLabel(row)} checked={selection.has(id)} onChange={() => toggleRow(id)} className="align-middle" />
                    </td>
                  )}
                  {columns.map((column) => (
                    <td key={column.id} className={cn("px-4 py-3", column.align === "end" && "text-right tabular-nums")}>
                      {column.cell(row)}
                    </td>
                  ))}
                </tr>
              );
            })}
            {rows.length === 0 && (
              <tr>
                <td colSpan={columns.length + (bulkActions ? 1 : 0)} className="px-4 py-10 text-center text-muted-foreground">
                  {empty}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function sortRows<Row>(rows: readonly Row[], sortBy: DataTableColumn<Row>["sortBy"], descending: boolean): readonly Row[] {
  if (!sortBy) return rows;
  const direction = descending ? -1 : 1;
  return [...rows].sort((one, two) => {
    const [a, b] = [sortBy(one), sortBy(two)];
    const order = typeof a === "number" && typeof b === "number" ? a - b : String(a).localeCompare(String(b));
    return order * direction;
  });
}
