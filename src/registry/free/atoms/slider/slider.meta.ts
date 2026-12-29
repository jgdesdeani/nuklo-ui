import type { ComponentMeta } from "@/core/domain/component-meta";

export const sliderMeta: ComponentMeta = {
  name: "slider",
  title: "Slider",
  description: "Range input with a filled track and a large, easy to grab handle.",
  level: "atom",
  category: "forms",
  tier: "free",
  dependencies: [],
  registryDependencies: [],
  extraTokens: ["core", "core-foreground"],
};
