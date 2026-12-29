import type { ComponentMeta } from "@/core/domain/component-meta";

export const badgeMeta: ComponentMeta = {
  name: "badge",
  title: "Badge",
  description: "Small label with neutral, accent, success, warning and destructive states.",
  level: "atom",
  category: "data",
  tier: "free",
  dependencies: ["class-variance-authority"],
  registryDependencies: [],
  extraTokens: [
    "success",
    "success-foreground",
    "warning",
    "warning-foreground",
    "destructive-foreground",
  ],
};
