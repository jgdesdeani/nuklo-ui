import type { ComponentMeta } from "@/core/domain/component-meta";

export const tabsMeta: ComponentMeta = {
  name: "tabs",
  title: "Tabs",
  description: "Switches between related views with a sliding marker.",
  level: "atom",
  category: "navigation",
  tier: "free",
  dependencies: ["@radix-ui/react-tabs", "motion"],
  registryDependencies: [],
  extraTokens: ["core"],
};
