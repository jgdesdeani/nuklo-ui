import type { ComponentMeta } from "@/core/domain/component-meta";

export const radioGroupMeta: ComponentMeta = {
  name: "radio-group",
  title: "Radio group",
  description: "One choice from a short list, with a hint for each option.",
  level: "atom",
  category: "forms",
  tier: "free",
  dependencies: ["@radix-ui/react-radio-group"],
  registryDependencies: [],
  extraTokens: ["core", "core-foreground"],
};
