import type { ComponentMeta } from "@/core/domain/component-meta";

export const selectMeta: ComponentMeta = {
  name: "select",
  title: "Select",
  description: "One choice from a menu, with typing to find an option.",
  level: "atom",
  category: "forms",
  tier: "free",
  dependencies: ["@radix-ui/react-select"],
  registryDependencies: [],
};
