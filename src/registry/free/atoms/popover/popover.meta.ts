import type { ComponentMeta } from "@/core/domain/component-meta";

export const popoverMeta: ComponentMeta = {
  name: "popover",
  title: "Popover",
  description: "Small panel anchored to the element that opens it.",
  level: "atom",
  category: "overlays",
  tier: "free",
  dependencies: ["@radix-ui/react-popover"],
  registryDependencies: [],
};
