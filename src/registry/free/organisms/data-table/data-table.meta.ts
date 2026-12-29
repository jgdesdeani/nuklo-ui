import type { ComponentMeta } from "@/core/domain/component-meta";

export const dataTableMeta: ComponentMeta = {
  name: "data-table",
  title: "Data table",
  description: "Sortable rows with selection and actions for many rows at once.",
  level: "organism",
  category: "data",
  tier: "free",
  dependencies: [],
  registryDependencies: ["checkbox"],
};
