import type { ComponentMeta } from "@/core/domain/component-meta";

export const buttonMeta: ComponentMeta = {
  name: "button",
  title: "Button",
  description: "Action button with six variants and an animated loading state that keeps its width.",
  level: "atom",
  category: "actions",
  tier: "free",
  dependencies: ["class-variance-authority", "motion"],
  registryDependencies: [],
  extraTokens: ["core", "core-foreground", "raised", "destructive-foreground"],
};
