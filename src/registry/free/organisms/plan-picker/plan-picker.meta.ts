import type { ComponentMeta } from "@/core/domain/component-meta";

export const planPickerMeta: ComponentMeta = {
  name: "plan-picker",
  title: "Plan picker",
  description: "Subscription plans with monthly and yearly prices in any currency.",
  level: "organism",
  category: "saas",
  tier: "free",
  dependencies: [],
  registryDependencies: ["badge", "button", "segmented-control"],
  extraTokens: ["core"],
};
