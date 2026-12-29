import type { ComponentMeta } from "@/core/domain/component-meta";

export const usageMeterMeta: ComponentMeta = {
  name: "usage-meter",
  title: "Usage meter",
  description: "How much of a plan's allowance is used, with a warning before the limit.",
  level: "molecule",
  category: "saas",
  tier: "free",
  dependencies: [],
  registryDependencies: ["badge", "progress"],
};
