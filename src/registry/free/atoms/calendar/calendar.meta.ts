import type { ComponentMeta } from "@/core/domain/component-meta";

export const calendarMeta: ComponentMeta = {
  name: "calendar",
  title: "Calendar",
  description: "Pick a day with the pointer or the arrow keys, in any language.",
  level: "atom",
  category: "forms",
  tier: "free",
  dependencies: [],
  registryDependencies: [],
  extraTokens: ["core", "core-foreground"],
};
