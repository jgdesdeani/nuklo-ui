import type { ComponentMeta } from "@/core/domain/component-meta";

export const activityGridMeta: ComponentMeta = {
  name: "activity-grid",
  title: "Activity grid",
  description: "Daily counts as a grid, darker on busier days.",
  level: "atom",
  category: "data",
  tier: "free",
  dependencies: [],
  registryDependencies: [],
  extraTokens: ["core"],
};
