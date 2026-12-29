import type { ComponentMeta } from "@/core/domain/component-meta";

export const searchBarMeta: ComponentMeta = {
  name: "search-bar",
  title: "Search bar",
  description: "Search field with its button inside and a loading state.",
  level: "molecule",
  category: "actions",
  tier: "free",
  dependencies: [],
  registryDependencies: ["button", "input"],
};
