import type { ComponentMeta } from "@/core/domain/component-meta";

export const alertMeta: ComponentMeta = {
  name: "alert",
  title: "Alert",
  description: "Message that stays in the page, in five tones, with room for a fix.",
  level: "atom",
  category: "feedback",
  tier: "free",
  dependencies: ["class-variance-authority"],
  registryDependencies: [],
  extraTokens: ["destructive-foreground", "success", "success-foreground", "warning", "warning-foreground"],
};
