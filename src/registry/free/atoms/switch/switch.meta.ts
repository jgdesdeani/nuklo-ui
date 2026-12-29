import type { ComponentMeta } from "@/core/domain/component-meta";

export const switchMeta: ComponentMeta = {
  name: "switch",
  title: "Switch",
  description: "On and off control built on a native checkbox, so it submits with forms.",
  level: "atom",
  category: "forms",
  tier: "free",
  dependencies: [],
  registryDependencies: [],
  extraTokens: ["core", "core-foreground"],
};
