import type { ComponentMeta } from "@/core/domain/component-meta";

export const comboboxMeta: ComponentMeta = {
  name: "combobox",
  title: "Combobox",
  description: "Select with search, for long lists of people, projects or countries.",
  level: "molecule",
  category: "forms",
  tier: "free",
  dependencies: [],
  registryDependencies: ["input", "popover"],
};
