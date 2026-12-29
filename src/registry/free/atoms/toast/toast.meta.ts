import type { ComponentMeta } from "@/core/domain/component-meta";

export const toastMeta: ComponentMeta = {
  name: "toast",
  title: "Toast",
  description: "Short confirmations that stack, pause on hover and can offer an undo.",
  level: "atom",
  category: "feedback",
  tier: "free",
  dependencies: ["motion"],
  registryDependencies: [],
  extraTokens: ["destructive-foreground", "success", "success-foreground"],
};
