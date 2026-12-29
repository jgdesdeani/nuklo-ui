import type { ComponentMeta } from "@/core/domain/component-meta";

export const radioIndicatorMeta: ComponentMeta = {
  name: "radio-indicator",
  title: "Radio indicator",
  description: "Animated radio dot for building custom selectable controls.",
  level: "atom",
  category: "forms",
  tier: "free",
  dependencies: ["motion"],
  registryDependencies: [],
  extraTokens: ["core", "core-foreground"],
};
