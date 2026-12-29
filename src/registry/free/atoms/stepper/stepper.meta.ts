import type { ComponentMeta } from "@/core/domain/component-meta";

export const stepperMeta: ComponentMeta = {
  name: "stepper",
  title: "Stepper",
  description: "Where someone is in a process and what comes next.",
  level: "atom",
  category: "navigation",
  tier: "free",
  dependencies: [],
  registryDependencies: [],
  extraTokens: ["core", "core-foreground"],
};
