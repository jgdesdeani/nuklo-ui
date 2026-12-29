import type { ComponentMeta } from "@/core/domain/component-meta";

export const accordionMeta: ComponentMeta = {
  name: "accordion",
  title: "Accordion",
  description: "Questions and details that open one at a time.",
  level: "atom",
  category: "navigation",
  tier: "free",
  dependencies: ["motion"],
  registryDependencies: [],
};
