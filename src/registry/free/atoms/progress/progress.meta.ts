import type { ComponentMeta } from "@/core/domain/component-meta";

export const progressMeta: ComponentMeta = {
  name: "progress",
  title: "Progress",
  description: "How much of a known task is done.",
  level: "atom",
  category: "feedback",
  tier: "free",
  dependencies: ["class-variance-authority"],
  registryDependencies: [],
  extraTokens: ["core", "warning-foreground"],
};
