import type { ComponentMeta } from "@/core/domain/component-meta";

export const progressRingMeta: ComponentMeta = {
  name: "progress-ring",
  title: "Progress ring",
  description: "Circular progress with room for a number inside.",
  level: "atom",
  category: "feedback",
  tier: "free",
  dependencies: ["motion"],
  registryDependencies: [],
  extraTokens: ["core"],
};
