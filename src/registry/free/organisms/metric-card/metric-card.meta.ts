import type { ComponentMeta } from "@/core/domain/component-meta";

export const metricCardMeta: ComponentMeta = {
  name: "metric-card",
  title: "Metric card",
  description: "A number, its change and an area chart you can read by pointer or keyboard.",
  level: "organism",
  category: "saas",
  tier: "free",
  dependencies: [],
  registryDependencies: ["badge", "segmented-control"],
  extraTokens: ["core"],
};
