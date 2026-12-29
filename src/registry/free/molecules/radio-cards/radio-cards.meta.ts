import type { ComponentMeta } from "@/core/domain/component-meta";

export const radioCardsMeta: ComponentMeta = {
  name: "radio-cards",
  title: "Radio cards",
  description: "Selectable cards for shipping methods, plans and other single choices.",
  level: "molecule",
  category: "forms",
  tier: "free",
  dependencies: ["@radix-ui/react-radio-group"],
  registryDependencies: ["badge", "radio-indicator"],
  extraTokens: ["core"],
};
