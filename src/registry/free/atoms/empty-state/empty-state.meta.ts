import type { ComponentMeta } from "@/core/domain/component-meta";

export const emptyStateMeta: ComponentMeta = {
  name: "empty-state",
  title: "Empty state",
  description: "What to show, and what to do next, when there is nothing yet.",
  level: "atom",
  category: "feedback",
  tier: "free",
  dependencies: [],
  registryDependencies: [],
  extraTokens: ["raised"],
};
