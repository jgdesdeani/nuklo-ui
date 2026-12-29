import type { ComponentMeta } from "@/core/domain/component-meta";

export const tooltipMeta: ComponentMeta = {
  name: "tooltip",
  title: "Tooltip",
  description: "Short hint shown on hover and keyboard focus.",
  level: "atom",
  category: "overlays",
  tier: "free",
  dependencies: ["@radix-ui/react-tooltip"],
  registryDependencies: [],
};
