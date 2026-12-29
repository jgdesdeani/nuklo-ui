import type { ComponentMeta } from "@/core/domain/component-meta";

export const datePickerMeta: ComponentMeta = {
  name: "date-picker",
  title: "Date picker",
  description: "Date field that opens a calendar, in any language.",
  level: "molecule",
  category: "forms",
  tier: "free",
  dependencies: [],
  registryDependencies: ["calendar", "popover"],
};
